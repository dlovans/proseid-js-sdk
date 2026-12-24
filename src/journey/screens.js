import { errorMessage } from '../errors.js';
import { text } from '../form/dom.js';
import { icon } from '../icons.js';
import { humanizeChoice, humanizeText } from '../form/labels.js';

/** A primary or secondary button that shows it is busy once pressed, until the screen changes. */
function action(label, onClick, { primary = true } = {}) {
	const button = text('button', primary ? 'submit' : 'secondary-action', label);
	button.type = 'button';
	button.addEventListener('click', () => {
		if (button.disabled) return;
		for (const other of button.closest('.journey')?.querySelectorAll('button') ?? []) other.disabled = true;
		button.setAttribute('aria-busy', 'true');
		onClick();
	});
	return button;
}

/** A journey card: the publisher and ProseID attribution on top, the screen's content below. */
export function card(...content) {
	const shell = text('section', 'shell journey-card');
	const head = text('header', 'head');
	const brands = text('div', 'brands');
	brands.append(this.brand(this.manifest.publisher));
	const tools = text('div', 'respondent-tools');
	tools.append(this.renderLanguageSelector());
	const attribution = this.proseidBrand();
	if (attribution) tools.append(attribution);
	brands.append(tools);
	head.append(brands);
	const body = text('div', 'body');
	body.append(...content.filter(Boolean));
	if (this.actionError) {
		const error = text('p', 'journey-error', this.actionError);
		error.setAttribute('role', 'alert');
		body.append(error);
	}
	shell.append(head, body);
	return shell;
}

export function loadingScreen() {
	const shell = text('div', 'shell');
	shell.setAttribute('aria-busy', 'true');
	const loading = text('p', 'sr-only', this.copy.journeyLoading);
	loading.setAttribute('role', 'status');
	const skeleton = text('div', 'skeleton');
	for (let i = 0; i < 4; i++) skeleton.append(text('div', 'skeleton-line'));
	shell.append(loading, skeleton);
	return shell;
}

export function renderBar() {
	const bar = text('div', 'journey-bar');
	const state = this.state;
	const items = state?.items?.length ?? 0;
	bar.append(text('b', '', this.summary?.title ?? ''));
	if (state?.status !== 'completed' && state?.step?.type === 'policy') bar.append(text('span', '', this.copy.journeyStep(items + 1)));
	if (items) bar.append(text('span', 'journey-count', this.copy.journeyCompletedCount(items)));
	return bar;
}

export function introScreen() {
	const s = this.summary;
	const facts = text('ul', 'journey-facts');
	facts.append(text('li', '', this.copy.journeyPolicies(s.policies || 1)));
	if (s.questions) facts.append(text('li', '', this.copy.journeyRouting));
	facts.append(text('li', '', this.copy.journeyCarry));
	const actions = text('div', 'journey-actions');
	if (this.savedRun) {
		actions.append(action(this.copy.journeyResume, () => { this.takeFocus = true; this.resume(); }));
		if (s.status === 'live') actions.append(action(this.copy.journeyStartOver, () => { this.takeFocus = true; this.start(); }, { primary: false }));
	} else {
		actions.append(action(this.copy.journeyStart, () => { this.takeFocus = true; this.start(); }));
	}
	return this.card(
		text('span', 'eyebrow', this.copy.journeyKind),
		text('h1', '', s.title),
		s.description ? text('p', 'description', s.description) : null,
		facts,
		actions
	);
}

export function questionScreen(step) {
	const heading = text('h1', '', step.label);
	heading.id = `proseid-question-${step.nodeId}`;
	const choices = text('div', 'journey-choices');
	choices.setAttribute('role', 'group');
	choices.setAttribute('aria-labelledby', heading.id);
	for (const option of step.options ?? []) {
		const button = text('button', 'journey-choice', option.label);
		button.type = 'button';
		button.addEventListener('click', () => {
			for (const other of choices.querySelectorAll('button')) other.disabled = true;
			button.setAttribute('aria-busy', 'true');
			this.takeFocus = true;
			this.act({ action: 'answer', nodeId: step.nodeId, value: option.value });
		});
		choices.append(button);
	}
	return this.card(heading, choices, this.progressOffer());
}

