import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mountStep } from '../src/index.js';
import { manifest as baseManifest } from './support/fixtures.js';

/** Keyboard, structure and announcement rules (WCAG 2.2 AA) the renderer's markup must keep. */
const root = () => document.querySelector('#form').shadowRoot;
const $ = (selector) => root().querySelector(selector);
const key = (node, name, init = {}) => node.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, composed: true, cancelable: true, ...init }));
const type = (input, value) => {
	input.value = value;
	input.dispatchEvent(new Event('input', { bubbles: true }));
};
const submit = () => $('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));

async function mount({ experience = 'form', definitions, step = {}, valid = false, issues = [], signing = false, ...options }) {
	const manifest = {
		...baseManifest,
		step: { ...baseManifest.step, experience, ...step },
		schema: { definitions },
		capabilities: { ...baseManifest.capabilities, signing: signing ? { requested: true, available: true, mode: 'basic' } : baseManifest.capabilities.signing }
	};
	const transport = {
		manifest: vi.fn(async () => manifest),
		validate: vi.fn(async () => ({ ok: true, valid, status: valid ? 'READY' : 'INCOMPLETE', definitions, issues })),
		complete: vi.fn(async () => ({ recordId: 'rec_1', result: null, handoff: { next: { title: 'Next one' }, because: null } }))
	};
	const instance = mountStep('#form', { transport, validateDelay: 0, ...options });
	await instance.ready;
	return { instance, transport };
}

beforeEach(() => {
	// happy-dom keeps an element removed with the last test's page as the focused one.
	document.querySelector('#form')?.shadowRoot?.activeElement?.blur();
	document.body.innerHTML = '<div id="form"></div>';
	localStorage.clear();
	sessionStorage.clear();
});

describe('focus', () => {
	it('focus() goes to the step heading, and the saved screen takes it after Submit', async () => {
		const { instance } = await mount({ definitions: { name: { type: 'string', label: 'Name' } }, valid: true });
		instance.focus();
		expect(root().activeElement).toBe($('h1'));
		submit();
		await vi.waitFor(() => expect($('.handoff-view h1')).not.toBeNull());
		expect(root().activeElement).toBe($('.handoff-view h1'));
	});

	it('a finished step restored by the host leaves the focus alone', async () => {
		await mount({ definitions: { name: { type: 'string', label: 'Name' } }, initialCompletion: { recordId: 'rec_1', result: null } });
		expect($('.completion-view h1')).not.toBeNull();
		expect(root().activeElement).toBeNull();
	});

	it('stays on the language selector when the language changes', async () => {
		await mount({ definitions: { name: { type: 'string', label: 'Name' } } });
		const select = $('.language-selector select');
		select.focus();
		select.value = 'sv';
		select.dispatchEvent(new Event('change', { bubbles: true }));
		expect($('.language-selector select')).not.toBe(select);
		expect(root().activeElement).toBe($('.language-selector select'));
	});

	it('keeps an error this browser found when the language changes, in the new language', async () => {
		const { instance } = await mount({ definitions: { count: { type: 'number', label: 'Count', max: 500 } } });
		type($('input[name="count"]'), '900');
		const error = () => instance.fields.get('count').error.textContent;
		await vi.waitFor(() => expect(error()).toBe('Enter 500 or less.'));
		instance.setLocale('sv');
		expect(error()).toBe('Ange 500 eller mindre.');
		expect($('input[name="count"]').getAttribute('aria-invalid')).toBe('true');
	});

	it('follows a guided assessment: the next answer, not its info button, then the review and back', async () => {
		const definitions = { a: { type: 'string', label: 'A' }, b: { type: 'string', label: 'B', info: 'About B' } };
		const { instance } = await mount({ experience: 'guided_assessment', definitions, valid: true });
		const next = () => $('.guided-navigation .primary-action').click();
		next();
		await vi.waitFor(() => expect(instance.guidedIndex).toBe(1));
		expect(root().activeElement).toBe($('input[name="b"]'));
		expect($('.head [role="status"]').textContent).toBe('Question 2 of 2');
		next();
		await vi.waitFor(() => expect(instance.guidedPhase).toBe('review'));
		expect(root().activeElement).toBe($('.guided-review h2'));
		$('.guided-review-actions .secondary-action').click();
		expect(root().activeElement).toBe($('input[name="b"]'));
	});

	it('goes to an earlier guided question on release, not on press', async () => {
		const definitions = { a: { type: 'string', label: 'A' }, b: { type: 'string', label: 'B' } };
		const { instance } = await mount({ experience: 'guided_assessment', definitions, valid: true });
		type($('input[name="a"]'), 'x');
		$('.guided-navigation .primary-action').click();
		await vi.waitFor(() => expect(instance.guidedIndex).toBe(1));
		const button = $('li[data-field="a"] .guided-path-button');
		button.dispatchEvent(new PointerEvent('pointerdown', { button: 0, bubbles: true }));
		button.dispatchEvent(new MouseEvent('mousedown', { button: 0, bubbles: true }));
		expect(instance.guidedIndex).toBe(1);
		button.click();
		expect(instance.guidedIndex).toBe(0);
	});
});

describe('the signature dialog', () => {
	it('keeps Tab inside, ties its error to the field, and gives focus back', async () => {
		await mount({ definitions: { name: { type: 'string', label: 'Name' } }, valid: true, signing: true });
		submit();
		await vi.waitFor(() => expect($('.signature-dialog')).not.toBeNull());
		const name = $('.signature-input');
		expect(root().activeElement).toBe(name);
		expect($('.shell').inert).toBe(true);
		key(name, 'Tab', { shiftKey: true });
		expect(root().activeElement).toBe($('.signature-confirm'));
		key($('.signature-confirm'), 'Tab');
		expect(root().activeElement).toBe(name);
		$('.signature-form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		expect(name.getAttribute('aria-invalid')).toBe('true');
		expect(root().getElementById(name.getAttribute('aria-describedby')).textContent).toMatch(/at least two characters/);
		key(name, 'Escape');
		await vi.waitFor(() => expect(root().activeElement).toBe($('button.submit')));
		expect($('.shell').inert).toBe(false);
	});
});

describe('the date picker', () => {
	const definitions = { on: { type: 'date', label: 'Start', min: '2024-01-10', max: '2024-12-31', value: '2024-01-31' } };
	const day = () => root().activeElement?.dataset?.date;

	it('is a grid of rows whose arrow keys move by day, week and month within the allowed dates', async () => {
		await mount({ definitions });
		$('.date-trigger').click();
		expect($('[role="grid"]').querySelectorAll('[role="row"]')).toHaveLength(7);
		expect($('[role="grid"]').querySelectorAll('[role="columnheader"]')).toHaveLength(7);
		expect(root().querySelectorAll('.date-grid button[tabindex="0"]')).toHaveLength(1);
		expect(day()).toBe('2024-01-31');
		for (const [name, expected] of [['ArrowRight', '2024-02-01'], ['ArrowLeft', '2024-01-31'], ['PageDown', '2024-02-29'], ['ArrowUp', '2024-02-22'], ['Home', '2024-02-19'], ['End', '2024-02-25'], ['PageUp', '2024-01-25'], ['PageUp', '2024-01-10']]) {
			key(root().activeElement, name);
			expect(day(), name).toBe(expected);
		}
	});

	it('keeps the focus on Next month, keeps Tab inside, and Escape returns to the button', async () => {
		await mount({ definitions });
		$('.date-trigger').click();
		const next = $('.date-navigation .next');
		next.focus();
		next.click();
		expect(root().activeElement).toBe(next);
		expect($('.date-panel-title strong').textContent).toBe('February');
		const last = $('.today-action').disabled ? $('.date-panel-footer button') : $('.today-action');
		last.focus();
		key(last, 'Tab');
		expect(root().activeElement).toBe($('.date-year-select'));
		key(root().activeElement, 'Escape');
		expect($('.date-panel')).toBeNull();
		expect(root().activeElement).toBe($('.date-trigger'));
	});
});

describe('names, errors and announcements', () => {
	it('says what to enter instead, also when the server names the rule in English', async () => {
		const definitions = {
			count: { type: 'number', label: 'Antal', min: 1, max: 500 },
			on: { type: 'date', label: 'Datum' },
			ref: { type: 'string', label: 'Ref', min_length: 4 }
		};
		const { instance } = await mount({ definitions, locale: 'sv' });
		const error = (name) => instance.fields.get(name).error.textContent;
		type($('input[name="count"]'), '900');
		type($('input[name="on"]'), '2024-02-30');
		type($('input[name="ref"]'), 'AB');
		instance.renderIssues([
			{ field_id: 'count', severity: 'error', kind: 'constraint_violation', trigger: 'correction', local: true, message: 'Must be at most 500' },
			...instance.localValidationIssues(['on', 'ref'])
		]);
		expect(error('count')).toBe('Ange 500 eller mindre.');
		expect(error('on')).toBe('Ange ett datum som ÅÅÅÅ-MM-DD, till exempel 2026-01-31.');
		expect(error('ref')).toBe('Värdet är för kort. Ange minst 4 tecken.');
		expect($('.format-hint').textContent).toBe('Format: ÅÅÅÅ-MM-DD');
		expect($('input[name="on"]').getAttribute('aria-describedby').split(' ')).toContain($('.format-hint').id);
	});

	it('ties a checklist error to the Yes and No buttons and names the pair with "Required"', async () => {
		const definitions = { mfa: { type: 'boolean', label: 'MFA', statement: 'MFA is on', required: true } };
		await mount({ experience: 'checklist', definitions });
		submit();
		const [yes] = root().querySelectorAll('.boolean-choice button');
		await vi.waitFor(() => expect(root().activeElement).toBe(yes));
		const described = yes.getAttribute('aria-describedby').split(' ').map((id) => root().getElementById(id)?.textContent).join('');
		expect(described).toMatch(/\S/);
		expect(root().getElementById($('.boolean-choice').getAttribute('aria-labelledby')).textContent).toBe('MFA is onRequired');
	});

	it('announces settled states only, and errors as alerts', async () => {
		const definitions = { name: { type: 'string', label: 'Name' } };
		const { instance, transport } = await mount({ definitions, valid: true });
		const live = $('.head [role="status"]');
		instance.setStatus('checking', 'Checking your answers…');
		expect(live.textContent).not.toBe('Checking your answers…');
		instance.setStatus('ready', 'Ready to complete');
		expect(live.textContent).toBe('Ready to complete');
		instance.setStatus('idle', 'Complete the required fields');
		expect(live.textContent).toBe('Complete the required fields');
		transport.complete.mockRejectedValueOnce(Object.assign(new Error('down'), { code: 'service_unavailable' }));
		submit();
		await vi.waitFor(() => expect($('.form-error').textContent).toMatch(/temporarily unavailable/));
		expect($('.form-error').getAttribute('role')).toBe('alert');
		expect(live.textContent).toBe('Submission not saved');
	});

	it('closes an explanation with Escape until the pointer or focus comes back', async () => {
		await mount({ definitions: { name: { type: 'string', label: 'Name', info: 'Why we ask' } } });
		const tip = $('.info-tip');
		$('.info-trigger').focus();
		$('.info-trigger').dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
		expect(tip.classList.contains('open')).toBe(true);
		key(document, 'Escape');
		expect(tip.classList.contains('open')).toBe(false);
		$('.info-trigger').dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
		$('.info-trigger').dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
		expect(tip.classList.contains('open')).toBe(true);
	});

	it('marks the Policy’s own words when they are in another language than the copy', async () => {
		await mount({ definitions: { name: { type: 'string', label: 'Name', required: true } }, step: { language: 'en' }, locale: 'sv' });
		expect($('h1').lang).toBe('en');
		expect($('.label').lang).toBe('en');
		expect($('.label .required').lang).toBe('sv');
		expect($('.status').hasAttribute('lang')).toBe(false);
	});
});

describe('the respondent’s own details', () => {
	it('lets the browser fill in a text question that says which detail it asks for, and no other', async () => {
		await mount({ definitions: {
			email: { type: 'string', label: 'Your email', autofill: 'email' },
			who: { type: 'string', label: 'Your name', autofill: 'name' },
			supplier: { type: 'string', label: 'Supplier name' },
			odd: { type: 'string', label: 'Odd', autofill: 'constructor' },
			count: { type: 'number', label: 'Count', autofill: 'phone' },
			story: { type: 'string', label: 'Story', multiline: true, autofill: 'name' }
		} });
		const hints = (name) => { const input = $(`[name="${name}"]`); return [input.type, input.getAttribute('autocomplete'), input.inputMode || '']; };
		// Still a text input: the mark never makes the browser refuse an answer.
		expect(hints('email')).toEqual(['text', 'email', 'email']);
		expect(hints('who')).toEqual(['text', 'name', '']);
		for (const name of ['supplier', 'odd', 'count', 'story']) expect($(`[name="${name}"]`).hasAttribute('autocomplete')).toBe(false);
	});
});

describe('names match what is shown', () => {
	it('names the answer status buttons with the count and words on them, open or closed', async () => {
		await mount({ definitions: { a: { type: 'string', label: 'A', required: true }, b: { type: 'string', label: 'B', required: true } } });
		const orb = $('.validation-orb');
		await vi.waitFor(() => expect(orb.textContent).toBe('2'));
		expect(orb.getAttribute('aria-label')).toBe('Open answer status: 2 answers needed');
		orb.click();
		expect(orb.getAttribute('aria-label')).toBe('Close answer status: 2 answers needed');
		expect($('.validation-jump').hasAttribute('aria-label')).toBe(false);
		expect($('.validation-copy').textContent).toBe('2 answers needed Go to the first unfinished answer');
		expect($('.proseid-brand').textContent).toContain('Verified by ProseID');
	});
});
