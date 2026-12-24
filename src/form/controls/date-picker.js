import { text } from '../dom.js';
import { wrapTab } from '../focus.js';
import { icon, iconSource } from '../../icons.js';
import { isoParts, iso } from './date-values.js';

export function renderDatePicker(id, definition, labelText) {
	const wrap = text('div', 'date-control');
	const input = document.createElement('input');
	input.id = id;
	input.type = 'text';
	input.inputMode = 'numeric';
	input.autocomplete = 'off';
	input.spellcheck = false;
	input.className = 'control date-input';
	input.placeholder = definition.placeholder || this.copy.datePlaceholder;
	const trigger = text('button', 'date-trigger');
	trigger.type = 'button';
	trigger.setAttribute('aria-label', this.copy.chooseDateFor(labelText));
	trigger.setAttribute('aria-haspopup', 'dialog');
	trigger.setAttribute('aria-expanded', 'false');
	trigger.innerHTML = iconSource('calendar');
	wrap.append(input, trigger);

	const today = new Date();
	const todayIso = iso(today.getFullYear(), today.getMonth() + 1, today.getDate());
	let viewYear = today.getFullYear();
	let viewMonth = today.getMonth() + 1;
	let panel = null;

	const allowed = (value) => {
		if (!isoParts(value)) return false;
		if (definition.min && value < String(definition.min)) return false;
		if (definition.max && value > String(definition.max)) return false;
		return true;
	};
	const monthTitle = () => new Intl.DateTimeFormat(this.locale, { month: 'long', year: 'numeric', timeZone: 'UTC' })
		.format(new Date(Date.UTC(viewYear, viewMonth - 1, 1)));
	const monthName = () => new Intl.DateTimeFormat(this.locale, { month: 'long', timeZone: 'UTC' })
		.format(new Date(Date.UTC(viewYear, viewMonth - 1, 1)));
	const yearOptions = () => {
		const minimumYear = isoParts(String(definition.min || ''))?.year ?? today.getFullYear() - 100;
		const maximumYear = isoParts(String(definition.max || ''))?.year ?? today.getFullYear() + 25;
		const firstYear = Math.min(minimumYear, viewYear);
		const lastYear = Math.max(maximumYear, viewYear);
		return Array.from({ length: lastYear - firstYear + 1 }, (_, index) => firstYear + index);
	};
	const displayDate = (value) => {
		const parsed = isoParts(value);
		if (!parsed) return value;
		return new Intl.DateTimeFormat(this.locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
			.format(new Date(Date.UTC(parsed.year, parsed.month - 1, parsed.day)));
	};

	const close = ({ focus = false } = {}) => {
		panel?.remove();
		panel = null;
		trigger.setAttribute('aria-expanded', 'false');
		if (focus) trigger.focus();
	};
	const choose = (value) => {
		if (!allowed(value)) return;
		input.value = value;
		input.dispatchEvent(new Event('input', { bubbles: true }));
		input.dispatchEvent(new Event('change', { bubbles: true }));
		close({ focus: true });
	};
	const clear = () => {
		input.value = '';
		input.dispatchEvent(new Event('input', { bubbles: true }));
		input.dispatchEvent(new Event('change', { bubbles: true }));
		close({ focus: true });
	};
	const place = () => {
		if (!panel) return;
		const rect = trigger.getBoundingClientRect();
		const width = Math.min(326, window.innerWidth - 24);
		const left = Math.max(12, Math.min(rect.right - width, window.innerWidth - width - 12));
		const height = Math.min(panel.getBoundingClientRect().height || 420, window.innerHeight - 24);
		const below = window.innerHeight - rect.bottom;
		const top = below >= height + 8 ? rect.bottom + 8 : Math.max(12, rect.top - height - 8);
		panel.style.setProperty('--date-left', `${left}px`);
		panel.style.setProperty('--date-top', `${top}px`);
		panel.style.setProperty('--date-width', `${width}px`);
	};

	/** The day the arrow keys start from: the only day in the tab order. */
	let cursor = '';
	let parts = null;

	const clamp = (value) => {
		if (definition.min && value < String(definition.min)) return String(definition.min);
		if (definition.max && value > String(definition.max)) return String(definition.max);
		return value;
	};
	const shift = (value, { days = 0, months = 0 }) => {
		const { year, month, day } = isoParts(value);
		const target = new Date(Date.UTC(year, month - 1 + months, 1));
		const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
		target.setUTCDate(Math.min(day, lastDay) + days);
		return iso(target.getUTCFullYear(), target.getUTCMonth() + 1, target.getUTCDate());
	};
	const showMonthOf = (value) => {
		const { year, month } = isoParts(value);
		viewYear = year;
		viewMonth = month;
	};

	const renderDays = () => {
		parts.rows.replaceChildren();
		parts.grid.setAttribute('aria-label', monthTitle());
		const first = new Date(Date.UTC(viewYear, viewMonth - 1, 1));
		const startOffset = (first.getUTCDay() + 6) % 7;
		let row = null;
		for (let index = 0; index < 42; index += 1) {
			if (index % 7 === 0) {
				row = text('div', 'date-week');
				row.setAttribute('role', 'row');
				parts.rows.append(row);
			}
			const date = new Date(Date.UTC(viewYear, viewMonth - 1, index - startOffset + 1));
			const value = iso(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
			const day = text('button', date.getUTCMonth() + 1 === viewMonth ? '' : 'outside', String(date.getUTCDate()));
			day.type = 'button';
			day.dataset.date = value;
			day.tabIndex = value === cursor ? 0 : -1;
			day.setAttribute('role', 'gridcell');
			day.setAttribute('aria-label', displayDate(value));
			day.setAttribute('aria-selected', String(input.value === value));
			if (input.value === value) day.classList.add('selected');
			if (todayIso === value) {
				day.classList.add('today');
				day.setAttribute('aria-current', 'date');
			}
			day.disabled = !allowed(value);
			day.addEventListener('click', () => choose(value));
			row.append(day);
		}
	};
	/** Redraw the month in view. The header's controls stay in place, so they keep the focus. */
	const refresh = () => {
		cursor = clamp(isoParts(cursor).year === viewYear && isoParts(cursor).month === viewMonth ? cursor : iso(viewYear, viewMonth, 1));
		parts.month.textContent = monthName();
		parts.years.replaceChildren();
		for (const year of yearOptions()) {
			const option = document.createElement('option');
			option.value = String(year);
			option.textContent = String(year);
			parts.years.append(option);
		}
		parts.years.value = String(viewYear);
		renderDays();
		place();
	};
	const focusDay = () => parts.rows.querySelector(`[data-date="${cursor}"]`)?.focus();
	const moveTo = (value) => {
		cursor = clamp(value);
		showMonthOf(cursor);
		refresh();
		focusDay();
	};
	const moveMonth = (delta) => {
		const date = new Date(Date.UTC(viewYear, viewMonth - 1 + delta, 1));
		viewYear = date.getUTCFullYear();
		viewMonth = date.getUTCMonth() + 1;
		refresh();
	};
	const dayKeys = (event) => {
		if (!event.target.dataset?.date) return;
		const weekday = (new Date(`${cursor}T00:00:00Z`).getUTCDay() + 6) % 7;
		const move = {
			ArrowLeft: { days: -1 }, ArrowRight: { days: 1 }, ArrowUp: { days: -7 }, ArrowDown: { days: 7 },
			Home: { days: -weekday }, End: { days: 6 - weekday },
			PageUp: { months: event.shiftKey ? -12 : -1 }, PageDown: { months: event.shiftKey ? 12 : 1 }
		}[event.key];
		if (!move) return;
		event.preventDefault();
		moveTo(shift(cursor, move));
	};

	const buildPanel = () => {
		const header = text('header', 'date-panel-head');
		const title = text('div', 'date-panel-title');
		const period = text('div', 'date-panel-period');
		const month = text('strong');
		month.setAttribute('aria-live', 'polite');
		const years = document.createElement('select');
		years.className = 'date-year-select';
		years.setAttribute('aria-label', this.copy.year);
		years.addEventListener('change', () => {
			viewYear = Number(years.value);
			refresh();
		});
		period.append(month, years);
		title.append(text('span', '', this.copy.selectDate), period);
		const navigation = text('div', 'date-navigation');
		navigation.setAttribute('role', 'group');
		navigation.setAttribute('aria-label', this.copy.changeMonth);
		for (const [className, label, delta] of [['previous', this.copy.previousMonth, -1], ['next', this.copy.nextMonth, 1]]) {
			const button = text('button', className);
			button.append(icon('chevron'));
			button.type = 'button';
			button.setAttribute('aria-label', label);
			button.addEventListener('click', () => moveMonth(delta));
			navigation.append(button);
		}
		header.append(title, navigation);

		const grid = text('div', 'date-calendar');
		grid.setAttribute('role', 'grid');
		const weekdays = text('div', 'date-weekdays');
		weekdays.setAttribute('role', 'row');
		for (const day of this.copy.weekdays) {
			const cell = text('span', '', day);
			cell.setAttribute('role', 'columnheader');
			weekdays.append(cell);
		}
		const rows = text('div', 'date-grid');
		rows.setAttribute('role', 'rowgroup');
		rows.addEventListener('keydown', dayKeys);
		grid.append(weekdays, rows);

		const footer = text('footer', 'date-panel-footer');
		const clearButton = text('button', '', this.copy.clear);
		clearButton.type = 'button';
		clearButton.disabled = !input.value;
		clearButton.addEventListener('click', clear);
		const todayButton = text('button', 'today-action', this.copy.today);
		todayButton.type = 'button';
		todayButton.disabled = !allowed(todayIso);
		todayButton.addEventListener('click', () => choose(todayIso));
		footer.append(clearButton, todayButton);
		panel.append(header, grid, footer);
		parts = { month, years, grid, rows };
	};
	const open = () => {
		if (panel) return close();
		cursor = clamp(isoParts(input.value) ? input.value : todayIso);
		showMonthOf(cursor);
		panel = text('section', 'date-panel');
		panel.setAttribute('role', 'dialog');
		panel.setAttribute('aria-modal', 'true');
		panel.setAttribute('aria-label', this.copy.chooseDateFor(labelText));
		panel.addEventListener('keydown', (event) => wrapTab(event, panel));
		this.shadow.append(panel);
		trigger.setAttribute('aria-expanded', 'true');
		buildPanel();
		refresh();
		focusDay();
	};
	trigger.addEventListener('click', open);
	const outside = (event) => {
		const path = event.composedPath?.() || [];
		if (panel && !path.includes(panel) && !path.includes(wrap)) close();
	};
	const escape = (event) => {
		if (panel && event.key === 'Escape') {
			event.preventDefault();
			close({ focus: true });
		}
	};
	document.addEventListener('pointerdown', outside);
	document.addEventListener('keydown', escape);
	window.addEventListener('resize', place);
	window.addEventListener('scroll', place, true);
	this.cleanupFns.push(() => {
		close();
		document.removeEventListener('pointerdown', outside);
		document.removeEventListener('keydown', escape);
		window.removeEventListener('resize', place);
		window.removeEventListener('scroll', place, true);
	});
	return { input, wrap };
}
