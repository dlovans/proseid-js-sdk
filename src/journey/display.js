import { styles } from '../styles.js';
import { journeyStyles } from '../styles/journey.js';
import { storeRun } from './storage.js';
import { introScreen, renderBar, stateScreen } from './screens.js';

/** Failures that end what the respondent is doing, by the screen they lead to. */
const RUN_FAILURES = {
	run_expired: 'expired', step_changed: 'moved', check_limit_reached: 'limit', journey_paused: 'paused',
	journey_not_found: 'notFound', journey_unavailable: 'notFound'
};

/** Drawing the journey's screens and its failures. Called with the journey as `this`. */
export function fail(error, { emitted = false } = {}) {
	if (this.destroyed) return;
	if (!emitted) this.emit('error', { error });
	const code = error?.code;
	if (code === 'run_not_found' || code === 'run_expired') {
		storeRun(this.journeyId, null);
		Object.assign(this, { run: code === 'run_expired' ? this.run : null, savedRun: null, state: null });
	}
	if (RUN_FAILURES[code] || (code === 'run_not_found' && this.summary)) this.closeStep();
	if (RUN_FAILURES[code]) return this.draw(() => [stateScreen.call(this, RUN_FAILURES[code])]);
	if (code === 'run_not_found' && this.summary) return this.draw(() => [introScreen.call(this)]);
	if (!this.summary) {
		const kind = !error?.status || error.status >= 500 || code === 'rate_limited' ? 'unavailable' : 'error';
		return this.draw(() => [stateScreen.call(this, kind, error)]);
	}
	this.actionError = code === 'rate_limited' ? this.copy.journeyRateLimited : this.copy.journeyErrorBody;
	this.redraw();
}

/** Replace the screen. `build` is kept so a language change or an error can draw it again. */
export function draw(build) {
	if (this.destroyed) return;
	this.redraw = () => {
		this.barNode = this.state ? renderBar.call(this) : null;
		this.root.replaceChildren(...(this.barNode ? [this.barNode] : []), ...build());
	};
	this.redraw();
	if (!this.root.isConnected) {
		this.shadow.replaceChildren();
		this.installStyles();
		this.shadow.append(this.root);
	}
}

export function installStyles() {
	const css = styles + journeyStyles;
	if ('adoptedStyleSheets' in this.shadow && typeof CSSStyleSheet !== 'undefined' && CSSStyleSheet.prototype.replaceSync) {
		const sheet = new CSSStyleSheet();
		sheet.replaceSync(css);
		this.shadow.adoptedStyleSheets = [sheet];
	} else {
		const style = document.createElement('style');
		if (this.options.nonce) style.setAttribute('nonce', this.options.nonce);
		style.textContent = css;
		this.shadow.append(style);
	}
}
