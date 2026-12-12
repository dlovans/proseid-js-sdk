import { en } from './i18n/en.js';

export class ProseIDError extends Error {
	constructor(code, message, status = 0, details = {}) {
		super(message);
		this.name = 'ProseIDError';
		this.code = code;
		this.status = status;
		this.details = details;
	}
}

/**
 * The respondent-facing message for an error code, in the step's or journey's language (`copy`),
 * else the given fallback (such as the server's message).
 */
export function errorMessage(code, fallback = '', copy = en) {
	return copy?.errors?.[code] || fallback || copy?.errors?.request_failed || en.errors.request_failed;
}
