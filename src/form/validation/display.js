import { isEmptyValue, localConstraintIssue } from './local-constraints.js';
import { friendlyIssue } from './issue-copy.js';

export function applyDefinitions(definitions) {
	for (const [name, resolved] of Object.entries(definitions)) {
		const field = this.fields.get(name);
		if (!field) continue;
		field.engineVisible = resolved?.visible !== false;
		field.definition = { ...field.definition, ...resolved };
		field.wrap.hidden = !field.engineVisible;
		const required = resolved?.required === true;
		for (const control of field.controls || [field.control]) control.required = required;
		field.required.hidden = !required;
		field.message.textContent = resolved?.ui_message || '';
		field.message.hidden = !resolved?.ui_message;
	}
	if (this.experience === 'guided_assessment' && this.guidedPhase === 'questions') this.refreshGuided();
	if (this.experience === 'checklist') this.updateChecklistProgress();
	this.updateAnswerProgress();
	this.updateValidationNavigator();
}

export function clearStaleFieldEvaluation(name) {
	const field = this.fields.get(name);
	if (!field) return;
	field.error.textContent = '';
	field.message.textContent = this.manifest.schema?.definitions?.[name]?.ui_message || '';
	field.message.hidden = !field.message.textContent;
}

export function shouldShow(issue) {
	if (this.submittedAttempted) return true;
	if (issue?.local === true && !isEmptyValue(this.fields.get(issue.field_id)?.definition, this.values[issue.field_id])) return true;
	if (issue?.trigger === 'completion') return false;
	if (issue?.trigger === 'correction') return this.blurred.has(issue.field_id);
	return issue?.severity === 'warning' || issue?.severity === 'notice';
}

/**
 * Show the issues to show now. The messages sit in live regions, so only what changed is written:
 * a screen reader announces a new or changed message, not every message again on each check.
 */
export function renderIssues(issues) {
	const messages = new Map();
	const formIssues = [];
	for (const issue of issues) {
		if (!this.shouldShow(issue)) continue;
		const field = this.fields.get(issue.field_id);
		if (field) {
			const broken = localConstraintIssue(issue.field_id, field.definition, this.values[issue.field_id]);
			messages.set(issue.field_id, friendlyIssue(issue, field.label, this.copy, broken));
		}
		else formIssues.push(friendlyIssue(issue, this.copy.thisField, this.copy));
	}
	if (this.submittedAttempted && this.experience === 'checklist') {
		for (const name of this.checklistControlNames()) {
			if (!this.reviewed.has(name) && this.fields.has(name) && !messages.get(name)) messages.set(name, this.copy.checklistChoose);
		}
	}
	for (const [name, field] of this.fields) {
		const message = messages.get(name) || '';
		if (field.error.textContent !== message) field.error.textContent = message;
		const invalid = String(messages.has(name));
		for (const control of field.controls || [field.control]) {
			if (control.getAttribute('aria-invalid') !== invalid) control.setAttribute('aria-invalid', invalid);
		}
	}
	const formMessage = formIssues.join(' ');
	if (this.formError.textContent !== formMessage) this.formError.textContent = formMessage;
	this.formError.hidden = formIssues.length === 0;
}
