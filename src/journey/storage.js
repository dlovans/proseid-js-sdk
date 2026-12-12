/**
 * What an embedded journey keeps in the website's browser storage, like ProseID's hosted page:
 * the run's id and token in localStorage (to resume after a reload), this tab's answers in
 * sessionStorage (to carry them into later Policy steps), and the open step's answers so far, per
 * run and step (to bring them back after a reload, a remount or a changed step). Storage can be
 * blocked; the run then still works in this page.
 */
const runKey = (journeyId) => `proseid:journey:${journeyId}`;
const answersKey = (journeyId) => `proseid:journey-answers:${journeyId}`;

export function readStoredRun(journeyId) {
	try {
		const raw = JSON.parse(globalThis.localStorage?.getItem(runKey(journeyId)) || 'null');
		return raw && typeof raw.runId === 'string' && typeof raw.token === 'string' ? { runId: raw.runId, token: raw.token } : null;
	} catch {
		return null;
	}
}

export function storeRun(journeyId, run) {
	try {
		if (run) globalThis.localStorage?.setItem(runKey(journeyId), JSON.stringify({ runId: run.runId, token: run.token }));
		else {
			globalThis.localStorage?.removeItem(runKey(journeyId));
			globalThis.sessionStorage?.removeItem(answersKey(journeyId));
		}
	} catch {
		/* private mode: the run still works in this page */
	}
}

export function tabAnswers(journeyId) {
	try {
		const value = JSON.parse(globalThis.sessionStorage?.getItem(answersKey(journeyId)) || '{}');
		return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
	} catch {
		return {};
	}
}

export function rememberAnswers(journeyId, values) {
	try {
		globalThis.sessionStorage?.setItem(answersKey(journeyId), JSON.stringify({ ...tabAnswers(journeyId), ...values }));
	} catch {
		/* not kept: later Policy steps ask again */
	}
}

export function forgetAnswers(journeyId) {
	try {
		globalThis.sessionStorage?.removeItem(answersKey(journeyId));
	} catch {
		/* nothing to forget */
	}
}

const stepAnswersKey = (runId, nodeId) => `proseid:journey-answers:${runId}:${nodeId}`;

/** The answers given so far on a step that isn't complete yet: `{}` when there are none. */
export function readStepAnswers(runId, nodeId) {
	try {
		const saved = JSON.parse(globalThis.sessionStorage?.getItem(stepAnswersKey(runId, nodeId)) || 'null');
		const values = saved?.values;
		return values && typeof values === 'object' && !Array.isArray(values) ? values : {};
	} catch {
		return {};
	}
}

export function saveStepAnswers(runId, nodeId, values) {
	try {
		globalThis.sessionStorage?.setItem(stepAnswersKey(runId, nodeId), JSON.stringify({ values, savedAt: new Date().toISOString() }));
	} catch {
		/* not kept: a reload asks again */
	}
}

export function forgetStepAnswers(runId, nodeId) {
	try {
		globalThis.sessionStorage?.removeItem(stepAnswersKey(runId, nodeId));
	} catch {
		/* nothing to forget */
	}
}
