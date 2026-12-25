import { text } from '../form/dom.js';
import { EMAIL_RE } from '../form/input-patterns.js';

/** The details a contact step can ask for, with the browser hints that fill them in. */
const CONTACT_FIELDS = {
	name: { copy: 'contactName', type: 'text', autocomplete: 'name', maxLength: 120 },
	email: { copy: 'contactEmail', type: 'email', autocomplete: 'email', inputMode: 'email', maxLength: 320 },
	phone: { copy: 'contactPhone', hint: 'contactPhoneHint', type: 'tel', autocomplete: 'tel', inputMode: 'tel', maxLength: 40 },
	company: { copy: 'contactCompany', type: 'text', autocomplete: 'organization', maxLength: 160 },
	// `text`, not `url`: people type `example.com` without `https://`, which a url input refuses.
	website: { copy: 'contactWebsite', type: 'text', autocomplete: 'url', inputMode: 'url', maxLength: 200 }
};

/** Digits with optional +, spaces, dashes, dots and brackets; at least six digits. */
const PHONE_RE = /^\+?[\d\s().-]+$/;

/** A domain with a dot, with or without `http(s)://`, a port and a path. The server checks it again. */
const WEBSITE_RE = /^(?:https?:\/\/)?(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]{0,62}[\p{L}\p{N}])?\.)+\p{L}{2,63}(?::\d{2,5})?(?:[/?#]\S*)?$/iu;

/** What each detail's own check says when it fails. */
const INVALID = { email: 'receiptInvalid', phone: 'contactPhoneInvalid', website: 'contactWebsiteInvalid' };

/** The fields the step asks for, in its order, skipping any this SDK doesn't know. */
function askedFields(step) {
	const seen = new Set();
	return (Array.isArray(step.fields) ? step.fields : []).filter((field) => {
		if (!CONTACT_FIELDS[field?.key] || seen.has(field.key)) return false;
		seen.add(field.key);
		return true;
	});
}

/** Only what the step asks for, trimmed; empty answers are left out. */
export function contactValues(step, values) {
	const out = {};
	for (const { key } of askedFields(step)) {
		const value = String(values?.[key] ?? '').trim();
		if (value) out[key] = value;
	}
	return out;
}

/**
 * What is wrong with each detail, in the respondent's language. The server's `bad_contact` fields
 * mark the ones it refused; this browser's own check says why where it can.
 */
export function contactProblems(step, values, refused = {}, codes = {}) {
	const problems = {};
	for (const { key, required } of askedFields(step)) {
		const value = String(values?.[key] ?? '').trim();
		const label = this.copy[CONTACT_FIELDS[key].copy];
		let problem = '';
		if (!value && required) problem = this.copy.required(label);
		else if (value && key === 'email' && !EMAIL_RE.test(value)) problem = this.copy.receiptInvalid;
		else if (value && key === 'phone' && (!PHONE_RE.test(value) || value.replace(/\D/g, '').length < 6)) problem = this.copy.contactPhoneInvalid;
		else if (value && key === 'website' && !WEBSITE_RE.test(value)) problem = this.copy.contactWebsiteInvalid;
		else if (codes[key] === 'required') problem = this.copy.required(label);
		else if (codes[key] === 'too_long') problem = this.copy.tooLong;
		else if (refused[key] || codes[key]) problem = INVALID[key] ? this.copy[INVALID[key]] : this.copy.checkValue;
		if (problem) problems[key] = problem;
	}
	return problems;
}

/** The contact details step: who is filling in the journey. Called with the journey as `this`. */
export function contactScreen(step) {
	const values = this.contactDraft ?? { ...(this.state?.contact ?? {}), ...(step.values ?? {}) };
	this.contactDraft = values;
	const errors = this.contactErrors ?? {};
	const form = document.createElement('form');
	form.className = 'journey-contact';
	form.noValidate = true;
	const list = text('div', 'journey-contact-fields');
	for (const { key, required } of askedFields(step)) {
		const spec = CONTACT_FIELDS[key];
		const id = `proseid-contact-${step.nodeId}-${key}`.replace(/[^A-Za-z0-9_-]/g, '-');
		const wrap = text('div', 'field');
		const row = text('div', 'label-row');
		const label = text('label', 'label', this.copy[spec.copy]);
		label.htmlFor = id;
		if (required) label.append(text('span', 'required', this.copy.requiredLabel));
		row.append(label);
		const input = document.createElement('input');
		Object.assign(input, { id, name: key, type: spec.type, autocomplete: spec.autocomplete, maxLength: spec.maxLength, className: 'control', value: values[key] ?? '' });
		if (spec.inputMode) input.inputMode = spec.inputMode;
		if (key === 'email' || key === 'phone' || key === 'website') {
			input.spellcheck = false;
			input.autocapitalize = 'off';
		}
		input.required = required === true;
		if (required) input.setAttribute('aria-required', 'true');
		const error = text('span', 'error', errors[key] ?? '');
		error.id = `${id}-error`;
		const hint = spec.hint ? text('span', 'hint', this.copy[spec.hint]) : null;
		if (hint) hint.id = `${id}-hint`;
		input.setAttribute('aria-describedby', hint ? `${hint.id} ${error.id}` : error.id);
		input.setAttribute('aria-invalid', errors[key] ? 'true' : 'false');
		input.addEventListener('input', () => {
			this.contactDraft = { ...this.contactDraft, [key]: input.value };
			if (input.getAttribute('aria-invalid') === 'true') {
				input.setAttribute('aria-invalid', 'false');
				error.textContent = '';
				delete this.contactErrors[key];
			}
		});
		wrap.append(row, input, ...(hint ? [hint] : []), error);
		list.append(wrap);
	}
	const actions = text('div', 'journey-actions');
	const submit = text('button', 'submit', this.copy.continue);
	submit.type = 'submit';
	actions.append(submit);
	form.addEventListener('submit', (event) => {
		event.preventDefault();
		if (submit.disabled) return;
		const draft = { ...this.contactDraft };
		for (const input of form.querySelectorAll('input')) draft[input.name] = input.value;
		submit.disabled = true;
		submit.setAttribute('aria-busy', 'true');
		this.takeFocus = true;
		this.submitContact(step, draft);
	});
	form.append(list, actions);
	return this.card(
		text('h1', '', step.title || this.copy.contactTitle),
		step.body ? text('p', 'journey-body', step.body) : null,
		form,
		this.progressOffer()
	);
}

/** After a redraw with problems, put the cursor on the first one. */
export function focusContactError() {
	this.root.querySelector('.journey-contact input[aria-invalid="true"]')?.focus();
}
