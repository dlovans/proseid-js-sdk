import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mountStep } from '../src/index.js';
import { manifest as baseManifest } from './support/fixtures.js';

const deferred = () => {
	let resolve;
	const promise = new Promise((r) => { resolve = r; });
	return { promise, resolve };
};
const result = (definitions, valid = false) => ({ ok: true, valid, status: valid ? 'READY' : 'INCOMPLETE', definitions, issues: [] });
const fire = (element, type) => element.dispatchEvent(new Event(type, { bubbles: true }));
const choose = (root, name, value) => {
	const radio = root.querySelector(`input[name="${name}"][value="${value}"]`);
	radio.checked = true;
	fire(radio, 'input');
	fire(radio, 'change');
};
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** A step whose checks wait until the test answers them (when `hold`), so races can be staged. */
function setup(experience, definitions, { hold = false, initialValues } = {}) {
	const manifest = { ...baseManifest, step: { ...baseManifest.step, experience }, schema: { definitions } };
	const pending = [];
	const transport = {
		manifest: vi.fn(async () => manifest),
		validate: vi.fn((_nodeId, responses) => {
			if (!hold) return Promise.resolve(result(definitions));
			const gate = deferred();
			pending.push({ responses: { ...responses }, gate });
			return gate.promise.then(() => result(definitions));
		}),
		complete: vi.fn()
	};
	const step = mountStep('#form', { transport, validateDelay: 20, ...(initialValues ? { initialValues } : {}) });
	return { step, transport, pending, root: document.querySelector('#form').shadowRoot };
}
const activity = (root) => root.querySelector('.determination-activity');
const status = (root) => root.querySelector('.status').dataset.state;

beforeEach(() => {
	document.body.innerHTML = '<div id="form"></div>';
	localStorage.clear();
	sessionStorage.clear();
});

describe('a check always ends', () => {
	it('reverting an answer while its check is out ends "checking" with the earlier result', async () => {
		const { step, pending, root } = setup('determination', { a: { type: 'boolean', label: 'A' } }, { hold: true });
		await vi.waitFor(() => expect(pending.length).toBe(1));
		pending[0].gate.resolve();
		await step.ready;
		choose(root, 'a', 'true');
		await vi.waitFor(() => expect(pending.length).toBe(2));
		pending[1].gate.resolve();
		await vi.waitFor(() => expect(activity(root).classList.contains('evaluating')).toBe(false));
		choose(root, 'a', 'false');
		await vi.waitFor(() => expect(pending.length).toBe(3));
		choose(root, 'a', 'true');
		await wait(80);
		expect(activity(root).classList.contains('evaluating')).toBe(false);
		expect(status(root)).not.toBe('checking');
		expect(step.validationScheduled).toBe(false);
	});

	it('an answer that fails a local rule ends "checking" without asking the server', async () => {
		const { step, root, transport } = setup('determination', { n: { type: 'number', label: 'N', min: 10 } });
		await step.ready;
		const calls = transport.validate.mock.calls.length;
		const input = root.querySelector('input[name="n"]');
		input.value = '5';
		fire(input, 'input');
		await wait(80);
		expect(transport.validate.mock.calls.length).toBe(calls);
		expect(activity(root).classList.contains('evaluating')).toBe(false);
		expect(status(root)).toBe('idle');
	});

	it('a failed check ends "checking" and says why', async () => {
		const { step, root, transport } = setup('determination', { a: { type: 'boolean', label: 'A' } });
		await step.ready;
		transport.validate.mockRejectedValueOnce(Object.assign(new Error('slow down'), { code: 'rate_limited' }));
		choose(root, 'a', 'true');
		await vi.waitFor(() => expect(status(root)).toBe('error'));
		expect(activity(root).classList.contains('evaluating')).toBe(false);
		expect(root.querySelector('.status-copy').textContent).toMatch(/Too many requests/);
	});

	it('jumping back in a guided assessment still checks the answer just given', async () => {
		const definitions = { a: { type: 'string', label: 'A' }, b: { type: 'string', label: 'B' } };
		const { step, root, transport } = setup('guided_assessment', definitions);
		await step.ready;
		const a = root.querySelector('input[name="a"]');
		a.value = 'first';
		fire(a, 'input');
		root.querySelector('.guided-navigation .primary-action').click();
		await vi.waitFor(() => expect(step.guidedIndex).toBe(1));
		const b = root.querySelector('input[name="b"]');
		b.value = 'second';
		fire(b, 'input');
		root.querySelector('li[data-field="a"] .guided-path-button')
			.dispatchEvent(new PointerEvent('pointerdown', { button: 0, bubbles: true }));
		await vi.waitFor(() => expect(transport.validate.mock.calls.at(-1)[1]).toMatchObject({ a: 'first', b: 'second' }));
		await vi.waitFor(() => expect(root.querySelector('.validation-navigator').dataset.state).not.toBe('checking'));
		expect(step.validationScheduled).toBe(false);
	});
});
