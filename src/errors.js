export class ProseIDError extends Error {
	constructor(code, message, status = 0, details = {}) {
		super(message);
		this.name = 'ProseIDError';
		this.code = code;
		this.status = status;
		this.details = details;
	}
}

const messages = {
	publishable_key_required: 'This journey is missing its ProseID publishable key.',
	invalid_publishable_key: 'This journey is using an invalid or revoked ProseID key.',
	secret_key_not_allowed: 'Use a publishable ProseID key in the browser, never a secret key.',
	journey_not_allowed: 'This journey is not available for this ProseID key.',
	embed_origin_not_allowed: 'This website is not allowed to show this journey.',
	invalid_journey: 'A valid journey ID is required.',
	journey_not_found: 'This journey is no longer available.',
	journey_unavailable: 'A step in this journey is not available right now.',
	journey_paused: 'This journey is paused.',
	check_limit_reached: 'This journey is not taking answers right now.',
	run_not_found: 'This journey could not be continued. Start again.',
	run_expired: 'This journey has expired. Start again.',
	step_changed: 'This step changed while it was open. Reload before continuing.',
	experience_not_supported: 'This step needs a newer version of the ProseID JavaScript SDK.',
	plan_required: 'This journey is temporarily unavailable. Nothing was saved.',
	rate_limited: 'Too many requests. Wait a moment and try again.',
	validation_failed: 'Check the highlighted fields and try again.',
	signature_required: 'A signature is required before this step can be completed.',
	invalid_signature: 'The signature details are incomplete or invalid.',
	invalid_email: 'Enter a valid email address.',
	receipt_not_available: 'This completed Record is not available for email delivery.',
	email_not_configured: 'Email delivery is temporarily unavailable.',
	send_failed: 'The copy could not be sent. Try again.',
	signing_not_available: 'This signature method is not available here.',
	encryption_unavailable: 'Secure storage is unavailable. Nothing was saved. Try again shortly.',
	proof_unavailable: 'The proof service is unavailable. Nothing was saved. Try again shortly.',
	service_unavailable: 'ProseID is temporarily unavailable. Try again shortly.',
	timeout: 'ProseID took too long to answer. Check your connection and try again.'
};

export function errorMessage(code, fallback = '') {
	return messages[code] || fallback || 'The request could not be completed.';
}
