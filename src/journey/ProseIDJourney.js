import { ProseIDError } from '../errors.js';
import { markLanguage, messagesFor, restoreLanguage } from '../i18n.js';
import { normalizeAttribution } from '../presentation.js';
import { normalizeLocale, readLocalePreference, saveLocalePreference } from '../form/lifecycle/preferences.js';
import { focusLanguageSelector, renderLanguageSelector } from '../form/lifecycle/language.js';
import { applyAppearance, applyTheme } from '../form/rendering/appearance.js';
import { brand, proseidBrand, registryUrl } from '../form/rendering/branding.js';
import { text } from '../form/dom.js';
import { JourneyApi } from './api.js';
import { showPolicyStep } from './policyStep.js';
import { forgetAnswers, readStoredRun, storeRun } from './storage.js';
import { draw, fail, installStyles } from './display.js';
import { card, finishScreen, introScreen, loadingScreen, messageScreen, questionScreen, renderBar, stateScreen } from './screens.js';
import { contactScreen, contactProblems, contactValues, focusContactError } from './contact.js';
import { emailPanel, progressOffer } from './email.js';

const PROSEID_BRAND = { name: 'ProseID', logo: 'https://proseid.com/icon-192.png', url: 'https://proseid.com' };
/** How long the run state read on load may stand in for a fresh read when resuming. */
const SAVED_STATE_FRESH_MS = 60_000;
/** A changed step is redrawn at most once in this window. */
const REFRESH_GUARD_MS = 10_000;

/**
 * A live journey embedded on another website. The server decides every step; this shows it: the
 * start card, routing questions, contact details, Policy steps (each a `ProseIDStep`), messages,
 * links and the end, where the respondent can have one email with every Record of the run.
 */
export class ProseIDJourney {
	constructor(target, options) {
		this.target = typeof target === 'string' ? document.querySelector(target) : target;
		if (!(this.target instanceof Element)) throw new ProseIDError('invalid_target', 'Choose an element to contain the ProseID journey.');
		this.options = options ?? {};
		this.attribution = normalizeAttribution(this.options.branding?.proseid);
		this.api = new JourneyApi({
			journey: this.options.journey,
			apiBase: this.options.apiBase,
			apiKey: this.options.apiKey,
			attribution: this.attribution,
			parentOrigin: this.options.parentOrigin || globalThis.location?.origin || '',
			fetchImpl: this.options.fetch
		});
		this.journeyId = this.api.journeyId;
		this.explicitLocale = this.options.locale ? normalizeLocale(this.options.locale) : '';
		this.setCopy(this.explicitLocale || readLocalePreference() || 'en');
		this.shadow = this.target.shadowRoot || this.target.attachShadow({ mode: 'open' });
		this.root = text('div', 'journey');
		Object.assign(this, { summary: null, manifest: null, run: null, savedRun: null, savedState: null, refreshedAt: 0, state: null, nextState: null, step: null, chosenLocale: '', actionError: '', destroyed: false, finished: false, takeFocus: false, contactDraft: null, contactErrors: {}, emailSent: '' });
		/** Each completed Policy step's result as this browser saw it, by node, for the finish screen. */
		this.results = new Map();
		applyAppearance.call(this, this.options.appearance);
		applyTheme.call(this, this.options.theme);
		this.ready = this.load();
	}

	brand(publisher) { return brand.call(this, publisher); }
	registryUrl(path) { return registryUrl.call(this, path); }
	proseidBrand() { return proseidBrand.call(this); }
	renderLanguageSelector() { return renderLanguageSelector.call(this); }
	card(...content) { return card.apply(this, content); }

	setCopy(locale) {
		this.locale = locale;
		this.copy = messagesFor(locale, this.options.messages);
		markLanguage(this.target, locale);
	}

