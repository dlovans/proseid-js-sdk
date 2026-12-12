import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mountStep } from '../src/index.js';
import { sv } from '../src/i18n/sv.js';
import { API_KEY, manifest as baseManifest } from './support/fixtures.js';

const result = (definitions, issues = [], valid = false) => ({ ok: true, valid, status: valid ? 'READY' : 'INCOMPLETE', definitions, issues });
const shadow = () => document.querySelector('#form').shadowRoot;

function setup({ experience = 'form', definitions, validate, locale, messages } = {}) {
	const manifest = { ...baseManifest, step: { ...baseManifest.step, experience }, schema: { definitions } };
	const transport = { manifest: vi.fn(async () => manifest), validate: vi.fn(validate ?? (async () => result(definitions))), complete: vi.fn() };
	const step = mountStep('#form', { transport, validateDelay: 0, ...(locale ? { locale } : {}), ...(messages ? { messages } : {}) });
	return { step, transport };
}

beforeEach(() => {
	document.body.innerHTML = '<div id="form"></div><div id="journey"></div>';
	localStorage.clear();
	sessionStorage.clear();
});

describe('checklist answers across a language change', () => {
	it('keeps the visible Yes or No after switching language', async () => {
		const definitions = { mfa: { type: 'boolean', label: 'MFA', statement: 'MFA is on', required: true } };
		const { step } = setup({ experience: 'checklist', definitions });
		await step.ready;
		const yes = () => shadow().querySelector('.checklist-boolean .boolean-choice button');
		yes().click();
		expect(yes().classList.contains('selected')).toBe(true);
		step.setLocale('sv');
		expect(yes().textContent).toBe(sv.yes);
		expect(yes().classList.contains('selected')).toBe(true);
		expect(yes().getAttribute('aria-pressed')).toBe('true');
		expect(yes().nextElementSibling.getAttribute('aria-pressed')).toBe('false');
	});
});
