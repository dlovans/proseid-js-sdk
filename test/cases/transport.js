import { expect, it, vi } from 'vitest';
import { mountStep, mountTest } from '../../src/index.js';
import { TestApi } from '../../src/api.js';
import { JourneyApi } from '../../src/journey/api.js';
import { manifest, response, API_KEY } from '../support/fixtures.js';

export function transportTests() {
	it('requires a browser-safe publishable key for the test Policy', () => {
		expect(() => mountTest('#form', { fetch: vi.fn() })).toThrow(/publishable key/i);
		expect(() => mountTest('#form', { apiKey: `proseid_sk_${'a'.repeat(48)}`, fetch: vi.fn() })).toThrow(/publishable key/i);
	});

	it('requires a step transport', () => {
		expect(() => mountStep('#form', {})).toThrow(/transport must provide a manifest/);
		expect(() => mountStep('#form', { transport: { manifest() {}, validate() {} } })).toThrow(/complete\(\)/);
	});

	it('uses an injected host transport without requiring or exposing a publishable key', async () => {
		const transport = {
			manifest: vi.fn().mockResolvedValue(manifest),
			validate: vi.fn().mockResolvedValue({
				ok: true,
				valid: true,
				status: 'READY',
				definitions: manifest.schema.definitions,
				issues: []
			}),
			complete: vi.fn(),
			emailReceipt: vi.fn()
		};
		const onChange = vi.fn();
		const instance = mountStep('#form', {
			transport,
			recordId: 'j-run_123-step_1',
			initialValues: { full_name: 'Restored respondent' },
			onChange
		});
		await instance.ready;
		expect(transport.manifest).toHaveBeenCalledWith();
		expect(document.querySelector('#form').shadowRoot.querySelector('input[name="full_name"]').value)
			.toBe('Restored respondent');
		expect(transport.validate).toHaveBeenCalledWith(
			'step_1',
			{ full_name: 'Restored respondent' },
			'2026-07-16',
			'en',
			expect.any(AbortSignal)
		);
		expect(onChange).not.toHaveBeenCalled();
	});

	it('restores the canonical completion view without validating or submitting again', async () => {
		const completion = {
			ok: true,
			status: 'completed',
			recordId: 'hosted_record_123',
			effectiveAt: '2026-07-16',
			logicVersion: '1.0.0',
			temporalRange: null,
			duplicate: false,
			delivered: { email: false, webhook: false },
			result: { status: 'READY', outcomes: [], notices: [] }
		};
		const transport = {
			manifest: vi.fn().mockResolvedValue(manifest),
			validate: vi.fn(),
			complete: vi.fn(),
			emailReceipt: vi.fn()
		};
		const onComplete = vi.fn();
		const instance = mountStep('#form', {
			transport,
			recordId: 'hosted_record_123',
			initialCompletion: completion,
			onComplete,
			autoFocusCompletion: false
		});
		await instance.ready;
		const root = document.querySelector('#form').shadowRoot;
		expect(root.querySelector('.completion-view')).not.toBeNull();
		expect(root.textContent).toContain('hosted_record_123');
		expect(transport.validate).not.toHaveBeenCalled();
		expect(transport.complete).not.toHaveBeenCalled();
		expect(onComplete).not.toHaveBeenCalled();
	});

	it('refuses an experience this SDK cannot show', async () => {
		const transport = {
			manifest: vi.fn().mockResolvedValue({ ...manifest, step: { ...manifest.step, experience: 'wizard' } }),
			validate: vi.fn(),
			complete: vi.fn()
		};
		const onError = vi.fn();
		const instance = mountStep('#form', { transport, onError });
		await expect(instance.ready).rejects.toMatchObject({ code: 'experience_not_supported' });
		expect(onError).toHaveBeenCalledWith(expect.objectContaining({ code: 'experience_not_supported' }));
		expect(document.querySelector('#form').shadowRoot.textContent).toContain('newer version');
	});

	it('accepts HTTPS and localhost API origins but rejects unsafe transport', () => {
		expect(() => new TestApi({ apiKey: API_KEY, apiBase: 'http://proseid.example', fetchImpl: vi.fn() }))
			.toThrow(/valid HTTPS/i);
		expect(() => new TestApi({ apiKey: API_KEY, apiBase: 'http://localhost:4173', fetchImpl: vi.fn() }))
			.not.toThrow();
	});

	it('reaches journeys and runs only through the embed API, with the run token in a header or body', async () => {
		const fetch = vi.fn().mockImplementation(() => response({ ok: true, journey: { id: 'journey_1' } }));
		const api = new JourneyApi({ journey: 'journey_1', apiKey: API_KEY, fetchImpl: fetch });
		await api.summary();
		await api.start();
		await api.read('run_1234567890abcdef', 'token_value');
		await api.act('run_1234567890abcdef', 'token_value', { action: 'continue', nodeId: 'message_1' });
		const [summary, start, read, act] = fetch.mock.calls;
		expect(summary[0]).toBe('https://proseid.com/api/embed/v1/journeys/journey_1');
		expect(summary[1].method).toBe('GET');
		expect(start[0]).toBe('https://proseid.com/api/embed/v1/journeys/journey_1');
		expect(start[1].method).toBe('POST');
		expect(read[0]).toBe('https://proseid.com/api/embed/v1/journey-runs/run_1234567890abcdef');
		expect(read[0]).not.toContain('token');
		expect(read[1].headers['x-journey-token']).toBe('token_value');
		expect(JSON.parse(act[1].body)).toEqual({ token: 'token_value', action: 'continue', nodeId: 'message_1' });
		for (const [, init] of fetch.mock.calls) {
			expect(init.headers['x-proseid-key']).toBe(API_KEY);
			expect(init.credentials).toBe('omit');
		}
		expect(() => new JourneyApi({ journey: 'acme/intake', apiKey: API_KEY, fetchImpl: vi.fn() })).toThrow(/valid journey ID/);
	});
}
