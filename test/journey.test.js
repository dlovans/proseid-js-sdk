import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mountJourney } from '../src/index.js';
import { response, API_KEY } from './support/fixtures.js';

const RUN = 'run_1234567890abcdef';
const TOKEN = 't'.repeat(43);
const summary = {
	id: 'journey_1', status: 'live', title: 'Client onboarding', description: 'Two minutes, start to finish.',
	policies: 1, questions: 1, language: 'en',
	publisher: { slug: 'acme', name: 'Acme Legal', logo: null },
	presentation: { theme: 'light', appearance: {}, colors: {}, attribution: 'full' }
};
const question = { type: 'question', nodeId: 'where', label: 'Where are you based?', options: [{ value: 'Sweden', label: 'Sweden' }, { value: 'Norway', label: 'Norway' }] };
const policy = {
	type: 'policy', nodeId: 'intake', title: 'Client intake',
	policy: {
		schema_id: 'intake', version: '1.0.0', title: 'Intake', experience: 'form', signing_mode: 'none', effective_at: '2026-12-12',
		completion_binding: 'b'.repeat(43), temporal_context: null, author: null,
		schema: { metadata: { language: 'en' }, definitions: {
			full_name: { type: 'string', label: 'Full name', required: true },
			country: { type: 'select', label: 'Country', options: ['Sweden', 'Norway'], required: true }
		} }
	}
};
const finish = { type: 'finish', nodeId: 'end', title: 'All set', body: 'Thanks, we have it.' };
const state = (step, extra = {}) => ({ ok: true, runId: RUN, journeyId: 'journey_1', journeyVersion: 3, status: 'active', step, answers: {}, items: [], ...extra });

/** A fake embed API: summary, start, read and the run's moves. */
function server(overrides = {}) {
	const calls = [];
	const fetch = vi.fn(async (url, init) => {
		const path = new URL(url).pathname;
		const body = init.body ? JSON.parse(init.body) : null;
		calls.push({ path, method: init.method, body, headers: init.headers });
		const handled = overrides[body?.action ?? (path.includes('journey-runs') ? 'read' : init.method === 'GET' ? 'summary' : 'start')]?.(body);
		if (handled) return handled;
		if (path === '/api/embed/v1/journeys/journey_1') {
			return init.method === 'GET' ? response({ ok: true, journey: summary }) : response({ token: TOKEN, ...state(question) }, 201);
		}
		if (init.method === 'GET') return response(state(policy, { answers: { country: 'Sweden' } }));
		if (body.action === 'answer') return response(state(policy, { answers: { country: body.value } }));
		if (body.action === 'validate') {
			const valid = Boolean(body.responses.full_name) && Boolean(body.responses.country);
			return response({ ok: true, valid, status: valid ? 'READY' : 'INCOMPLETE', definitions: policy.policy.schema.definitions, issues: [] });
		}
		if (body.action === 'complete') {
			const items = [{ nodeId: 'intake', recordId: `j-${RUN}-intake`, title: 'Client intake' }];
			return response({
				ok: true, recordId: items[0].recordId, duplicate: false, delivered: { email: false },
				result: { status: 'READY', outcomes: [], notices: [] }, receiptCapability: body.receiptCapability,
				state: state(finish, { status: 'completed', items })
			});
		}
		return response({ ok: false, error: 'bad_request' }, 400);
	});
	return { fetch, calls };
}

const roots = [];
function mount(options) {
	const journey = mountJourney('#journey', { apiKey: API_KEY, journey: 'journey_1', validateDelay: 0, autoFocusCompletion: false, ...options });
	roots.push(journey);
	return journey;
}
const root = () => document.querySelector('#journey').shadowRoot;
const button = (label) => [...root().querySelectorAll('button')].find((b) => b.textContent === label);
const stepRoot = () => root().querySelector('.journey-step')?.shadowRoot;

beforeEach(() => {
	document.body.innerHTML = '<div id="journey"></div>';
	localStorage.clear();
	sessionStorage.clear();
});
afterEach(() => {
	for (const journey of roots.splice(0)) journey.destroy();
});

