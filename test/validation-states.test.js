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

describe('a guided assessment with answers put back', () => {
	const definitions = {
		a: { type: 'string', label: 'A' },
		b: { type: 'string', label: 'B' },
		c: { type: 'string', label: 'C' },
		d: { type: 'string', label: 'D' }
	};

	it('resumes after the last answer instead of at question 1', async () => {
		const { step } = setup('guided_assessment', definitions, { initialValues: { a: 'one', b: 'two' } });
		await step.ready;
		expect(step.guidedIndex).toBe(2);
	});

	it('stays on the last question when every answer is back', async () => {
		const { step } = setup('guided_assessment', definitions, { initialValues: { a: '1', b: '2', c: '3', d: '4' } });
		await step.ready;
		expect(step.guidedIndex).toBe(3);
	});

	it('starts at question 1 with nothing put back', async () => {
		const { step } = setup('guided_assessment', definitions, { initialValues: { a: '' } });
		await step.ready;
		expect(step.guidedIndex).toBe(0);
	});
});

describe('the check on mount', () => {
	const facts = { hours: { type: 'number', label: 'Hours', required: true }, risk: { type: 'boolean', label: 'Risk', required: true } };

	it('is skipped when nothing is carried in: the step arrives evaluated for empty answers', async () => {
		const { step, root, transport } = setup('determination', facts);
		await step.ready;
		expect(transport.validate).not.toHaveBeenCalled();
		expect(activity(root).classList.contains('evaluating')).toBe(false);
		expect(activity(root).textContent).not.toMatch(/Preparing/);
		expect(root.querySelector('.validation-navigator').dataset.state).toBe('needed');
		expect(root.querySelector('button[type="submit"]').disabled).toBe(false);
	});

	it('still runs when answers are carried in', async () => {
		const { step, transport } = setup('determination', facts, { initialValues: { hours: 24 } });
		await step.ready;
		expect(transport.validate).toHaveBeenCalledTimes(1);
		expect(transport.validate.mock.calls[0][1]).toMatchObject({ hours: 24 });
	});

	it('still runs when nothing is visibly missing, so the step can say it is ready', async () => {
		const { step, transport } = setup('form', { note: { type: 'string', label: 'Note' } });
		await step.ready;
		expect(transport.validate).toHaveBeenCalledTimes(1);
	});
});

describe('after Submit with answers missing', () => {
	it('names every missing answer, not only the one it moves to', async () => {
		const definitions = {
			basis: { type: 'select', label: 'Documented exemption', required: true, options: ['none', 'farm'] },
			confirmed: { type: 'boolean', label: 'The facts are confirmed', required: true }
		};
		const { step, root, transport } = setup('form', definitions);
		await step.ready;
		expect(transport.validate).not.toHaveBeenCalled();
		root.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
		await vi.waitFor(() => expect(step.fields.get('basis').error.textContent).toMatch(/Documented exemption is required/));
		expect(step.fields.get('confirmed').error.textContent).toMatch(/The facts are confirmed is required/);
	});
});