	async load() {
		this.draw(() => [loadingScreen.call(this)]);
		try {
			// The summary and the run this browser kept are fetched together, and the run's state is
			// kept so that resuming doesn't fetch it again.
			const stored = this.options.resume !== false ? readStoredRun(this.journeyId) : null;
			const [summary, kept] = await Promise.all([
				this.api.summary(),
				stored ? this.api.read(stored.runId, stored.token).then((state) => ({ state }), (error) => ({ error })) : null
			]);
			if (this.destroyed) return this;
			this.summary = summary;
			this.manifest = { publisher: summary.publisher, author: null, branding: { proseid: summary.branding?.proseid ?? PROSEID_BRAND } };
			this.attribution = normalizeAttribution(summary.presentation?.attribution ?? this.attribution);
			this.api.setAttribution(this.attribution);
			if (!this.explicitLocale && !readLocalePreference()) this.setCopy(normalizeLocale(summary.language));
			applyTheme.call(this, summary.presentation?.theme ?? this.options.theme, summary.presentation?.colors);
			applyAppearance.call(this, this.options.appearance ?? summary.presentation?.appearance);
			this.emit('ready', { journey: summary });
			this.keepStoredRun(stored, kept);
			if (this.options.autoStart === true) await (this.savedRun ? this.resume() : this.start());
			else if (summary.status === 'paused' && !this.savedRun) this.draw(() => [stateScreen.call(this, 'paused')]);
			else this.draw(() => [introScreen.call(this)]);
		} catch (error) {
			this.fail(error);
		}
		return this;
	}

	/** Offer to continue the run this browser kept, if it can still go on; otherwise forget it. */
	keepStoredRun(stored, kept) {
		Object.assign(this, { savedRun: null, savedState: null });
		if (!stored) return;
		if (kept?.state?.status === 'active') {
			this.savedRun = stored;
			this.savedState = { state: kept.state, at: Date.now() };
		} else storeRun(this.journeyId, null);
	}

	async start() {
		try {
			const body = await this.api.start();
			this.run = { runId: body.runId, token: body.token };
			if (this.options.resume !== false) storeRun(this.journeyId, this.run);
			forgetAnswers(this.journeyId);
			this.emit('start', { runId: body.runId, resumed: false });
			this.show(body);
		} catch (error) {
			this.fail(error);
		}
	}

	async resume() {
		const saved = this.savedRun || this.run;
		if (!saved) return this.start();
		try {
			const fresh = this.savedState && Date.now() - this.savedState.at < SAVED_STATE_FRESH_MS ? this.savedState.state : null;
			this.savedState = null;
			const body = fresh ?? await this.api.read(saved.runId, saved.token);
			this.run = saved;
			this.emit('start', { runId: saved.runId, resumed: true });
			this.show(body);
		} catch (error) {
			this.fail(error);
		}
	}

	reload() {
		this.closeStep();
		Object.assign(this, { state: null, actionError: '' });
		this.ready = this.load();
		return this.ready;
	}

	/**
	 * The open step changed on the server: draw where the run is now. The step's answers so far are
	 * kept per run and step, so they come back. A second change within moments stops at the
	 * "changed" screen instead of looping.
	 */
	async refreshRun(error) {
		if (!this.run || this.destroyed) return;
		if (Date.now() - this.refreshedAt < REFRESH_GUARD_MS) return this.fail(error, { emitted: true });
		this.refreshedAt = Date.now();
		return this.readRun();
	}

	/** Read where the run is now and show it. */
	async readRun() {
		if (!this.run || this.destroyed) return;
		try {
			const state = await this.api.read(this.run.runId, this.run.token);
			if (!this.destroyed) this.show(state);
		} catch (failure) {
			this.fail(failure);
		}
	}

	/** A move on the current step; the server answers with where the run is now. */
	async act(payload) {
		if (!this.run) return;
		try {
			this.show(await this.api.act(this.run.runId, this.run.token, payload));
		} catch (error) {
			this.fail(error);
		}
	}