describe('Embedded journeys', () => {
	it('needs a publishable key and a journey ID before any request', () => {
		const fetch = vi.fn();
		expect(() => mountJourney('#journey', { journey: 'journey_1', fetch })).toThrow(/publishable key/i);
		expect(() => mountJourney('#journey', { apiKey: API_KEY, journey: 'a/b', fetch })).toThrow(/valid journey ID/);
		expect(fetch).not.toHaveBeenCalled();
	});

	it('shows the start card without starting a run', async () => {
		const { fetch, calls } = server();
		const onReady = vi.fn();
		await mount({ fetch, onReady }).ready;
		expect(root().querySelector('h1').textContent).toBe('Client onboarding');
		expect(root().textContent).toContain('Two minutes, start to finish.');
		expect(root().textContent).toContain('Acme Legal');
		expect(root().querySelector('.proseid-brand')).not.toBeNull();
		expect(onReady).toHaveBeenCalledWith({ journey: summary });
		expect(calls.map((c) => c.method)).toEqual(['GET']);
	});

	it('runs a routing question, a Policy step with carried answers, and the end', async () => {
		const { fetch, calls } = server();
		const events = { step: vi.fn(), record: vi.fn(), complete: vi.fn(), change: vi.fn() };
		const outerChange = vi.fn();
		document.querySelector('#journey').addEventListener('proseid:change', outerChange);
		await mount({ fetch, onStep: events.step, onRecord: events.record, onComplete: events.complete, onChange: events.change }).ready;
		button('Start').click();
		await vi.waitFor(() => expect(root().querySelector('.journey-choice')).not.toBeNull());
		expect(JSON.parse(localStorage.getItem('proseid:journey:journey_1'))).toEqual({ runId: RUN, token: TOKEN });
		root().querySelector('.journey-choice').click();
		await vi.waitFor(() => expect(stepRoot()?.querySelector('input[name="full_name"]')).toBeTruthy());
		expect(root().querySelector('.journey-bar').textContent).toContain('Step 1');
		expect(stepRoot().querySelector('h1').textContent).toBe('Client intake');
		// The routing answer fills in the Policy's country question, which stays hidden.
		expect(stepRoot().querySelector('[data-field-name="country"]').hidden).toBe(true);
		expect(stepRoot().querySelector('[data-field-name="full_name"]').hidden).toBe(false);

		const input = stepRoot().querySelector('input[name="full_name"]');
		input.value = 'Ada Lovelace';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		await vi.waitFor(() => expect(stepRoot().querySelector('button[type="submit"]').disabled).toBe(false));
		expect(events.change).toHaveBeenCalledWith(expect.objectContaining({ nodeId: 'intake', name: 'full_name' }));
		expect(outerChange).toHaveBeenCalledTimes(events.change.mock.calls.length);
		stepRoot().querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(events.record).toHaveBeenCalledWith(expect.objectContaining({ nodeId: 'intake', recordId: `j-${RUN}-intake` })));

		const completion = calls.find((c) => c.body?.action === 'complete').body;
		expect(completion).toMatchObject({ token: TOKEN, nodeId: 'intake', completionBinding: 'b'.repeat(43), responses: { full_name: 'Ada Lovelace', country: 'Sweden' } });
		expect(completion.receiptCapability).toMatch(/^[A-Za-z0-9_-]{43}$/);
		expect(calls.filter((c) => c.body?.action === 'validate').every((c) => c.body.token === TOKEN && c.body.nodeId === 'intake')).toBe(true);
		await vi.waitFor(() => expect(button('Continue')).toBeDefined());
		button('Continue').click();
		expect(root().querySelector('h1').textContent).toBe('All set');
		expect(root().querySelector('.journey-records').textContent).toContain('Client intake');
		expect(events.complete).toHaveBeenCalledWith({ runId: RUN, records: [{ nodeId: 'intake', recordId: `j-${RUN}-intake`, title: 'Client intake' }] });
		expect(events.step.mock.calls.map(([d]) => d.type)).toEqual(['question', 'policy', 'finish']);
		expect(localStorage.getItem('proseid:journey:journey_1')).toBeNull();
		for (const call of calls) expect(call.headers['x-proseid-key']).toBe(API_KEY);
	});

	it('offers to continue a run this browser started, reading it with the token in a header', async () => {
		localStorage.setItem('proseid:journey:journey_1', JSON.stringify({ runId: RUN, token: TOKEN }));
		const { fetch, calls } = server();
		const onStart = vi.fn();
		await mount({ fetch, onStart }).ready;
		expect(button('Continue where you left off')).toBeDefined();
		expect(button('Start again')).toBeDefined();
		button('Continue where you left off').click();
		await vi.waitFor(() => expect(onStart).toHaveBeenCalledWith({ runId: RUN, resumed: true }));
		// The run is read once, alongside the summary, and that read serves the resume too.
		const reads = calls.filter((c) => c.path.endsWith(RUN) && c.method === 'GET');
		expect(reads).toHaveLength(1);
		expect(reads.every((c) => c.headers['x-journey-token'] === TOKEN && !c.path.includes(TOKEN))).toBe(true);
	});

	it('explains a website that is not allowed and a run that has expired', async () => {
		const blocked = server({ summary: () => response({ ok: false, error: 'embed_origin_not_allowed' }, 403) });
		const onError = vi.fn();
		await mount({ fetch: blocked.fetch, onError }).ready;
		expect(root().textContent).toContain('This website is not allowed to show this journey.');
		expect(onError).toHaveBeenCalledWith(expect.objectContaining({ code: 'embed_origin_not_allowed' }));

		document.body.innerHTML = '<div id="journey"></div>';
		const expired = server({ answer: () => response({ ok: false, error: 'run_expired' }, 410) });
		await mount({ fetch: expired.fetch, autoStart: true }).ready;
		await vi.waitFor(() => expect(root().querySelector('.journey-choice')).not.toBeNull());
		root().querySelector('.journey-choice').click();
		await vi.waitFor(() => expect(root().textContent).toContain('This journey has expired'));
		expect(button('Start again')).toBeDefined();
		expect(localStorage.getItem('proseid:journey:journey_1')).toBeNull();
	});

	it('follows the journey attribution and language, and keeps the respondent choice', async () => {
		const swedish = { ...summary, language: 'sv', presentation: { ...summary.presentation, attribution: 'hidden' } };
		const { fetch, calls } = server({ summary: () => response({ ok: true, journey: swedish }) });
		const onLanguage = vi.fn();
		await mount({ fetch, onLanguage }).ready;
		expect(root().querySelector('.proseid-brand')).toBeNull();
		expect(button('Börja')).toBeDefined();
		const picker = root().querySelector('.language-selector select');
		picker.value = 'en';
		picker.dispatchEvent(new Event('change'));
		expect(button('Start')).toBeDefined();
		expect(localStorage.getItem('proseid_language')).toBe('en');
		expect(onLanguage).toHaveBeenCalledWith({ language: 'en' });
		button('Start').click();
		await vi.waitFor(() => expect(calls).toHaveLength(2));
		expect(calls[1].headers['x-proseid-attribution']).toBe('hidden');
	});

	it('keeps the answers given on a step and brings them back when the page is reloaded', async () => {
		localStorage.setItem('proseid:journey:journey_1', JSON.stringify({ runId: RUN, token: TOKEN }));
		const first = server();
		await mount({ fetch: first.fetch, autoStart: true }).ready;
		await vi.waitFor(() => expect(stepRoot()?.querySelector('input[name="full_name"]')).toBeTruthy());
		const name = stepRoot().querySelector('input[name="full_name"]');
		name.value = 'Ada';
		name.dispatchEvent(new Event('input', { bubbles: true }));
		const key = `proseid:journey-answers:${RUN}:intake`;
		const saved = JSON.parse(sessionStorage.getItem(key));
		expect(saved.values).toMatchObject({ full_name: 'Ada' });
		expect(Date.parse(saved.savedAt)).not.toBeNaN();

		for (const journey of roots.splice(0)) journey.destroy();
		document.body.innerHTML = '<div id="journey"></div>';
		const second = server();
		await mount({ fetch: second.fetch, autoStart: true }).ready;
		await vi.waitFor(() => expect(stepRoot()?.querySelector('input[name="full_name"]')?.value).toBe('Ada'));
	});

	it('forgets the answers kept for a step once it is complete', async () => {
		localStorage.setItem('proseid:journey:journey_1', JSON.stringify({ runId: RUN, token: TOKEN }));
		const { fetch } = server();
		await mount({ fetch, autoStart: true }).ready;
		await vi.waitFor(() => expect(stepRoot()?.querySelector('input[name="full_name"]')).toBeTruthy());
		const name = stepRoot().querySelector('input[name="full_name"]');
		name.value = 'Ada Lovelace';
		name.dispatchEvent(new Event('input', { bubbles: true }));
		expect(sessionStorage.getItem(`proseid:journey-answers:${RUN}:intake`)).not.toBeNull();
		stepRoot().querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(button('Continue')).toBeDefined());
		expect(sessionStorage.getItem(`proseid:journey-answers:${RUN}:intake`)).toBeNull();
	});

	it('draws the step again when it changed on the server, keeping the answers given', async () => {
		localStorage.setItem('proseid:journey:journey_1', JSON.stringify({ runId: RUN, token: TOKEN }));
		let changed = 1;
		const { fetch, calls } = server({
			validate: (body) => (body.responses.full_name && changed-- > 0 ? response({ ok: false, error: 'step_changed' }, 409) : null)
		});
		await mount({ fetch, autoStart: true }).ready;
		await vi.waitFor(() => expect(stepRoot()?.querySelector('input[name="full_name"]')).toBeTruthy());
		const before = stepRoot();
		const name = before.querySelector('input[name="full_name"]');
		name.value = 'Ada';
		name.dispatchEvent(new Event('input', { bubbles: true }));
		await vi.waitFor(() => expect(calls.filter((c) => c.path.endsWith(RUN) && c.method === 'GET')).toHaveLength(2));
		await vi.waitFor(() => expect(stepRoot()).not.toBe(before));
		await vi.waitFor(() => expect(stepRoot().querySelector('input[name="full_name"]').value).toBe('Ada'));
		expect(root().textContent).not.toContain('This journey moved on');
	});

	it('stops at the "moved on" screen when the step keeps changing', async () => {
		localStorage.setItem('proseid:journey:journey_1', JSON.stringify({ runId: RUN, token: TOKEN }));
		const { fetch, calls } = server({
			validate: (body) => (body.responses.full_name ? response({ ok: false, error: 'step_changed' }, 409) : null)
		});
		await mount({ fetch, autoStart: true }).ready;
		await vi.waitFor(() => expect(stepRoot()?.querySelector('input[name="full_name"]')).toBeTruthy());
		const name = stepRoot().querySelector('input[name="full_name"]');
		name.value = 'Ada';
		name.dispatchEvent(new Event('input', { bubbles: true }));
		// Redrawn once (the kept answer is checked again on mount), then it stops instead of looping.
		await vi.waitFor(() => expect(root().textContent).toContain('This journey moved on'));
		expect(root().querySelector('.journey-step')).toBeNull();
		expect(calls.filter((c) => c.path.endsWith(RUN) && c.method === 'GET')).toHaveLength(2);
	});

	it('reads the summary and the kept run at the same time', async () => {
		localStorage.setItem('proseid:journey:journey_1', JSON.stringify({ runId: RUN, token: TOKEN }));
		const started = [];
		let release;
		const gate = new Promise((resolve) => { release = resolve; });
		const { fetch: inner } = server();
		const fetch = vi.fn(async (url, init) => {
			started.push(new URL(url).pathname);
			await gate;
			return inner(url, init);
		});
		const journey = mount({ fetch });
		await vi.waitFor(() => expect(started).toHaveLength(2));
		expect(started).toEqual(expect.arrayContaining(['/api/embed/v1/journeys/journey_1', expect.stringContaining(RUN)]));
		release();
		await journey.ready;
		expect(button('Continue where you left off')).toBeDefined();
	});
});
