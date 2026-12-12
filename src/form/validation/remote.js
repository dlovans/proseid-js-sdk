import { errorMessage } from '../../errors.js';

export async function validate() {
	if (this.destroyed || !this.manifest) return null;
	const { responses, fingerprint } = this.validationRequest();
	if (this.lastValidation && this.lastValidationFingerprint === fingerprint) {
		// The answers went back to ones already checked (for example a choice flipped and flipped
		// back while its check was out): reuse that result and end "checking" here too.
		this.validationScheduled = false;
		this.valid = this.lastValidation.valid === true;
		this.renderIssues(this.lastValidation.issues || []);
		this.updateSubmitState();
		this.settleValidation({ checked: true });
		this.updateValidationNavigator();
		return this.lastValidation;
	}
	if (this.validationPromise && this.validationPromiseFingerprint === fingerprint) {
		return this.validationPromise;
	}
	const sequence = ++this.validationSequence;
	this.validationScheduled = false;
	this.validationInFlight = true;
	this.validationAbort?.abort();
	this.validationAbort = new AbortController();
	this.setStatus('checking', this.copy.checking);
	const signal = this.validationAbort.signal;
	const request = (async () => {
		try {
			const result = await this.api.validate(
				this.manifest.step.nodeId,
				responses,
				this.manifest.step.effectiveAt,
				this.locale,
				signal
			);
			if (sequence !== this.validationSequence) return null;
			this.lastValidation = result;
			this.lastValidationFingerprint = fingerprint;
			this.valid = result.valid === true;
			this.validationLocked = false;
			this.applyDefinitions(result.definitions || {});
			this.renderIssues(result.issues || []);
			if (this.experience === 'determination') this.refreshDetermination();
			this.updateSubmitState();
			this.settleValidation({ checked: true });
			this.emit('validation', { valid: this.valid, status: result.status, issues: result.issues || [] });
			return result;
		} catch (error) {
			if (error?.name === 'AbortError') return null;
			if (sequence !== this.validationSequence) return null;
			this.valid = false;
			this.updateSubmitState();
			const message = errorMessage(error.code, this.copy.checkFailed, this.copy);
			this.settleValidation({ state: 'error', message });
			if (error?.code === 'step_changed' && this.formError) {
				this.validationLocked = true;
				this.formError.hidden = false;
				this.formError.textContent = message;
				this.updateSubmitState();
			}
			this.emit('error', { error });
			return null;
		}
	})();
	this.validationPromise = request;
	this.validationPromiseFingerprint = fingerprint;
	this.updateValidationNavigator();
	try {
		return await request;
	} finally {
		if (this.validationPromise === request) {
			this.validationPromise = null;
			this.validationPromiseFingerprint = '';
			this.validationAbort = null;
			this.validationInFlight = false;
			this.updateValidationNavigator();
		}
	}
}

/**
 * End "checking" however a check ends: with a result, a reused result, a local error that never
 * reaches the server, or a failure. Resets the determination indicator and the status line.
 * @param {{ checked?: boolean, state?: string, message?: string }} [outcome]
 */
export function settleValidation({ checked = false, state, message } = {}) {
	if (this.experience === 'determination' && this.determinationActivity) {
		this.determinationActivity.classList.remove('evaluating');
		this.determinationActivity.querySelector('span').textContent = checked
			? this.copy.determinationAuto
			: this.copy.determinationWaiting;
	}
	const ready = checked && this.valid;
	this.setStatus(state ?? (ready ? 'ready' : 'idle'), message ?? (ready ? this.copy.ready : this.copy.incomplete));
}
