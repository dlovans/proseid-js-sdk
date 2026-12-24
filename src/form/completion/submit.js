import { ProseIDError, errorMessage } from '../../errors.js';
import { returnFocus, scrollBehavior } from '../focus.js';
import { normalizedResponses } from '../validation/request.js';

export async function submit(event) {
	event.preventDefault();
	if (this.destroyed || this.submitting) return;
	this.cancelScheduledValidation();
	this.submittedAttempted = true;
	const localIssues = this.localValidationIssues(null, { includeRequired: true });
	if (localIssues.some((issue) => issue.severity === 'error')) {
		const { fingerprint } = this.validationRequest();
		const currentServerIssues =
			this.lastValidationFingerprint === fingerprint ? this.lastValidation?.issues || [] : [];
		this.renderIssues([...currentServerIssues, ...localIssues]);
		this.valid = false;
		this.settleValidation();
		this.validationNavigatorOpen = true;
		this.updateValidationNavigator();
		await this.navigateToFirstProblem(this.validationProblems());
		return;
	}
	if (this.experience === 'checklist') {
		const firstUnreviewed = this.checklistControlNames().find((name) => !this.reviewed.has(name));
		if (firstUnreviewed) {
			this.renderIssues(this.lastValidation?.issues || []);
			const field = this.fields.get(firstUnreviewed);
			field?.wrap?.scrollIntoView?.({ behavior: scrollBehavior(), block: 'center' });
			this.focusField(firstUnreviewed);
			return;
		}
	}
	const validation = this.valid && this.lastValidation ? this.lastValidation : await this.validate();
	if (!validation?.valid) {
		this.renderIssues(validation?.issues || []);
		this.refreshDetermination();
		await this.focusFirstInvalid(validation);
		return;
	}
	this.submitting = true;
	this.submitButton.disabled = true;
	this.setButtonBusy(this.submitButton, true, this.copy.submitting);
	this.setStatus('checking', this.copy.creating);
	this.emit('submit', { values: { ...this.values } });
	try {
		let signature = null;
		if (this.manifest.capabilities?.signing?.requested) {
			const mode = this.manifest.capabilities.signing.mode;
			if (mode === 'basic') {
				this.setStatus('checking', this.copy.awaitingSignature);
				signature = await this.collectBasicSignature();
				if (!signature) {
					this.submitting = false;
					this.updateSubmitState();
					this.setButtonBusy(this.submitButton, false, this.options.submitLabel || this.defaultSubmitLabel());
					this.setStatus('ready', this.copy.ready);
					returnFocus(this.shadow, this.submitButton);
					return;
				}
				this.emit('signing', { mode, signature });
			} else {
				// Only the built-in typed signature exists; `load` refuses any other requested mode.
				throw new ProseIDError('signing_not_available', 'This signature method is not available here.');
			}
		}
		const result = await this.api.complete(
			this.manifest.step.nodeId,
			this.recordId,
			normalizedResponses(this.manifest.schema?.definitions || {}, this.values),
			this.manifest.step.effectiveAt,
			signature,
			this.locale
		);
		this.renderComplete(result);
		this.emit('complete', result);
	} catch (error) {
		this.submitting = false;
		if (error?.code === 'validation_failed' && Array.isArray(error?.details?.issues)) {
			this.valid = false;
			this.lastValidation = {
				...(this.lastValidation || {}),
				valid: false,
				status: error.details.status || 'INVALID',
				issues: error.details.issues
			};
			this.renderIssues(error.details.issues);
			this.refreshDetermination();
			await this.focusFirstInvalid(this.lastValidation);
		}
		this.updateSubmitState();
		this.setButtonBusy(this.submitButton, false, this.options.submitLabel || this.defaultSubmitLabel());
		this.formError.hidden = false;
		this.formError.textContent = errorMessage(error.code, error.message, this.copy);
		returnFocus(this.shadow, this.submitButton);
		this.setStatus('error', this.copy.submissionNotSaved);
		this.emit('error', { error });
	}
}
