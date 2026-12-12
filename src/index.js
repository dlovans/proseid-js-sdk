import { ProseIDStep } from './ProseIDStep.js';
import { ProseIDJourney } from './journey/ProseIDJourney.js';
import { ProseIDError } from './errors.js';
import { TestApi } from './api.js';
import { normalizeAttribution } from './presentation.js';
import { VERSION } from './version.js';
import { COLOR_TOKEN_NAMES, THEME_NAMES } from './themes.js';

export { COLOR_TOKEN_NAMES, ProseIDError, ProseIDJourney, ProseIDStep, THEME_NAMES, VERSION };

/** Embed a live journey on your website: its start, routing questions, Policy steps and end. */
export function mountJourney(target, options) {
	return new ProseIDJourney(target, options);
}

/** Show one Policy step through a host transport. ProseID's hosted journey page uses this. */
export function mountStep(target, options) {
	return new ProseIDStep(target, options);
}

/** Show ProseID's built-in test Policy with real validation. Nothing is saved or billed. */
export function mountTest(target, options = {}) {
	const transport = new TestApi({
		apiBase: options.apiBase,
		apiKey: options.apiKey,
		attribution: normalizeAttribution(options.branding?.proseid),
		parentOrigin: options.parentOrigin || globalThis.location?.origin || '',
		fetchImpl: options.fetch
	});
	return new ProseIDStep(target, { ...options, transport });
}

/** Mount every `[data-proseid-journey]` element, with `data-proseid-key` and `data-proseid-api`. */
export function mountAll(defaults = {}) {
	return [...document.querySelectorAll('[data-proseid-journey]')].map((element) => mountJourney(element, {
		...defaults,
		journey: element.getAttribute('data-proseid-journey'),
		apiKey: element.getAttribute('data-proseid-key') || defaults.apiKey,
		apiBase: element.getAttribute('data-proseid-api') || defaults.apiBase
	}));
}
