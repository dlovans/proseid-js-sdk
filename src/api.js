import { ProseIDError, errorMessage } from './errors.js';
import { VERSION } from './version.js';
import { normalizeAttribution } from './presentation.js';

const PUBLISHABLE_KEY_RE = /^proseid_pk_[a-f0-9]{32,64}$/;

export function normalizedApiBase(value) {
	try {
		const url = new URL(value || 'https://proseid.com');
		const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
		if ((url.protocol !== 'https:' && !(local && url.protocol === 'http:')) || url.username || url.password) {
			throw new Error('unsafe');
		}
		return url.origin;
	} catch {
		throw new ProseIDError('invalid_api_base', 'Use a valid HTTPS ProseID address.');
	}
}

/**
 * Requests to ProseID's browser embed API, authenticated by a publishable key. The key identifies the
 * organization; the website's origin (checked by the server) is what lets a browser use it.
 */
export class KeyedClient {
	constructor({ apiBase = 'https://proseid.com', apiKey, attribution = 'full', parentOrigin = '', fetchImpl = globalThis.fetch }) {
		if (typeof fetchImpl !== 'function') throw new ProseIDError('fetch_unavailable', 'This browser cannot reach ProseID.');
		if (!PUBLISHABLE_KEY_RE.test(String(apiKey || ''))) {
			throw new ProseIDError('invalid_api_key', 'A ProseID publishable key is required.');
		}
		// Native browser fetch requires its Window/Worker global as the receiver in some runtimes.
		// Binding here keeps the default transport safe while still supporting injected test transports.
		this.fetch = fetchImpl.bind(globalThis);
		this.apiKey = apiKey;
		this.base = normalizedApiBase(apiBase);
		this.attribution = normalizeAttribution(attribution);
		this.parentOrigin = parentOrigin;
	}

	setAttribution(value) {
		this.attribution = normalizeAttribution(value);
	}

	/** @param {string} path @param {{ body?: unknown, headers?: Record<string, string>, signal?: AbortSignal }} [init] */
	async request(path, { body, headers = {}, signal } = {}) {
		const response = await this.fetch(`${this.base}${path}`, {
			method: body ? 'POST' : 'GET',
			mode: 'cors',
			credentials: 'omit',
			headers: {
				accept: 'application/json',
				'x-proseid-key': this.apiKey,
				'x-proseid-sdk-version': VERSION,
				'x-proseid-attribution': this.attribution,
				...(this.parentOrigin ? { 'x-proseid-embed-origin': this.parentOrigin } : {}),
				...(body ? { 'content-type': 'application/json' } : {}),
				...headers
			},
			...(body ? { body: JSON.stringify(body) } : {}),
			...(signal ? { signal } : {})
		});
		const payload = await response.json().catch(() => ({}));
		if (!response.ok || payload?.ok === false) {
			const code = payload?.error || `http_${response.status}`;
			throw new ProseIDError(code, errorMessage(code, payload?.message), response.status, payload);
		}
		return payload;
	}
}

/** The built-in test Policy (`/api/embed/v1/test`): real validation, nothing saved or billed. */
export class TestApi {
	constructor(options) {
		this.client = new KeyedClient(options);
		this.path = '/api/embed/v1/test';
	}

	setAttribution(value) {
		this.client.setAttribution(value);
	}

	manifest(signal) {
		return this.client.request(this.path, { signal });
	}

	validate(nodeId, responses, effectiveAt, language, signal) {
		return this.client.request(this.path, { body: { action: 'validate', nodeId, responses, effectiveAt, language }, signal });
	}

	complete(nodeId, recordId, responses, effectiveAt, signature = null, language = 'en', signal) {
		return this.client.request(this.path, { body: { action: 'complete', nodeId, responses, effectiveAt, signature, language }, signal });
	}
}
