import { ProseIDError } from '../errors.js';

export const API_VERSION = '2026-12-12';
const PROSEID_BRAND = { name: 'ProseID', logo: 'https://proseid.com/icon-192.png', url: 'https://proseid.com' };
const RECEIPT_CAPABILITY_RE = /^[A-Za-z0-9_-]{40,128}$/;

/** A one-time secret that lets this browser ask for the Record's receipt email, and nothing else. */
function receiptCapability() {
	const bytes = new Uint8Array(32);
	globalThis.crypto.getRandomValues(bytes);
	let binary = '';
	for (const byte of bytes) binary += String.fromCharCode(byte);
	return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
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
			language: policy.schema?.metadata?.language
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
			receiptEmail: true,
			signing: { requested: mode !== 'none', available: mode === 'basic', mode }
		}
	};
}

/**
 * The step transport for one Policy step of an embedded run: validation, completion and the
 * receipt email all go to the run, with its token. `onState` gets the run's next state once the
 * step is complete.
 */
export function createRunStepTransport({ api, run, step, summary, onState = () => {} }) {
	const binding = step.policy?.completion_binding;
	let capability = '';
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
			if (!capability) capability = receiptCapability();
			const payload = await act({
				action: 'complete', responses, signature, completionBinding: binding, effectiveAt, receiptCapability: capability, language
			}, signal);
			if (RECEIPT_CAPABILITY_RE.test(payload.receiptCapability)) capability = payload.receiptCapability;
			if (payload.state) onState(payload.state);
			return {
				ok: true,
				status: 'completed',
				recordId: payload.recordId,
				effectiveAt,
				logicVersion: step.policy?.temporal_context?.logic_version ?? null,
				temporalRange: step.policy?.temporal_context?.valid_range ?? null,
				duplicate: payload.duplicate === true,
				delivered: payload.delivered ?? { email: false },
				result: payload.result ?? { status: 'READY', outcomes: [], notices: [] }
			};
		},
		async emailReceipt(_nodeId, recordId, email, signal) {
			if (!capability) throw new ProseIDError('receipt_not_available', 'This receipt is no longer available.');
			const payload = await act({ action: 'email_receipt', recordId, email, capability }, signal);
			capability = '';
			return payload;
		}
	};
}
