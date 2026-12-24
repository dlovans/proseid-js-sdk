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

/**
 * The status line under the step's title. Screen readers hear it when it settles on something new
 * (ready, no longer ready, an error, saving), not at every keystroke's check.
 */
export function setStatus(state, copy) {
	if (!this.statusNode) return;
	const previous = this.settledState;
	this.statusNode.dataset.state = state;
	this.statusNode.querySelector('.status-copy').textContent = copy;
	if (state === 'checking' && !this.submitting) return;
	this.settledState = state;
	if (state === 'idle' && previous !== 'ready') return;
	this.announce(copy);
}

/** Say a short message to screen readers. The same message twice in a row is said once. */
export function announce(message) {
	if (this.liveNode && this.liveNode.textContent !== message) this.liveNode.textContent = message;
}
