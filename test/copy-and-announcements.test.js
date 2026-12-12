import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mountJourney, mountStep } from '../src/index.js';
import { en } from '../src/i18n/en.js';
import { sv } from '../src/i18n/sv.js';
import { API_KEY, manifest as baseManifest, response } from './support/fixtures.js';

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

describe('Swedish copy and the page language', () => {
	it('has Swedish copy for every error English has', () => {
		expect(Object.keys(sv.errors).sort()).toEqual(Object.keys(en.errors).sort());
		for (const value of Object.values(sv.errors)) expect(value).toMatch(/\S/);
	});

	it('says why a check failed in Swedish', async () => {
		const definitions = { name: { type: 'string', label: 'Namn' } };
		const { step } = setup({ definitions, locale: 'sv', validate: async () => { throw Object.assign(new Error('slow down'), { code: 'rate_limited' }); } });
		await step.ready;
		const input = shadow().querySelector('input[name="name"]');
		input.value = 'Ada';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		await vi.waitFor(() => expect(shadow().querySelector('.status-copy').textContent).toBe(sv.errors.rate_limited));
	});

	it('says a submission was not saved in Swedish', async () => {
		const definitions = { name: { type: 'string', label: 'Namn' } };
		const { step, transport } = setup({ definitions, locale: 'sv', validate: async () => result(definitions, [], true) });
		transport.complete.mockRejectedValue(Object.assign(new Error('down'), { code: 'service_unavailable' }));
		await step.ready;
		shadow().querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(shadow().querySelector('.status-copy').textContent).toBe(sv.submissionNotSaved));
		expect(shadow().querySelector('.form-error').textContent).toBe(sv.errors.service_unavailable);
	});

	it('lets the website reword one error without losing the rest', async () => {
		const definitions = { name: { type: 'string', label: 'Name' } };
		const { step } = setup({ definitions, messages: { errors: { rate_limited: 'Easy there.' } } });
		await step.ready;
		expect(step.copy.errors.rate_limited).toBe('Easy there.');
		expect(step.copy.errors.timeout).toBe(en.errors.timeout);
	});

	it('marks the step with its language, follows a switch, and gives the page its own back', async () => {
		document.querySelector('#form').setAttribute('lang', 'de');
		const { step } = setup({ definitions: { name: { type: 'string', label: 'Name' } }, locale: 'sv' });
		await step.ready;
		const host = document.querySelector('#form');
		expect(host.getAttribute('lang')).toBe('sv');
		step.setLocale('en');
		expect(host.getAttribute('lang')).toBe('en');
		step.destroy();
		expect(host.getAttribute('lang')).toBe('de');
	});

	it('marks an embedded journey with its language', async () => {
		const fetch = vi.fn(() => response({ ok: true, journey: {
			id: 'journey_1', status: 'live', title: 'Kundintag', policies: 1, questions: 0, language: 'sv',
			publisher: { slug: 'acme', name: 'Acme', logo: null }, presentation: { theme: 'light', appearance: {}, colors: {}, attribution: 'full' }
		} }));
		const journey = mountJourney('#journey', { apiKey: API_KEY, journey: 'journey_1', fetch, locale: 'sv' });
		await journey.ready;
		expect(document.querySelector('#journey').getAttribute('lang')).toBe('sv');
		journey.destroy();
		expect(document.querySelector('#journey').hasAttribute('lang')).toBe(false);
	});
});

describe('live messages', () => {
	it('leaves an unchanged message alone, so it is not announced again', async () => {
		const definitions = { a: { type: 'string', label: 'A' }, b: { type: 'string', label: 'B' } };
		const issue = { field_id: 'a', severity: 'warning', kind: 'custom', message: 'Check A' };
		const { step } = setup({ definitions, validate: async () => result(definitions, [issue]) });
		await step.ready;
		await step.validate();
		const error = shadow().querySelector('[data-field="a"] .error') ?? step.fields.get('a').error;
		await vi.waitFor(() => expect(error.textContent).not.toBe(''));
		const writes = [];
		new MutationObserver((records) => writes.push(...records)).observe(error, { childList: true, characterData: true, subtree: true });
		const b = shadow().querySelector('input[name="b"]');
		b.value = 'changed';
		b.dispatchEvent(new Event('input', { bubbles: true }));
		await step.validate();
		await new Promise((resolve) => setTimeout(resolve, 0));
		expect(writes).toHaveLength(0);
		expect(error.textContent).not.toBe('');
	});
});
