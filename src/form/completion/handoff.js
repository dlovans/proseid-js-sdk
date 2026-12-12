import { text } from '../dom.js';
import { icon } from '../../icons.js';

/**
 * A completed Policy step inside a journey that goes on: a short "Saved" screen instead of the
 * full completion view. It keeps the Record id and the recorded result (a determination's outcome
 * stays visible), names the next step and why the journey goes there, and never offers an email:
 * the journey sends one email for the whole run.
 *
 * `result.handoff` is `{ next: { title } | null, because: { label, value } | null }`. With no
 * `next`, the run finished on this step and the host draws its own finish screen.
 */
export function renderHandoff(result) {
	for (const cleanup of this.cleanupFns.splice(0)) cleanup();
	const shell = this.shadow.querySelector('.shell');
	const { next = null, because = null } = result.handoff ?? {};
	const view = text('div', 'completion-view handoff-view');
	const summary = text('header', 'completion-summary');
	const summaryCopy = text('div', 'completion-summary-copy');
	const heading = text('h2', '', this.copy.handoffSaved);
	heading.tabIndex = -1;
	summaryCopy.append(heading, text('div', 'receipt', this.copy.auditRecord(result.recordId)));
	const seal = text('div', 'seal');
	seal.append(icon('check'));
	summary.append(seal, summaryCopy);
	view.append(summary);
	const recordedResult = this.renderRecordedResult(result.result);
	if (recordedResult) view.append(recordedResult);
	if (next) view.append(this.renderHandoffNext(result, next, because));
	const ledger = this.renderLedger('complete');
	shell.replaceChildren(...(ledger ? [ledger, view] : [view]));
	if (this.options.autoFocusCompletion !== false) {
		requestAnimationFrame(() => {
			if (this.destroyed) return;
			const reduceMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
			this.target.scrollIntoView?.({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
		});
	}
}

/** Where the journey goes next, why, and the button that goes there. */
export function renderHandoffNext(result, next, because) {
	const section = text('section', 'handoff-next');
	const copy = text('div', 'handoff-next-copy');
	copy.append(text('h3', '', this.copy.handoffNext(String(next.title || '').trim())));
	if (because?.label && because?.value != null && String(because.value).trim()) {
		copy.append(text('p', 'handoff-because', this.copy.handoffBecause(String(because.label), String(because.value))));
	}
	const button = text('button', 'submit handoff-continue', this.copy.continue);
	button.type = 'button';
	button.addEventListener('click', () => {
		if (button.disabled || this.destroyed) return;
		button.disabled = true;
		button.setAttribute('aria-busy', 'true');
		this.emit('continue', { nodeId: this.manifest.step.nodeId, recordId: result.recordId });
	});
	section.append(copy, button);
	return section;
}
