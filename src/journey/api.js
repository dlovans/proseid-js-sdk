import { ProseIDError } from '../errors.js';
import { KeyedClient } from '../api.js';

const JOURNEY_ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
const RUN_ID_RE = /^[A-Za-z0-9_-]{16,64}$/;

export function parseJourneyId(value) {
	const id = String(value ?? '').trim();
	if (!JOURNEY_ID_RE.test(id)) throw new ProseIDError('invalid_journey', 'A valid journey ID is required.');
	return id;
}

/**
 * A live journey on another website: its summary, and runs started and continued through
 * `/api/embed/v1/journeys/{id}` and `/api/embed/v1/journey-runs/{runId}`. The run token travels in a
 * header or the body, never in an address.
 */
export class JourneyApi {
	constructor({ journey, ...options }) {
		this.journeyId = parseJourneyId(journey);
		this.client = new KeyedClient(options);
	}

	setAttribution(value) {
		this.client.setAttribution(value);
	}

	/** Title, description, publisher, look and resolved ProseID attribution of the live journey. */
	async summary(signal) {
		const payload = await this.client.request(`/api/embed/v1/journeys/${encodeURIComponent(this.journeyId)}`, { signal });
		return payload.journey;
	}

	/** Start a run: `{ token, runId, status, step, answers, items }`. */
	start() {
		return this.client.request(`/api/embed/v1/journeys/${encodeURIComponent(this.journeyId)}`, { body: {} });
	}

	read(runId, token, signal) {
		return this.client.request(this.runPath(runId), { headers: { 'x-journey-token': token }, signal });
	}

	/** A move on the run: answer, continue, validate, complete or email_receipt. */
	act(runId, token, body, signal) {
		return this.client.request(this.runPath(runId), { body: { token, ...body }, signal });
	}

	runPath(runId) {
		if (!RUN_ID_RE.test(String(runId))) throw new ProseIDError('run_not_found', 'This journey could not be continued.');
		return `/api/embed/v1/journey-runs/${encodeURIComponent(runId)}`;
	}
}
