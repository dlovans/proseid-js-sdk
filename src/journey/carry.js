/**
 * Answers given earlier in a journey are filled in and their questions hidden, so people are not
 * asked twice. If the server finds a problem with a filled-in answer, that question is shown again.
 * The answers still go to the server and are validated like any other.
 *
 * Keep in step with proseid-app `carryForward` (src/lib/journeys/journeyModel.js) and
 * `hideCarriedQuestions` (src/lib/runtime/stepTransport.js).
 */
const CARRY_TYPES = new Set(['string', 'number', 'currency', 'boolean', 'select', 'date']);

export function sameValue(a, b) {
	if (typeof a === 'boolean' || typeof b === 'boolean') return a === b;
	if (a === null || a === undefined || b === null || b === undefined) return false;
	return String(a) === String(b);
}

/** The earlier answers this step's questions can take, by field id, with type checks. */
export function carryForward(definitions, answers) {
	const out = {};
	if (!definitions || typeof definitions !== 'object' || !answers || typeof answers !== 'object') return out;
	for (const [field, value] of Object.entries(answers)) {
		const def = definitions[field];
		if (!def || typeof def !== 'object' || def.readonly === true || !CARRY_TYPES.has(def.type)) continue;
		if (value === null || value === undefined || value === '') continue;
		if (def.type === 'boolean' && typeof value !== 'boolean') continue;
		if ((def.type === 'number' || def.type === 'currency') && (typeof value !== 'number' || !Number.isFinite(value))) continue;
		if ((def.type === 'string' || def.type === 'date') && typeof value !== 'string') continue;
		if (def.type === 'select') {
			const options = Array.isArray(def.options) ? def.options.map((o) => (o && typeof o === 'object' ? o.value : o)) : [];
			if (!options.some((o) => sameValue(o, value))) continue;
		}
		out[field] = value;
	}
	return out;
}

/** Wrap a step transport so the carried questions stay hidden until the server flags them. */
export function hideCarriedQuestions(hidden, transport) {
	const released = new Set();
	const hide = (definitions) => {
		if (!definitions || typeof definitions !== 'object') return definitions;
		const out = { ...definitions };
		for (const field of hidden) if (!released.has(field) && out[field]) out[field] = { ...out[field], visible: false };
		return out;
	};
	return {
		...transport,
		async manifest(...args) {
			const manifest = await transport.manifest(...args);
			return { ...manifest, schema: { ...manifest.schema, definitions: hide(manifest.schema?.definitions) } };
		},
		async validate(...args) {
			const result = await transport.validate(...args);
			for (const issue of Array.isArray(result?.issues) ? result.issues : []) {
				if (issue?.severity === 'error' && hidden.has(issue.field_id)) released.add(issue.field_id);
			}
			return { ...result, definitions: hide(result?.definitions) };
		}
	};
}
