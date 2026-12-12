import { en } from './i18n/en.js';
import { sv } from './i18n/sv.js';

const dictionaries = { en, sv };

/** The language the copy is in: the locale's own when there is copy for it, else English. */
export function copyLanguage(locale = 'en') {
	const language = String(locale).toLowerCase().split('-')[0];
	return Object.hasOwn(dictionaries, language) ? language : 'en';
}

export function messagesFor(locale = 'en', overrides = {}) {
	const copy = dictionaries[copyLanguage(locale)];
	return { ...copy, ...overrides, errors: { ...copy.errors, ...(overrides?.errors ?? {}) } };
}

/**
 * Tell the browser and assistive technology which language the step or journey is in: it is set
 * on the element it is mounted in (the shadow tree inherits it), and `restore` puts back what
 * the page had there.
 */
export function markLanguage(host, locale) {
	if (!pageLanguages.has(host)) pageLanguages.set(host, host.getAttribute('lang'));
	host.setAttribute('lang', copyLanguage(locale));
}

export function restoreLanguage(host) {
	if (!pageLanguages.has(host)) return;
	const pageLanguage = pageLanguages.get(host);
	pageLanguages.delete(host);
	if (pageLanguage === null) host.removeAttribute('lang');
	else host.setAttribute('lang', pageLanguage);
}

/** The `lang` each host had before a step or journey marked it. */
const pageLanguages = new WeakMap();
