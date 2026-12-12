import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mountJourney, mountTest } from '../src/index.js';
import { KeyedClient, REQUEST_TIMEOUT_MS } from '../src/api.js';
import { API_KEY, manifest, response } from './support/fixtures.js';

/** A request that never answers, but stops when it is aborted, like a browser fetch. */
const hanging = (_url, init) => new Promise((_resolve, reject) => {
	init.signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
});

beforeEach(() => {
	document.body.innerHTML = '<div id="form"></div><div id="journey"></div>';
	localStorage.clear();
	sessionStorage.clear();
});
afterEach(() => vi.useRealTimers());

describe('requests give up instead of spinning forever', () => {
	it('a check that never answers ends with a message to try again', async () => {
		vi.useFakeTimers();
		const fetch = vi.fn().mockImplementationOnce(() => response(manifest)).mockImplementation(hanging);
		const step = mountTest('#form', { apiKey: API_KEY, fetch, validateDelay: 0 });
		await step.ready;
		const root = document.querySelector('#form').shadowRoot;
		const name = root.querySelector('input[name="full_name"]');
		name.value = 'Ada Lovelace';
		name.dispatchEvent(new Event('input', { bubbles: true }));
		await vi.advanceTimersByTimeAsync(1);
		expect(root.querySelector('.status').dataset.state).toBe('checking');
		await vi.advanceTimersByTimeAsync(REQUEST_TIMEOUT_MS);
		expect(root.querySelector('.status').dataset.state).toBe('error');
		expect(root.querySelector('.status-copy').textContent).toMatch(/took too long/);
	});

	it('a journey that never loads shows the unavailable screen', async () => {
		vi.useFakeTimers();
		const fetch = vi.fn(hanging);
		const errors = [];
		const journey = mountJourney('#journey', { apiKey: API_KEY, fetch, journey: 'journey_1', onError: (error) => errors.push(error.code) });
		await vi.advanceTimersByTimeAsync(REQUEST_TIMEOUT_MS + 1);
		await journey.ready;
		expect(errors).toEqual(['timeout']);
		expect(document.querySelector('#journey').shadowRoot.textContent).toMatch(/Not available right now/);
	});

	it('the caller can still cancel a request before it times out', async () => {
		const client = new KeyedClient({ apiKey: API_KEY, fetchImpl: vi.fn(hanging) });
		const caller = new AbortController();
		const request = client.request('/api/embed/v1/test', { signal: caller.signal });
		caller.abort();
		await expect(request).rejects.toMatchObject({ name: 'AbortError' });
	});
});

describe('styles', () => {
	it('every step on a page adopts the same parsed stylesheet', async () => {
		document.body.innerHTML = '<div id="one"></div><div id="two"></div>';
		const replaceSync = vi.spyOn(CSSStyleSheet.prototype, 'replaceSync');
		const transport = () => ({ manifest: async () => manifest, validate: vi.fn(), complete: vi.fn() });
		const { mountStep } = await import('../src/index.js');
		const one = mountStep('#one', { transport: transport() });
		const two = mountStep('#two', { transport: transport() });
		await Promise.all([one.ready, two.ready]);
		const first = document.querySelector('#one').shadowRoot.adoptedStyleSheets;
		const second = document.querySelector('#two').shadowRoot.adoptedStyleSheets;
		expect(first).toHaveLength(1);
		expect(second[0]).toBe(first[0]);
		expect(replaceSync.mock.calls.length).toBeLessThanOrEqual(1);
		replaceSync.mockRestore();
	});
});
