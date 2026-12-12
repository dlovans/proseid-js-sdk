import { expect, it, vi } from 'vitest';
import { mountStep, mountTest } from '../../src/index.js';
import { styles } from '../../src/styles.js';
import { manifest, response, API_KEY } from '../support/fixtures.js';

export function navigationTests() {
	it('renders the co-branded manifest and leaves submit available to reveal missing answers', async () => {
		const fetch = vi.fn()
			.mockImplementationOnce(() => response(manifest));
		const instance = mountTest('#form', { apiKey: API_KEY, fetch });
		await instance.ready;
		expect(fetch.mock.calls[0][1].headers['x-proseid-key']).toBe(API_KEY);
		expect(fetch.mock.calls[0][1].headers['x-proseid-embed-origin']).toBe(location.origin);
		// The step arrives evaluated for empty answers: nothing is checked until there is an answer.
		expect(fetch).toHaveBeenCalledTimes(1);
		const root = document.querySelector('#form').shadowRoot;
		expect(root.querySelector('h1').textContent).toBe('Client intake');
		expect(root.textContent).toContain('Acme Legal');
		expect(root.textContent).toContain('Verified by');
		expect(root.querySelector('button[type="submit"]').disabled).toBe(false);
	});

	it('turns answer status into a smooth navigator without disabling completion', async () => {
		const twoFieldManifest = {
			...manifest,
			schema: { definitions: {
				full_name: { type: 'string', label: 'Full name', required: true, min_length: 3 },
				country: { type: 'select', label: 'Country', required: true, options: ['se'] }
			} }
		};
		const transport = {
			manifest: vi.fn().mockResolvedValue(twoFieldManifest),
			validate: vi.fn(async (_nodeId, values) => ({
				ok: true,
				valid: values.full_name === 'Ada' && values.country === 'se',
				status: values.full_name === 'Ada' && values.country === 'se' ? 'READY' : 'INCOMPLETE',
				definitions: twoFieldManifest.schema.definitions,
				issues: []
			})),
			complete: vi.fn(),
			emailReceipt: vi.fn()
		};
		const instance = mountStep('#form', { transport, validateDelay: 5 });
		await instance.ready;
		const root = document.querySelector('#form').shadowRoot;
		const navigator = root.querySelector('.validation-navigator');
		const orb = root.querySelector('.validation-orb');
		expect(navigator.closest('.action-meta')).not.toBeNull();
		expect(root.querySelector('.action-meta .privacy')).toBeNull();
		expect(styles).toContain('border-radius: var(--proseid-button-radius)');
		expect(styles).toContain('border-radius: var(--proseid-control-radius)');
		expect(navigator.dataset.state).toBe('needed');
		expect(orb.textContent).toBe('2');
		expect(root.querySelector('.validation-label').textContent).toBe('2 answers needed');
		expect(root.querySelector('.submit').disabled).toBe(false);

		orb.click();
		expect(navigator.dataset.open).toBe('true');
		root.querySelector('.validation-jump').click();
		const name = root.querySelector('input[name="full_name"]');
		expect(root.activeElement).toBe(name);
		expect(name.getAttribute('aria-invalid')).toBe('true');

		name.value = 'x';
		name.dispatchEvent(new Event('input', { bubbles: true }));
		await vi.waitFor(() => expect(navigator.dataset.state).toBe('attention'));
		expect(root.querySelector('.validation-label').textContent).toBe('2 answers need attention');

		name.value = 'Ada';
		name.dispatchEvent(new Event('input', { bubbles: true }));
		const country = root.querySelector('select[name="country"]');
		country.value = 'se';
		country.dispatchEvent(new Event('change', { bubbles: true }));
		expect(navigator.dataset.state).toBe('checking');
		await vi.waitFor(() => expect(navigator.dataset.state).toBe('ready'));
		expect(root.querySelector('.validation-label').textContent).toBe('Ready to complete');
		expect(orb.querySelector('.icon')).not.toBeNull();
		expect(root.querySelector('.submit').disabled).toBe(false);
	});

	it('tells a respondent to reload when the server rejects a stale legal date', async () => {
		const fetch = vi.fn()
			.mockImplementationOnce(() => response(manifest))
			.mockImplementationOnce(() => response({ ok: false, error: 'step_changed' }, 409));
		const instance = mountTest('#form', { apiKey: API_KEY, fetch, validateDelay: 0 });
		await instance.ready;
		const root = document.querySelector('#form').shadowRoot;
		const name = root.querySelector('input[name="full_name"]');
		name.value = 'Ada Lovelace';
		name.dispatchEvent(new Event('input', { bubbles: true }));
		await vi.waitFor(() => expect(root.querySelector('.form-error').hidden).toBe(false));
		expect(root.textContent).toContain('Reload before continuing');
		expect(root.querySelector('button[type="submit"]').disabled).toBe(true);
	});
}
