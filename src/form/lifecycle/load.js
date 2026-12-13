import { ProseIDError } from '../../errors.js';
import { markLanguage, messagesFor } from '../../i18n.js';
import { normalizeAttribution } from '../../presentation.js';
import { normalizeLocale, readLocalePreference } from './preferences.js';

export async function load() {
	try {
		this.manifest = await this.api.manifest();
		if (this.destroyed) return this;
		this.experience = this.manifest.step?.experience || 'form';
		if (!EXPERIENCES.has(this.experience)) {
			throw new ProseIDError(
				'experience_not_supported',
				`This version of the JavaScript SDK cannot show the “${this.experience}” experience.`
			);
		}
		this.attribution = normalizeAttribution(this.manifest.presentation?.attribution ?? this.attribution);
		this.locale = this.explicitLocale || readLocalePreference() || normalizeLocale(this.manifest.step?.language);
		this.copy = messagesFor(this.locale, this.options.messages);
		markLanguage(this.target, this.locale);
		this.api.setAttribution?.(this.attribution);
		// A live journey owns its curated theme. The mount option remains the loading/test fallback,
		// but production presentation cannot drift between the hosted and embedded renderers.
		this.applyTheme(
			this.manifest.presentation?.theme ?? this.options.theme,
			this.manifest.presentation?.colors
		);
		this.applyAppearance(this.options.appearance ?? this.manifest.presentation?.appearance);
		if (this.manifest.capabilities?.signing?.requested && !this.manifest.capabilities.signing.available) {
			throw new ProseIDError('signing_not_available', 'This signature method is not available here.');
		}
		this.seedValues();
		this.renderForm();
		this.emit('ready', { manifest: this.manifest });
		if (this.options.initialCompletion) {
			this.renderComplete(this.options.initialCompletion);
			return this;
		}
		if (this.needsMountCheck()) await this.validate();
		else {
			this.updateSubmitState();
			this.settleValidation();
		}
		if (!this.destroyed) this.resumeGuided();
		return this;
	} catch (error) {
		this.renderFatal(error);
		this.emit('error', { error });
		throw error;
	}
}

export function seedValues() {
	for (const [name, definition] of Object.entries(this.manifest.schema?.definitions || {})) {
		let value = definition?.value;
		if (
			definition?.readonly !== true &&
			this.options.initialValues &&
			Object.prototype.hasOwnProperty.call(this.options.initialValues, name)
		) value = this.options.initialValues[name];
		if (definition?.type === 'select' && (value === undefined || value === null)) value = '';
		if (definition?.type === 'attestation' && value !== true) value = false;
		this.values[name] = value;
	}
}

/**
 * The step arrives evaluated for empty answers, so a check on mount only adds a round trip, unless
 * answers were carried in (they must be checked) or nothing is visibly missing (only the server can
 * then say whether the step is ready).
 */
export function needsMountCheck() {
	const definitions = this.manifest.schema?.definitions || {};
	const seeded = Object.keys(this.options.initialValues || {})
		.some((name) => definitions[name] && definitions[name].readonly !== true && this.options.initialValues[name] !== undefined);
	return seeded || this.validationProblems().length === 0;
}

export const EXPERIENCES = new Set(['form', 'guided_assessment', 'determination', 'checklist']);
