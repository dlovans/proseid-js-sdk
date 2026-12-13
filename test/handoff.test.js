import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mountStep } from '../src/index.js';
import { manifest } from './support/fixtures.js';

/** A host's step transport (the hosted journey page's shape): a step inside a journey. */
function journeyTransport({ continues = true, handoff, result = { status: 'READY', outcomes: [], notices: [] } } = {}) {
	return {
		manifest: async () => ({ ...manifest, step: { ...manifest.step, continues }, capabilities: { ...manifest.capabilities, receiptEmail: false } }),
		validate: async () => ({ ok: true, valid: true, status: 'READY', definitions: manifest.schema.definitions, issues: [] }),
		complete: vi.fn(async () => ({ ok: true, status: 'completed', recordId: 'rec_12345678', duplicate: false, delivered: { email: false }, result, handoff }))
	};
}

const steps = [];
async function completeStep(options) {
	const step = mountStep('#form', { validateDelay: 0, autoFocusCompletion: false, ...options });
	steps.push(step);
	await step.ready;
	const root = document.querySelector('#form').shadowRoot;
	const input = root.querySelector('input[name="full_name"]');
	input.value = 'Ada Lovelace';
	input.dispatchEvent(new Event('input', { bubbles: true }));
	await vi.waitFor(() => expect(root.querySelector('button[type="submit"]').disabled).toBe(false));
	root.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
	return root;
}

beforeEach(() => {
	document.body.innerHTML = '<div id="form"></div>';
	localStorage.clear();
});
afterEach(() => {
	for (const step of steps.splice(0)) step.destroy();
});

describe('A Policy step inside a journey', () => {
	it('says Continue instead of Submit when the journey goes on, unless the host names the button', async () => {
		steps.push(mountStep('#form', { transport: journeyTransport() }));
		await steps.at(-1).ready;
		expect(document.querySelector('#form').shadowRoot.querySelector('button[type="submit"]').textContent).toBe('Continue');
		steps.pop().destroy();
		steps.push(mountStep('#form', { transport: journeyTransport({ continues: false }) }));
		await steps.at(-1).ready;
		expect(document.querySelector('#form').shadowRoot.querySelector('button[type="submit"]').textContent).toBe('Submit');
		steps.pop().destroy();
		steps.push(mountStep('#form', { transport: journeyTransport(), submitLabel: 'Send' }));
		await steps.at(-1).ready;
		expect(document.querySelector('#form').shadowRoot.querySelector('button[type="submit"]').textContent).toBe('Send');
	});

	it('ends on a short saved screen: the Record, the result, what comes next and why, and no email form', async () => {
		const onContinue = vi.fn();
		const onComplete = vi.fn();
		const outer = vi.fn();
		document.querySelector('#form').addEventListener('proseid:continue', outer);
		const result = {
			status: 'READY',
			outcomes: [{ fieldId: 'risk_level', label: 'Risk level', type: 'string', value: 'High', message: 'Enhanced checks apply.' }],
			notices: [{ kind: 'advisory', severity: 'notice', message: 'Keep the evidence.' }]
		};
		const root = await completeStep({
			transport: journeyTransport({ result, handoff: { next: { title: 'Identity check' }, because: { label: 'Risk level', value: 'High' } } }),
			onContinue, onComplete
		});
		await vi.waitFor(() => expect(onComplete).toHaveBeenCalled());
		const view = root.querySelector('.handoff-view');
		expect(view.querySelector('h2').textContent).toBe('Saved');
		expect(view.textContent).toContain('Record rec_12345678');
		expect(view.querySelector('.recorded-outcome').textContent).toContain('High');
		expect(view.textContent).toContain('Keep the evidence.');
		expect(view.querySelector('.handoff-next h3').textContent).toBe('Next: Identity check');
		expect(view.querySelector('.handoff-because').textContent).toBe('Because Risk level is High');
		expect(root.textContent).not.toContain('Submission complete');
		expect(root.querySelector('.receipt-form')).toBeNull();
		const next = root.querySelector('.handoff-continue');
		expect(next.textContent).toBe('Continue');
		next.click();
		next.click();
		expect(onContinue).toHaveBeenCalledTimes(1);
		expect(onContinue).toHaveBeenCalledWith({ nodeId: 'step_1', recordId: 'rec_12345678' });
		expect(outer).toHaveBeenCalledTimes(1);
		expect(next.disabled).toBe(true);
	});

	it('leaves out the reason when "any other outcome" chose the path, and Next when the run finished here', async () => {
		let root = await completeStep({ transport: journeyTransport({ handoff: { next: { title: 'Wrap-up' }, because: null } }) });
		await vi.waitFor(() => expect(root.querySelector('.handoff-view')).not.toBeNull());
		expect(root.querySelector('.handoff-because')).toBeNull();
		expect(root.querySelector('.recorded-result')).toBeNull();
		steps.pop().destroy();
		root = await completeStep({ transport: journeyTransport({ continues: false, handoff: { next: null, because: null } }) });
		await vi.waitFor(() => expect(root.querySelector('.handoff-view')).not.toBeNull());
		expect(root.querySelector('.handoff-next')).toBeNull();
		expect(root.querySelector('.receipt-form')).toBeNull();
	});

	it('speaks Swedish on the saved screen', async () => {
		const root = await completeStep({ locale: 'sv', transport: journeyTransport({ handoff: { next: { title: 'Identitetskontroll' }, because: { label: 'Risknivå', value: 'Hög' } } }) });
		await vi.waitFor(() => expect(root.querySelector('.handoff-view')).not.toBeNull());
		expect(root.querySelector('.handoff-view h2').textContent).toBe('Sparat');
		expect(root.textContent).toContain('Registrering rec_12345678');
		expect(root.querySelector('.handoff-next h3').textContent).toBe('Nästa: Identitetskontroll');
		expect(root.querySelector('.handoff-because').textContent).toBe('Eftersom Risknivå är Hög');
		expect(root.querySelector('.handoff-continue').textContent).toBe('Fortsätt');
	});

	it('keeps the full completion view for a step shown on its own', async () => {
		const root = await completeStep({ transport: { ...journeyTransport({ continues: false }), manifest: async () => manifest } });
		await vi.waitFor(() => expect(root.querySelector('.completion-view')).not.toBeNull());
		expect(root.querySelector('.handoff-view')).toBeNull();
		expect(root.textContent).toContain('Submission complete');
		expect(root.querySelector('.receipt-form')).not.toBeNull();
	});
});
