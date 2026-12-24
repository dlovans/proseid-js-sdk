/** Keyboard focus and motion helpers shared by the step's screens, date picker and signature dialog. */

const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), summary';

export const scrollBehavior = () => (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

/**
 * Put focus on a screen's heading, so a keyboard or screen reader user starts at the top of what
 * just appeared instead of at the top of the page. Headings take no part in the tab order.
 */
export function focusHeading(heading) {
	if (!heading) return;
	heading.tabIndex = -1;
	heading.focus({ preventScroll: true });
}

/**
 * Give focus back to a control that lost it by being disabled while a request ran. Does nothing if
 * the respondent has moved on to something else.
 */
export function returnFocus(root, control) {
	const active = document.activeElement;
	if (root.activeElement || (active && active !== document.body && active !== root.host)) return;
	control?.focus?.({ preventScroll: true });
}

/** Keep Tab inside an open dialog: from its last control to its first, and back with Shift. */
export function wrapTab(event, dialog) {
	if (event.key !== 'Tab') return;
	const controls = [...dialog.querySelectorAll(FOCUSABLE)].filter((control) => control.tabIndex >= 0);
	if (!controls.length) return;
	const active = dialog.getRootNode().activeElement;
	const first = controls[0];
	const last = controls.at(-1);
	if (event.shiftKey ? active === first || !controls.includes(active) : active === last || !controls.includes(active)) {
		event.preventDefault();
		(event.shiftKey ? last : first).focus();
	}
}
