import { text } from '../dom.js';
import { wrapTab } from '../focus.js';

export function collectBasicSignature() {
	return new Promise((resolve) => {
		const overlay = text('div', 'signature-overlay');
		const dialog = text('section', 'signature-dialog');
		dialog.setAttribute('role', 'dialog');
		dialog.setAttribute('aria-modal', 'true');
		dialog.setAttribute('aria-labelledby', 'proseid-signature-title');
		dialog.setAttribute('aria-describedby', 'proseid-signature-help');
		const eyebrow = text('div', 'signature-eyebrow', this.copy.basicSignature);
		const title = text('h2', '', this.copy.signatureTitle);
		title.id = 'proseid-signature-title';
		const help = text('p', 'signature-help', this.copy.signatureHelp);
		help.id = 'proseid-signature-help';
		const form = document.createElement('form');
		form.className = 'signature-form';
		form.noValidate = true;
		const nameLabel = text('label', 'signature-label', this.copy.signatureName);
		nameLabel.htmlFor = 'proseid-signature-name';
		const name = document.createElement('input');
		name.id = 'proseid-signature-name';
		name.className = 'signature-input';
		name.type = 'text';
		name.autocomplete = 'name';
		name.maxLength = 160;
		name.required = true;
		name.placeholder = this.copy.signaturePlaceholder;
		const acknowledgement = text('label', 'signature-acknowledgement');
		const checkbox = document.createElement('input');
		checkbox.type = 'checkbox';
		checkbox.required = true;
		const acknowledgementTrack = text('span', 'signature-toggle');
		acknowledgementTrack.setAttribute('aria-hidden', 'true');
		acknowledgement.append(checkbox, acknowledgementTrack, text('span', '', this.copy.signatureAcknowledgement));
		const error = text('p', 'signature-error');
		error.id = 'proseid-signature-error';
		error.setAttribute('role', 'alert');
		for (const control of [name, checkbox]) control.setAttribute('aria-describedby', error.id);
		const actions = text('div', 'signature-actions');
		const cancel = text('button', 'signature-cancel', this.copy.cancel);
		cancel.type = 'button';
		const confirm = text('button', 'signature-confirm', this.copy.signAndSubmit);
		confirm.type = 'submit';
		actions.append(cancel, confirm);
		form.append(nameLabel, name, acknowledgement, error, actions);
		dialog.append(eyebrow, title, help, form);
		overlay.append(dialog);

		// The step behind the dialog can't be reached by keyboard or screen reader while it is open.
		const shell = this.shadow.querySelector('.shell');
		let settled = false;
		const finish = (value) => {
			if (settled) return;
			settled = true;
			this.signatureCancel = null;
			overlay.remove();
			if (shell) shell.inert = false;
			resolve(value);
		};
		this.signatureCancel = () => finish(null);
		cancel.addEventListener('click', () => finish(null));
		overlay.addEventListener('keydown', (event) => {
			if (event.key === 'Escape') finish(null);
			else wrapTab(event, dialog);
		});
		const clearError = () => {
			error.textContent = '';
			for (const control of [name, checkbox]) control.removeAttribute('aria-invalid');
		};
		name.addEventListener('input', clearError);
		checkbox.addEventListener('change', clearError);
		form.addEventListener('submit', (event) => {
			event.preventDefault();
			const typedName = name.value.trim();
			if (typedName.length < 2 || !checkbox.checked) {
				error.textContent = typedName.length < 2 ? this.copy.signatureNameError : this.copy.signatureAcknowledgementError;
				const wrong = typedName.length < 2 ? name : checkbox;
				for (const control of [name, checkbox]) {
					if (control === wrong) control.setAttribute('aria-invalid', 'true');
					else control.removeAttribute('aria-invalid');
				}
				wrong.focus();
				return;
			}
			finish({ kind: 'basic', typed_name: typedName, acknowledged: true });
		});
		if (shell) shell.inert = true;
		this.shadow.append(overlay);
		name.focus();
	});
}
