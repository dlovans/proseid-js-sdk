import { ProseIDStep } from './ProseIDStep.js';
import { ProseIDError } from './errors.js';
import { TestApi } from './api.js';
import { normalizeAttribution } from './presentation.js';
import { VERSION } from './version.js';
import { COLOR_TOKEN_NAMES, THEME_NAMES } from './themes.js';

export { COLOR_TOKEN_NAMES, ProseIDError, ProseIDStep, THEME_NAMES, VERSION };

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
