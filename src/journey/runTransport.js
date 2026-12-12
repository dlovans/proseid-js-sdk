export const API_VERSION = '2026-12-12';
const PROSEID_BRAND = { name: 'ProseID', logo: 'https://proseid.com/icon-192.png', url: 'https://proseid.com' };

/**
 * A one-time secret the run's `complete` action requires. The server keeps only its hash with the
 * Record; the journey never asks for the per-Record email it would allow (one email covers the run).
 */
function receiptCapability() {
	const bytes = new Uint8Array(32);
	globalThis.crypto.getRandomValues(bytes);
	let binary = '';
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

/** The outcome that chose the path after a Policy step, when one did: `{ label, value }`. */
function because(value) {
	if (!value || typeof value !== 'object') return null;
	const label = String(value.label ?? '').trim();
	const shown = String(value.value ?? '').trim();
	return label && shown ? { label, value: shown } : null;
}

/**
 * The step manifest for the run's current Policy step, as the run sent it (`step.policy` is the
 * respondent view of the frozen release) and the journey summary describes its look.
 */
export function stepManifest(step, summary, run = {}) {
	const policy = step.policy ?? {};
	const mode = policy.signing_mode === 'basic' ? 'basic' : 'none';
	const presentation = summary.presentation ?? {};
	return {
		ok: true,
		apiVersion: API_VERSION,
		journey: { id: summary.id, version: run.journeyVersion ?? null, title: summary.title ?? '' },
		step: {
			nodeId: step.nodeId,
			experience: policy.experience,
			title: step.title || policy.title || '',
			description: '',
			schemaId: policy.schema_id,
			schemaVersion: policy.version,
			effectiveAt: policy.effective_at,
			temporalContext: policy.temporal_context ?? null,
			completionBinding: policy.completion_binding,
			language: policy.schema?.metadata?.language,
			// True when a path from this step leads to another step the respondent sees.
			continues: policy.continues === true
		},
		publisher: summary.publisher,
		author: policy.author ?? null,
		branding: { proseid: summary.branding?.proseid ?? PROSEID_BRAND },
		presentation: {
			theme: presentation.theme,
			appearance: presentation.appearance,
			colors: presentation.colors,
			attribution: presentation.attribution ?? 'full'
		},
		schema: policy.schema,
		capabilities: {
			validation: 'remote',
			auditRecord: true,
			// A journey sends one email for the whole run (from its finish screen), never one per Record.
			receiptEmail: false,
			signing: { requested: mode !== 'none', available: mode === 'basic', mode }
		}
	};
}

/**
 * The step transport for one Policy step of an embedded run: validation and completion go to the
 * run, with its token. `onState` gets the run's next state once the step is complete, and the
 * completion carries `handoff`, so the step ends on the short saved screen (`next` null when the
 * run finished on this step). `titleOf` names a step for "Next: {title}".
 */
export function createRunStepTransport({ api, run, step, summary, onState = () => {}, titleOf = (next) => next?.title ?? '' }) {
	const binding = step.policy?.completion_binding;
	// One per step, so a retried completion is recognized as the same one.
	const capability = receiptCapability();
	const act = (body, signal) => api.act(run.runId, run.token, { nodeId: step.nodeId, ...body }, signal);
	return {
		manifest: async () => stepManifest(step, summary, run),
		setAttribution: (value) => api.setAttribution?.(value),
		async validate(_nodeId, responses, effectiveAt, _language, signal) {
			const payload = await act({ action: 'validate', responses, effectiveAt, completionBinding: binding }, signal);
			return {
				ok: true,
				valid: payload.valid === true,
				status: payload.status ?? 'INVALID',
				definitions: payload.definitions ?? {},
				issues: payload.issues ?? payload.errors ?? []
			};
		},
		async complete(_nodeId, _recordId, responses, effectiveAt, signature = null, language = 'en', signal) {
			const payload = await act({ action: 'complete', responses, signature, completionBinding: binding, effectiveAt, receiptCapability: capability, language }, signal);
			const nextState = payload.state ?? null;
			if (nextState) onState(nextState);
			const nextStep = nextState?.status === 'active' ? nextState.step : null;
			const goesOn = Boolean(nextStep && nextStep.type !== 'finish');
			return {
				ok: true,
				status: 'completed',
				recordId: payload.recordId,
				effectiveAt,
				logicVersion: step.policy?.temporal_context?.logic_version ?? null,
				temporalRange: step.policy?.temporal_context?.valid_range ?? null,
				duplicate: payload.duplicate === true,
				delivered: payload.delivered ?? { email: false },
				result: payload.result ?? { status: 'READY', outcomes: [], notices: [] },
				handoff: { next: goesOn ? { title: titleOf(nextStep) } : null, because: because(payload.because) }
			};
		}
	};
}
