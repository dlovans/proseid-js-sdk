import { text } from '../dom.js';
import { iconSource } from '../../icons.js';

export function defaultSubmitLabel() {
	// A journey step that leads on to another step doesn't submit anything final yet.
	if (this.manifest?.step?.continues === true) return this.copy.continue;
	if (this.experience === 'guided_assessment') return this.copy.completeAssessment;
	if (this.experience === 'determination') return this.copy.confirmDetermination;
	if (this.experience === 'checklist') return this.copy.completeChecklist;
	return this.copy.submit;
}

export function setButtonBusy(button, busy, label) {
	if (!button) return;
	button.classList.toggle('is-loading', busy);
	button.setAttribute('aria-busy', String(busy));
	button.replaceChildren();
	if (busy) {
		const spinner = text('span', 'button-spinner');
		spinner.setAttribute('aria-hidden', 'true');
		button.append(spinner);
	}
	button.append(text('span', 'button-label', label));
}

export function renderPrivacy() {
	const privacy = text('div', 'privacy');
	privacy.innerHTML = iconSource('lock');
	privacy.append(text('span', '', this.attribution === 'hidden' ? this.copy.privacyWhiteLabel : this.copy.privacy));
	return privacy;
}

export function renderActions({ standardForm = false } = {}) {
	const actions = text('div', standardForm ? 'actions standard-form-actions' : 'actions');
	const meta = text('div', 'action-meta');
	meta.append(this.validationNavigator);
	actions.append(meta, this.submitButton);
	return actions;
}

export function updateSubmitState() {
	if (!this.submitButton) return;
	this.submitButton.disabled = this.submitting || this.guidedChecking || this.validationLocked;
	this.updateValidationNavigator();
}

export function setStatus(state, copy) {
	if (!this.statusNode) return;
	this.statusNode.dataset.state = state;
	this.statusNode.querySelector('.status-copy').textContent = copy;
}
