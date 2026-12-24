import { ProseIDStep } from '../ProseIDStep.js';
import { text } from '../form/dom.js';
import { carryForward, hideCarriedQuestions } from './carry.js';
import { createRunStepTransport } from './runTransport.js';
import { forgetStepAnswers, readStepAnswers, rememberAnswers, saveStepAnswers, tabAnswers } from './storage.js';

/** The Policy step's own events; the journey stops them at the step and passes on what it promises. */
const STEP_EVENTS = ['ready', 'change', 'validation', 'submit', 'signing', 'complete', 'continue', 'receipt', 'language', 'error'];
/** Step failures that mean the run itself can't go on here. */
const STOPS_STEP = new Set(['run_not_found', 'run_expired', 'check_limit_reached', 'journey_paused', 'journey_not_found', 'journey_unavailable']);

/**
 * The run's current Policy step, drawn by `ProseIDStep` inside the journey. Earlier answers are
 * carried in (and hidden), answers already given on this step come back after a reload or a
 * remount, and the step completes through the run, which sends back the next step. A step that
 * leads on ends on the step's short saved screen, whose Continue shows the next step; one the run
 * finished on goes straight to the finish screen. Called with the journey as `this`.
 */
export function showPolicyStep(step) {
	const carried = carryForward(step.policy?.schema?.definitions ?? {}, { ...(this.state.answers ?? {}), ...tabAnswers(this.journeyId) });
	const runId = this.run.runId;
	const given = readStepAnswers(runId, step.nodeId);
	let latest = { ...given, ...carried };
	const host = text('div', 'journey-step');
	const after = text('div', 'journey-after-step');
	const offer = () => after.replaceChildren(...[this.progressOffer()].filter(Boolean));
	offer();
	for (const name of STEP_EVENTS) host.addEventListener(`proseid:${name}`, (event) => event.stopPropagation());
	this.draw(() => [host, after]);
	const transport = createRunStepTransport({
		api: this.api,
		run: { ...this.run, journeyVersion: this.state.journeyVersion },
		step,
		summary: this.summary,
		onState: (state) => { this.nextState = state; },
		titleOf: (next) => this.stepTitle(next)
	});
	const o = this.options;
	const forward = (name) => (detail) => this.emit(name, { ...detail, nodeId: step.nodeId });
	this.step = new ProseIDStep(host, {
		transport: hideCarriedQuestions(new Set(Object.keys(carried)), transport),
		recordId: `j-${this.run.runId}-${step.nodeId}`,
		locale: this.chosenLocale || this.explicitLocale || undefined,
		initialValues: { ...given, ...carried },
		theme: o.theme, colors: o.colors, appearance: o.appearance, branding: o.branding, nonce: o.nonce, messages: o.messages,
		validateDelay: o.validateDelay, showProgress: o.showProgress, autoFocusCompletion: o.autoFocusCompletion, submitLabel: o.submitLabel,
		onChange: (detail) => {
			latest = { ...detail.values };
			saveStepAnswers(runId, step.nodeId, latest);
			forward('change')(detail);
		},
		onValidation: forward('validation'),
		onComplete: (result) => {
			rememberAnswers(this.journeyId, latest);
			forgetStepAnswers(runId, step.nodeId);
			this.results.set(step.nodeId, result.result ?? null);
			this.emit('record', { nodeId: step.nodeId, recordId: result.recordId, result: result.result });
			// Screens drawn from here on answer the respondent's Submit; the step's saved screen has the focus itself.
			this.takeFocus = !result.handoff?.next;
			// No next state came back: read where the run is now.
			if (!this.nextState) return this.readRun();
			// The run finished on this step: its finish screen lists this Record, so go there now.
			if (!result.handoff?.next) return this.show(this.nextState);
			// The saved screen shows; the email offer now counts this Record too.
			this.state = { ...this.state, items: this.nextState.items ?? this.state.items };
			offer();
		},
		onContinue: () => {
			if (!this.nextState) return;
			this.takeFocus = true;
			this.show(this.nextState);
		},
		onLanguage: ({ language }) => this.languageChosen(language),
		onError: (error) => {
			this.emit('error', { error });
			// The step changed while it was open (for example its legal date moved at midnight UTC):
			// fetch where the run is now and draw that step again, with the answers kept above.
			if (error?.code === 'step_changed') this.refreshRun(error);
			else if (STOPS_STEP.has(error?.code)) this.fail(error, { emitted: true });
		}
	});
	const shown = this.step;
	shown.ready.then(() => {
		if (!this.takeFocus || this.step !== shown) return;
		this.takeFocus = false;
		shown.focus();
	}).catch(() => {});
}
