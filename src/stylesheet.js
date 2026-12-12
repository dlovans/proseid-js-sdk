import { styles } from './styles.js';
import { journeyStyles } from './styles/journey.js';

/** Constructed sheets per document: every step and journey on a page shares the same parsed CSS. */
const sheetsByDocument = new WeakMap();

function sharedSheet(doc, key, css) {
	let sheets = sheetsByDocument.get(doc);
	if (!sheets) sheetsByDocument.set(doc, (sheets = new Map()));
	let sheet = sheets.get(key);
	if (!sheet) {
		// A sheet can only be adopted in the document whose window made it.
		sheet = new doc.defaultView.CSSStyleSheet();
		sheet.replaceSync(css);
		sheets.set(key, sheet);
	}
	return sheet;
}

/**
 * Give a shadow root the renderer's styles (and the journey screens' with `journey`). Where
 * constructed stylesheets are missing, fall back to a `<style>` element that carries the CSP nonce.
 * @param {ShadowRoot} shadow @param {{ journey?: boolean, nonce?: string }} [options]
 */
export function adoptStyles(shadow, { journey = false, nonce } = {}) {
	const doc = shadow.ownerDocument;
	const View = doc?.defaultView;
	if ('adoptedStyleSheets' in shadow && View?.CSSStyleSheet?.prototype?.replaceSync) {
		const sheets = [sharedSheet(doc, 'step', styles)];
		if (journey) sheets.push(sharedSheet(doc, 'journey', journeyStyles));
		shadow.adoptedStyleSheets = sheets;
		return;
	}
	const style = doc.createElement('style');
	if (nonce) style.setAttribute('nonce', nonce);
	style.textContent = journey ? styles + journeyStyles : styles;
	shadow.append(style);
}
