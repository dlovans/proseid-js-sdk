import { text } from '../dom.js';
import { icon } from '../../icons.js';

/**
 * The "i" next to a question and its explanation. It opens on hover and on keyboard focus, stays
 * open while the pointer is on the explanation itself, and Escape closes it.
 */
export function renderInfoTip(id, content, labelText) {
	const info = text('span', 'info-tip');
	const trigger = text('button', 'info-trigger');
	trigger.append(icon('info'));
	trigger.type = 'button';
	trigger.setAttribute('aria-label', this.copy.moreInformation(labelText));
	trigger.setAttribute('aria-describedby', id);
	const popover = text('span', 'info-popover', content);
	popover.id = id;
	popover.setAttribute('role', 'tooltip');
	info.append(trigger, popover);

	let hovered = false;
	let focused = false;
	let dismissed = false;
	const escape = (event) => {
		if (event.key !== 'Escape' || dismissed) return;
		dismissed = true;
		update();
	};
	const update = () => {
		const wanted = hovered || focused;
		if (!wanted) dismissed = false;
		info.classList.toggle('open', wanted && !dismissed);
		document.removeEventListener('keydown', escape);
		if (wanted && !dismissed) document.addEventListener('keydown', escape);
	};
	let leaving = null;
	info.addEventListener('mouseenter', () => {
		clearTimeout(leaving);
		hovered = true;
		dismissed = false;
		update();
	});
	// A moment to cross from the button to the explanation, whichever way the pointer goes.
	info.addEventListener('mouseleave', () => {
		clearTimeout(leaving);
		leaving = setTimeout(() => { hovered = false; update(); }, 220);
	});
	info.addEventListener('focusin', () => { focused = true; dismissed = false; update(); });
	info.addEventListener('focusout', () => { focused = false; update(); });
	this.cleanupFns.push(() => {
		clearTimeout(leaving);
		document.removeEventListener('keydown', escape);
	});
	return info;
}