	/** Show the step the server chose. */
	show(state) {
		this.closeStep();
		Object.assign(this, { state, nextState: null, actionError: '', emailSent: '' });
		if (state.step?.type !== 'contact') Object.assign(this, { contactDraft: null, contactErrors: {} });
		const step = state.step ?? { type: 'finish' };
		this.emit('step', { type: step.type, nodeId: step.nodeId ?? null, title: step.title || step.label || '' });
		if (state.status === 'completed') storeRun(this.journeyId, null);
		if (step.type === 'policy') this.showPolicy(step);
		else if (step.type === 'question') this.draw(() => [questionScreen.call(this, step)]);
		else if (step.type === 'contact') this.draw(() => [contactScreen.call(this, step)]);
		else if (step.type === 'message' || step.type === 'link') this.draw(() => [messageScreen.call(this, step)]);
		else this.draw(() => [finishScreen.call(this, step)]);
		if (state.status === 'completed' && !this.finished) {
			this.finished = true;
			this.emit('complete', { runId: state.runId, records: (state.items ?? []).map((i) => ({ ...i })) });
		}
	}

	showPolicy(step) { return showPolicyStep.call(this, step); }

	/** A step's name for "Next: {title}". */
	stepTitle(step) {
		if (!step) return '';
		if (step.type === 'question') return step.label || '';
		if (step.type === 'contact') return step.title || this.copy.contactTitle;
		return step.title || step.label || '';
	}

	/**
	 * Give the run who is filling it in. A missing or invalid detail stays on the screen with its
	 * message, both when this browser spots it and when the server answers `bad_contact`.
	 */
	async submitContact(step, values) {
		this.contactDraft = values;
		this.contactErrors = contactProblems.call(this, step, values);
		if (Object.keys(this.contactErrors).length) {
			this.takeFocus = false;
			this.redraw();
			return focusContactError.call(this);
		}
		try {
			this.show(await this.api.act(this.run.runId, this.run.token, { action: 'contact', nodeId: step.nodeId, values: contactValues(step, values) }));
		} catch (error) {
			if (error?.code !== 'bad_contact' || this.destroyed) return this.fail(error);
			this.emit('error', { error });
			const plain = (value) => (value && typeof value === 'object' ? value : {});
			// `codes` says why (required, invalid, too_long), so the message is in the respondent's language.
			this.contactErrors = contactProblems.call(this, step, values, plain(error.details?.fields), plain(error.details?.codes));
			this.takeFocus = false;
			this.redraw();
			focusContactError.call(this);
		}
	}

	/** One email to the respondent with the run's Records so far (`{ sent }`), or a thrown error. */
	async emailRecords(email) {
		const reply = await this.api.act(this.run.runId, this.run.token, { action: 'email', email, language: this.locale });
		this.emit('email', { email, sent: reply?.sent ?? 0, finished: this.state?.status === 'completed' });
		return reply;
	}

	emailPanel(options) { return emailPanel.call(this, options); }
	progressOffer() { return progressOffer.call(this); }

	/** The respondent picked a language on a journey screen. */
	setLocale(locale) {
		const next = normalizeLocale(locale);
		if (next === this.locale) return;
		saveLocalePreference(next);
		const choosing = Boolean(this.shadow.activeElement?.closest?.('.language-controls'));
		this.languageChosen(next);
		this.redraw?.();
		if (choosing) focusLanguageSelector(this.shadow);
	}

	languageChosen(language) {
		this.chosenLocale = language;
		this.setCopy(language);
		this.barNode?.replaceWith((this.barNode = renderBar.call(this)));
		this.emit('language', { language });
	}

	fail(error, options = undefined) { return fail.call(this, error, options); }
	draw(build) { return draw.call(this, build); }
	installStyles() { return installStyles.call(this); }

	closeStep() {
		this.step?.destroy();
		this.step = null;
	}

	emit(name, detail) {
		this.target.dispatchEvent(new CustomEvent(`proseid:${name}`, { detail, bubbles: true, composed: true }));
		const callback = this.options[`on${name[0].toUpperCase()}${name.slice(1)}`];
		if (typeof callback === 'function') callback(name === 'error' ? detail.error : detail);
	}

	destroy() {
		this.destroyed = true;
		this.closeStep();
		this.shadow.replaceChildren();
		restoreLanguage(this.target);
	}
}
