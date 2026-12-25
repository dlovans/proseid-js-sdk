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
			// Like the server: a completion without its one-time receipt capability is refused.
			if (!/^[A-Za-z0-9_-]{40,128}$/.test(body.receiptCapability ?? '')) return response({ ok: false, error: 'bad_request' }, 400);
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

	it('links the publisher and author on the start card and in a Policy step only when they have a public page', async () => {
		const names = (node) => [...node.querySelector('.brand').querySelectorAll('.brand-organization, .brand-author')].map((el) => el.getAttribute('href'));
		for (const urls of [[null, null], ['https://proseid.com/templates/acme', 'https://proseid.com/templates/publishers/ada']]) {
			const [publisherUrl, authorUrl] = urls;
			const step = { ...policy, policy: { ...policy.policy, author: { username: 'ada', verified: false, profileUrl: authorUrl } } };
			const { fetch } = server({
				summary: () => response({ ok: true, journey: { ...summary, publisher: { ...summary.publisher, profileUrl: publisherUrl } } }),
				start: () => response({ token: TOKEN, ...state(step) }, 201)
			});
			const journey = mount({ fetch, resume: false });
			await journey.ready;
			expect(names(root())).toEqual([publisherUrl]);
			button('Start').click();
			await vi.waitFor(() => expect(stepRoot()?.querySelector('.brand')).toBeTruthy());
			expect(names(stepRoot())).toEqual(urls);
			expect(stepRoot().querySelector('.brand').textContent).toContain('@ada');
			journey.destroy();
		}
	});

	it('moves the focus to each new screen the respondent asked for, never when it loads by itself', async () => {
		const { fetch } = server();
		const deep = () => {
			let node = document.querySelector('#journey').shadowRoot.activeElement;
			while (node?.shadowRoot?.activeElement) node = node.shadowRoot.activeElement;
			return node;
		};
		await mount({ fetch }).ready;
		expect(deep()).toBeFalsy();
		button('Start').click();
		await vi.waitFor(() => expect(deep()?.textContent).toBe('Where are you based?'));
		root().querySelector('.journey-choice').click();
		await vi.waitFor(() => expect(stepRoot()?.activeElement?.textContent).toBe('Client intake'));
		const input = stepRoot().querySelector('input[name="full_name"]');
		input.value = 'Ada Lovelace';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		await vi.waitFor(() => expect(stepRoot().querySelector('button[type="submit"]').disabled).toBe(false));
		stepRoot().querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(root().querySelector('h1')?.textContent).toBe('All set'));
		expect(root().activeElement).toBe(root().querySelector('h1'));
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
		// The run requires a one-time receipt capability; the journey never uses it (one email covers the run).
		expect(completion.receiptCapability).toMatch(/^[A-Za-z0-9_-]{40,128}$/);
		expect(calls.filter((c) => c.body?.action === 'validate').every((c) => c.body.token === TOKEN && c.body.nodeId === 'intake')).toBe(true);
		// The run finished on this step: straight to the finish screen, no "Submission complete" in between.
		await vi.waitFor(() => expect(root().querySelector('h1')?.textContent).toBe('All set'));
		expect(root().textContent).not.toContain('Submission complete');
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
		await vi.waitFor(() => expect(root().querySelector('h1')?.textContent).toBe('All set'));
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

describe('A journey across several Policies', () => {
	const contact = {
		type: 'contact', nodeId: 'who', title: '', body: 'So we know who to send copies to.',
		fields: [{ key: 'name', required: true }, { key: 'email', required: true }, { key: 'phone', required: false }, { key: 'company', required: false }, { key: 'website', required: false }],
		values: {}
	};
	const intake = { ...policy, policy: { ...policy.policy, continues: true } };
	const kyc = { ...policy, nodeId: 'kyc', title: 'Identity check', policy: { ...policy.policy, schema_id: 'kyc', continues: false } };
	const risk = { status: 'READY', outcomes: [{ fieldId: 'risk_level', label: 'Risk level', type: 'string', value: 'High' }], notices: [] };
	const verified = { status: 'READY', outcomes: [{ fieldId: 'verified', label: 'Identity verified', type: 'boolean', value: true }], notices: [] };

	/** Start → contact → intake → kyc → finish, with both respondent emails offered. */
	function multiServer({ respondentEmail = { finish: true, progress: true }, email } = {}) {
		const calls = [];
		let given = {};
		// The country was answered at the entry point, so it is carried into both Policies.
		const run = (step, extra = {}) => ({ ...state(step, { answers: { country: 'Sweden' }, ...extra }), contact: given, respondentEmail });
		const fetch = vi.fn(async (url, init) => {
			const path = new URL(url).pathname;
			const body = init.body ? JSON.parse(init.body) : null;
			calls.push({ path, method: init.method, body });
			if (path === '/api/embed/v1/journeys/journey_1') {
				return init.method === 'GET' ? response({ ok: true, journey: { ...summary, policies: 2 } }) : response({ token: TOKEN, ...run(contact) }, 201);
			}
			if (body?.action === 'contact') {
				if (body.values.company) return response({ ok: false, error: 'bad_contact', fields: { company: 'Not allowed.', name: 'Too long.' }, codes: { name: 'too_long' } }, 400);
				given = body.values;
				return response(run(intake));
			}
			if (body?.action === 'validate') return response({ ok: true, valid: Boolean(body.responses.full_name), status: 'READY', definitions: policy.policy.schema.definitions, issues: [] });
			if (body?.action === 'complete' && !/^[A-Za-z0-9_-]{40,128}$/.test(body.receiptCapability ?? '')) return response({ ok: false, error: 'bad_request' }, 400);
			if (body?.action === 'complete' && body.nodeId === 'intake') {
				const items = [{ nodeId: 'intake', recordId: 'rec_intake_1', title: 'Client intake' }];
				return response({ ok: true, recordId: 'rec_intake_1', result: risk, because: { label: 'Risk level', value: 'High' }, state: run(kyc, { items }) });
			}
			if (body?.action === 'complete' && body.nodeId === 'kyc') {
				const items = [{ nodeId: 'intake', recordId: 'rec_intake_1', title: 'Client intake' }, { nodeId: 'kyc', recordId: 'rec_kyc_1', title: 'Identity check', result: verified }];
				return response({ ok: true, recordId: 'rec_kyc_1', result: verified, because: null, state: run(finish, { status: 'completed', items }) });
			}
			if (body?.action === 'email') return email?.(body) ?? response({ ok: true, sent: 2 });
			return response({ ok: false, error: 'bad_request' }, 400);
		});
		return { fetch, calls };
	}

	const type = (input, value) => {
		input.value = value;
		input.dispatchEvent(new Event('input', { bubbles: true }));
	};
	const contactInput = (key) => root().querySelector(`.journey-contact input[name="${key}"]`);
	const submitContact = () => root().querySelector('.journey-contact').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
	async function completePolicy(name) {
		await vi.waitFor(() => expect(stepRoot()?.querySelector('input[name="full_name"]')).toBeTruthy());
		type(stepRoot().querySelector('input[name="full_name"]'), name);
		await vi.waitFor(() => expect(stepRoot().querySelector('button[type="submit"]').disabled).toBe(false));
		stepRoot().querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
	}

	it('asks for contact details with labels, browser hints and plain messages', async () => {
		const { fetch, calls } = multiServer();
		await mount({ fetch, autoStart: true, resume: false }).ready;
		await vi.waitFor(() => expect(root().querySelector('.journey-contact')).not.toBeNull());
		expect(root().querySelector('h1').textContent).toBe('Your details');
		expect(root().textContent).toContain('So we know who to send copies to.');
		expect([...root().querySelectorAll('.journey-contact label')].map((l) => l.firstChild.textContent)).toEqual(['Name', 'Email', 'Phone', 'Company', 'Website']);
		expect([...root().querySelectorAll('.journey-contact input')].map((i) => [i.type, i.autocomplete])).toEqual([['text', 'name'], ['email', 'email'], ['tel', 'tel'], ['text', 'organization'], ['text', 'url']]);
		expect(root().querySelectorAll('.journey-contact .required')).toHaveLength(2);
		expect(contactInput('name').getAttribute('aria-required')).toBe('true');
		expect(contactInput('phone').required).toBe(false);
		const [phoneHint] = contactInput('phone').getAttribute('aria-describedby').split(' ');
		expect(root().getElementById(phoneHint).textContent).toBe('Include the country code, like +1 or +46.');
		expect(root().querySelectorAll('.journey-contact .hint')).toHaveLength(1);

		// Missing and malformed details are named before anything is sent.
		submitContact();
		expect(root().querySelector('.journey-contact').textContent).toContain('Name is required.');
		expect(root().querySelector('.journey-contact').textContent).toContain('Email is required.');
		expect(contactInput('name').getAttribute('aria-invalid')).toBe('true');
		expect(root().activeElement ?? document.activeElement).toBeTruthy();
		type(contactInput('name'), 'Ada Lovelace');
		type(contactInput('email'), 'ada@');
		type(contactInput('phone'), '12');
		type(contactInput('website'), 'not a site');
		submitContact();
		expect(root().textContent).toContain('Enter a valid email address.');
		expect(root().textContent).toContain('Enter a valid phone number.');
		expect(root().textContent).toContain('Enter a website address, like example.com.');
		expect(contactInput('name').value).toBe('Ada Lovelace');
		expect(calls.some((c) => c.body?.action === 'contact')).toBe(false);

		// A detail the server refuses (bad_contact) is marked in the respondent's language.
		type(contactInput('email'), 'ada@example.com');
		type(contactInput('phone'), '');
		type(contactInput('website'), 'https://www.example.com/about');
		type(contactInput('company'), 'Analytical Engines');
		submitContact();
		await vi.waitFor(() => expect(contactInput('company').getAttribute('aria-invalid')).toBe('true'));
		expect(root().textContent).toContain('Please check this value.');
		// The server's reason code picks the message, not its English text.
		expect(root().querySelector('#' + contactInput('name').getAttribute('aria-describedby')).textContent).toBe('This is too long.');
		expect(root().textContent).not.toContain('Too long.');
		type(contactInput('company'), '');
		submitContact();
		await vi.waitFor(() => expect(stepRoot()).toBeTruthy());
		const sent = calls.filter((c) => c.body?.action === 'contact').at(-1).body;
		expect(sent).toEqual({ token: TOKEN, action: 'contact', nodeId: 'who', values: { name: 'Ada Lovelace', email: 'ada@example.com', website: 'https://www.example.com/about' } });
	});

	it('reads as one submission: saved between Policies, then every Record and one email at the end', async () => {
		const onEmail = vi.fn();
		const { fetch, calls } = multiServer();
		await mount({ fetch, autoStart: true, resume: false, onEmail }).ready;
		await vi.waitFor(() => expect(root().querySelector('.journey-contact')).not.toBeNull());
		type(contactInput('name'), 'Ada Lovelace');
		type(contactInput('email'), 'ada@example.com');
		submitContact();

		// The first Policy leads on: its button says Continue, and it ends on the short saved screen.
		await vi.waitFor(() => expect(stepRoot()?.querySelector('button[type="submit"]')?.textContent).toBe('Continue'));
		expect(root().querySelector('.journey-progress-email')).toBeNull();
		await completePolicy('Ada Lovelace');
		await vi.waitFor(() => expect(stepRoot().querySelector('.handoff-view')).not.toBeNull());
		const saved = stepRoot().querySelector('.handoff-view');
		expect(saved.querySelector('h1').textContent).toBe('Saved');
		expect(saved.textContent).toContain('Record rec_intake_1');
		expect(saved.querySelector('.recorded-outcome').textContent).toContain('High');
		expect(saved.querySelector('.handoff-next h2').textContent).toBe('Next: Identity check');
		expect(saved.querySelector('.handoff-because').textContent).toBe('Because Risk level is High');
		expect(stepRoot().querySelector('.receipt-form')).toBeNull();
		expect(stepRoot().textContent).not.toContain('Submission complete');
		// With a Record made, the journey offers the email of what is done so far.
		expect(root().querySelector('.journey-progress-toggle').textContent).toBe('Email me what I’ve done so far');

		saved.querySelector('.handoff-continue').click();
		await vi.waitFor(() => expect(stepRoot()?.querySelector('h1')?.textContent).toBe('Identity check'));
		expect(stepRoot().querySelector('button[type="submit"]').textContent).toBe('Submit');

		// The last Policy finishes the run: straight to the finish screen.
		await completePolicy('Ada Lovelace');
		await vi.waitFor(() => expect(root().querySelector('h1')?.textContent).toBe('All set'));
		const records = [...root().querySelectorAll('.journey-record')];
		expect(records.map((r) => r.querySelector('strong').textContent)).toEqual(['Client intake', 'Identity check']);
		expect(records[0].textContent).toContain('Record rec_intake_1');
		// The server sent no result for the first item; the one this browser saw fills in.
		expect(records[0].querySelector('.journey-record-outcomes').textContent).toBe('Risk levelHigh');
		expect(records[1].querySelector('.journey-record-outcomes').textContent).toBe('Identity verifiedYes');

		const panel = root().querySelector('.journey-email-finish');
		expect(panel.querySelector('h2').textContent).toBe('Email me a copy');
		expect(panel.textContent).toContain('One email with all 2 Records attached as PDFs.');
		expect(panel.querySelector('input').value).toBe('ada@example.com');
		expect(panel.querySelector('input').autocomplete).toBe('email');
		panel.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(panel.querySelector('.receipt-status').textContent).toBe('A copy is on its way to ada@example.com.'));
		expect(calls.find((c) => c.body?.action === 'email').body).toEqual({ token: TOKEN, action: 'email', email: 'ada@example.com', language: 'en' });
		expect(onEmail).toHaveBeenCalledWith({ email: 'ada@example.com', sent: 2, finished: true });
	});

	it('offers the email only where the journey allows it', async () => {
		const { fetch } = multiServer({ respondentEmail: { finish: false, progress: false } });
		await mount({ fetch, autoStart: true, resume: false }).ready;
		await vi.waitFor(() => expect(root().querySelector('.journey-contact')).not.toBeNull());
		type(contactInput('name'), 'Ada');
		type(contactInput('email'), 'ada@example.com');
		submitContact();
		await completePolicy('Ada');
		await vi.waitFor(() => expect(stepRoot().querySelector('.handoff-view')).not.toBeNull());
		expect(root().querySelector('.journey-progress-email')).toBeNull();
		stepRoot().querySelector('.handoff-continue').click();
		await completePolicy('Ada');
		await vi.waitFor(() => expect(root().querySelector('h1')?.textContent).toBe('All set'));
		expect(root().querySelector('.journey-email')).toBeNull();
	});

	it('emails what is done so far from a step before the finish, and says when there is nothing yet', async () => {
		localStorage.setItem('proseid:journey:journey_1', JSON.stringify({ runId: RUN, token: TOKEN }));
		let reply = () => response({ ok: false, error: 'nothing_to_send' }, 409);
		const { fetch, calls } = server({
			read: () => response({ ...state(question, { items: [{ nodeId: 'intake', recordId: 'rec_intake_1', title: 'Client intake' }] }), contact: { email: 'ada@example.com' }, respondentEmail: { finish: true, progress: true } }),
			email: () => reply()
		});
		await mount({ fetch, autoStart: true }).ready;
		await vi.waitFor(() => expect(root().querySelector('.journey-progress-toggle')).not.toBeNull());
		const toggle = root().querySelector('.journey-progress-toggle');
		const panel = root().querySelector('.journey-email-progress');
		expect(panel.hidden).toBe(true);
		expect(toggle.getAttribute('aria-expanded')).toBe('false');
		toggle.click();
		expect(panel.hidden).toBe(false);
		expect(toggle.getAttribute('aria-expanded')).toBe('true');
		expect(panel.textContent).toContain('One email with the Record you have so far, attached as a PDF.');
		expect(panel.querySelector('input').value).toBe('ada@example.com');
		panel.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(panel.querySelector('.receipt-status').textContent).toBe('There’s nothing to send yet. Finish a Policy first.'));
		reply = () => response({ ok: false, error: 'rate_limited' }, 429);
		panel.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(panel.querySelector('.receipt-status').textContent).toBe('Too many email attempts. Wait a few minutes and try again.'));
		reply = () => response({ ok: false, error: 'email_limit_reached' }, 409);
		panel.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(panel.querySelector('.receipt-status').textContent).toBe('No more copies can be sent for this journey.'));
		reply = () => response({ ok: true, sent: 1 });
		panel.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(panel.querySelector('.receipt-status').dataset.state).toBe('sent'));
		expect(calls.filter((c) => c.body?.action === 'email')).toHaveLength(4);
		// The routing question still works with the offer open.
		expect(root().querySelectorAll('.journey-choice')).toHaveLength(2);
	});

	it('asks for contact details in Swedish', async () => {
		const { fetch } = multiServer();
		await mount({ fetch, autoStart: true, resume: false, locale: 'sv' }).ready;
		await vi.waitFor(() => expect(root().querySelector('.journey-contact')).not.toBeNull());
		expect(root().querySelector('h1').textContent).toBe('Dina uppgifter');
		expect([...root().querySelectorAll('.journey-contact label')].map((l) => l.firstChild.textContent)).toEqual(['Namn', 'E-post', 'Telefon', 'Företag', 'Webbplats']);
		expect(root().querySelector('.journey-contact button[type="submit"]').textContent).toBe('Fortsätt');
		submitContact();
		expect(root().textContent).toContain('Namn är obligatoriskt.');
	});
});