export function messageScreen(step) {
	const actions = text('div', 'journey-actions');
	if (step.type === 'link') {
		const link = text('a', 'submit', step.label);
		link.href = step.url;
		link.rel = 'noopener noreferrer';
		actions.append(link);
	} else if (step.next) {
		actions.append(action(this.copy.continue, () => { this.takeFocus = true; this.act({ action: 'continue', nodeId: step.nodeId }); }));
	}
	return this.card(
		step.title ? text('h1', '', step.title) : null,
		step.body ? text('p', 'journey-body', step.body) : null,
		actions.childElementCount ? actions : null,
		this.progressOffer()
	);
}

/**
 * The end: every completed Policy with its Record id and result, and, when the journey offers it,
 * one email with all of the run's Records.
 */
export function finishScreen(step) {
	const state = this.state ?? {};
	const items = state.items ?? [];
	let records = null;
	if (items.length) {
		records = text('section', 'journey-records');
		const list = text('ol', 'journey-record-list');
		for (const item of items) list.append(recordItem.call(this, item));
		records.append(text('h2', '', this.copy.journeyRecords), list);
	}
	const email = items.length && this.run && state.respondentEmail?.finish === true
		? this.emailPanel({ title: this.copy.journeyEmailTitle, help: this.copy.journeyEmailHelp(items.length), kind: 'finish' })
		: null;
	return this.card(
		seal(),
		text('h1', '', step?.title || this.copy.journeyDoneTitle),
		text('p', 'journey-body', step?.body || this.copy.journeyDoneBody),
		records,
		email
	);
}

/** One completed Policy: its title, Record id and recorded outcomes. */
function recordItem(item) {
	const row = text('li', 'journey-record');
	const head = text('div', 'journey-record-head');
	head.append(text('strong', '', item.title || this.copy.journeyRecordUntitled), text('span', 'journey-record-id', this.copy.auditRecord(item.recordId)));
	row.append(head);
	// The run sends each item's result; a run read before that existed falls back to what this browser saw.
	const result = item.result ?? this.results.get(item.nodeId) ?? null;
	const outcomes = (Array.isArray(result?.outcomes) ? result.outcomes : []).filter((outcome) => outcome && String(outcome.fieldId || '').trim());
	if (outcomes.length) {
		const list = text('dl', 'journey-record-outcomes');
		for (const outcome of outcomes) {
			const pair = text('div', 'journey-record-outcome');
			pair.append(text('dt', '', humanizeText(outcome.label || outcome.fieldId)), text('dd', '', outcomeValue.call(this, outcome)));
			list.append(pair);
		}
		row.append(list);
	}
	return row;
}

function outcomeValue({ value, type }) {
	if (value === undefined || value === null || value === '') return this.copy.notAnswered;
	if (type === 'boolean' || typeof value === 'boolean') return value === true ? this.copy.yes : this.copy.no;
	if (typeof value === 'object') return JSON.stringify(value);
	return humanizeChoice(value);
}

const STATES = {
	notFound: ['journeyNotFoundTitle', 'journeyNotFoundBody', null],
	paused: ['journeyPausedTitle', 'journeyPausedBody', ['journeyTryAgain', 'reload']],
	limit: ['journeyLimitTitle', 'journeyLimitBody', ['journeyTryAgain', 'reload']],
	expired: ['journeyExpiredTitle', 'journeyExpiredBody', ['journeyStartOver', 'start']],
	moved: ['journeyMovedTitle', 'journeyMovedBody', ['journeyReload', 'resume']],
	unavailable: ['journeyUnavailableTitle', 'journeyUnavailableBody', ['journeyTryAgain', 'reload']]
};

/** A screen for a journey that can't go on as it is: paused, expired, moved on, or unreachable. */
export function stateScreen(kind, error = null) {
	const [title, body, next] = STATES[kind] ?? ['formUnavailable', null, null];
	const content = text('div', 'journey-state');
	const mark = text('div', 'seal', '!');
	mark.setAttribute('aria-hidden', 'true');
	content.append(
		mark,
		text('h1', '', this.copy[title]),
		text('p', 'journey-body', body ? this.copy[body] : errorMessage(error?.code, error?.message, this.copy))
	);
	if (next) {
		const actions = text('div', 'journey-actions');
		actions.append(action(this.copy[next[0]], () => { this.takeFocus = true; this[next[1]](); }));
		content.append(actions);
	}
	if (this.summary) return this.card(content);
	const shell = text('section', 'shell journey-card');
	const wrap = text('div', 'body');
	wrap.append(content);
	shell.append(wrap);
	return shell;
}

/** The finish screen's mark: ProseID's square seal with a line check. */
function seal() {
	const node = text('div', 'seal');
	node.append(icon('check'));
	return node;
}
