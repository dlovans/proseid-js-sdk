/**
 * The respondent's own details, with the hints that let browsers and password managers fill them in
 * (WCAG 2.2, 1.3.5). A journey's Contact step uses them, and so does a Policy's text question that
 * says which detail it asks for (`autofill: 'email'`). Hints only: any answer is still accepted.
 */
export const AUTOFILL = Object.freeze({
	name: Object.freeze({ autocomplete: 'name' }),
	email: Object.freeze({ autocomplete: 'email', inputMode: 'email' }),
	phone: Object.freeze({ autocomplete: 'tel', inputMode: 'tel' }),
	company: Object.freeze({ autocomplete: 'organization' }),
	website: Object.freeze({ autocomplete: 'url', inputMode: 'url' })
});

/** Mark a question's one-line text input. @param {HTMLInputElement} input @param {Record<string, any>} definition */
export function applyAutofill(input, definition) {
	if (definition.type !== 'string' || !Object.hasOwn(AUTOFILL, definition.autofill ?? '')) return;
	const { autocomplete, inputMode } = AUTOFILL[definition.autofill];
	input.setAttribute('autocomplete', autocomplete);
	if (inputMode) input.inputMode = inputMode;
}
