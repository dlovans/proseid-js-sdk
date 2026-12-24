import { errorMessage } from '../errors.js';
import { text } from '../form/dom.js';
import { returnFocus } from '../form/focus.js';
import { EMAIL_RE } from '../form/input-patterns.js';
import { setButtonBusy } from '../form/rendering/actions.js';

/**
 * One email to the respondent with every Record of the run so far (the `email` move). Prefilled
 * with the email from the contact step, if one was given. Called with the journey as `this`.
 * @param {{ title?: string, help: string, kind: 'finish' | 'progress' }} options
 */
export function emailPanel({ title = '', help, kind }) {
	const section = text('section', `receipt-copy journey-email journey-email-${kind}`);
	if (title) section.append(text('h2', '', title));
	section.append(text('p', 'receipt-help', help));
	const form = document.createElement('form');
	form.className = 'receipt-form';
	form.noValidate = true;
	const id = `proseid-journey-email-${kind}`;
	const field = text('div', 'receipt-field');
	const label = text('label', 'receipt-label', this.copy.receiptLabel);
	label.htmlFor = id;
	const row = text('div', 'receipt-row');
	const input = document.createElement('input');
	Object.assign(input, { id, className: 'receipt-input', type: 'email', inputMode: 'email', autocomplete: 'email', placeholder: this.copy.receiptPlaceholder, maxLength: 320, required: true, spellcheck: false });
	input.value = this.emailDraft ?? this.state?.contact?.email ?? '';
	const button = text('button', 'receipt-button', this.copy.receiptAction);
	button.type = 'submit';
	const status = text('p', 'receipt-status');
	status.id = `${id}-status`;
	status.setAttribute('role', 'status');
	status.setAttribute('aria-live', 'polite');
	input.setAttribute('aria-describedby', status.id);
	const ready = () => { button.disabled = !EMAIL_RE.test(input.value.trim()); };
	if (this.emailSent) {
		status.dataset.state = 'sent';
		status.textContent = this.copy.receiptSent(this.emailSent);
	}
	ready();
	input.addEventListener('input', () => {
		this.emailDraft = input.value;
		input.setAttribute('aria-invalid', 'false');
		status.dataset.state = 'idle';
		status.textContent = '';
		ready();
	});
	form.addEventListener('submit', async (event) => {
		event.preventDefault();
		const email = input.value.trim();
		if (!EMAIL_RE.test(email)) {
			input.setAttribute('aria-invalid', 'true');
			status.dataset.state = 'error';
			status.textContent = this.copy.receiptInvalid;
			input.focus();
			return;
		}
		const held = this.shadow.activeElement;
		input.disabled = true;
		button.disabled = true;
		setButtonBusy(button, true, this.copy.receiptSending);
		status.dataset.state = 'idle';
		status.textContent = '';
		try {
			await this.emailRecords(email);
			if (this.destroyed) return;
			this.emailSent = email;
			status.dataset.state = 'sent';
			status.textContent = this.copy.receiptSent(email);
		} catch (error) {
			if (this.destroyed) return;
			this.emit('error', { error });
			status.dataset.state = 'error';
			status.textContent = error?.code === 'rate_limited' ? this.copy.receiptRateLimited : errorMessage(error?.code, this.copy.receiptError, this.copy);
		} finally {
			if (!this.destroyed) {
				input.disabled = false;
				setButtonBusy(button, false, this.copy.receiptAction);
				ready();
				returnFocus(this.shadow, held);
			}
		}
	});
	row.append(input, button);
	field.append(label, row, status);
	form.append(field);
	section.append(form);
	return section;
}

/**
 * "Email me what I've done so far", on the steps before the finish: only when the journey offers
 * it and the run already has a Record to send. Collapsed until the respondent asks for it.
 */
export function progressOffer() {
	const state = this.state;
	if (state?.status !== 'active' || state?.respondentEmail?.progress !== true || !(state.items?.length > 0)) return null;
	const wrap = text('div', 'journey-progress-email');
	const toggle = text('button', 'secondary-action journey-progress-toggle', this.copy.journeyProgressOffer);
	toggle.type = 'button';
	toggle.setAttribute('aria-expanded', String(this.progressOpen === true));
	const panel = this.emailPanel({ help: this.copy.journeyProgressHelp(state.items.length), kind: 'progress' });
	panel.hidden = this.progressOpen !== true;
	panel.id = 'proseid-journey-email-progress-panel';
	toggle.setAttribute('aria-controls', panel.id);
	toggle.addEventListener('click', () => {
		this.progressOpen = !this.progressOpen;
		toggle.setAttribute('aria-expanded', String(this.progressOpen));
		panel.hidden = !this.progressOpen;
		if (this.progressOpen) panel.querySelector('input')?.focus();
	});
	wrap.append(toggle, panel);
	return wrap;
}
