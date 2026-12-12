/**
 * Line glyphs and the ProseID mark, as static SVG source (never built from data). Glyphs draw in
 * currentColor so they take the tone of whatever holds them; the Frame mark keeps ProseID's own
 * vermilion square whatever the palette.
 */
const LINE = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"';

const ICONS = {
	frame: '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M5 13.5V8a3 3 0 0 1 3-3h5.5M27 18.5V24a3 3 0 0 1-3 3h-5.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><rect x="12" y="12" width="8" height="8" rx="1.5" fill="#e34234"/></svg>',
	check: `<svg ${LINE}><path d="M5 12.5 10 17.5 19 7"/></svg>`,
	info: `<svg ${LINE}><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.2M12 7.8v.01"/></svg>`,
	verified: `<svg ${LINE}><path d="M12 3.5 18.5 6v5.6c0 4-2.7 7.3-6.5 8.9-3.8-1.6-6.5-4.9-6.5-8.9V6z"/><path d="m9 12.1 2.1 2.1 4-4.3"/></svg>`,
	chevron: `<svg ${LINE}><path d="m9.5 6 6 6-6 6"/></svg>`,
	arrow: `<svg ${LINE}><path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/></svg>`,
	lock: `<svg ${LINE}><rect x="4.5" y="10.5" width="15" height="10" rx="1.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></svg>`,
	calendar: `<svg ${LINE}><rect x="3.5" y="5" width="17" height="15" rx="1.5"/><path d="M8 3v4M16 3v4M3.5 9.5h17"/></svg>`
};

/** A glyph in its own span, hidden from assistive technology (its control carries the label). */
export function icon(name, className = 'icon') {
	const node = document.createElement('span');
	node.className = className;
	node.setAttribute('aria-hidden', 'true');
	node.innerHTML = ICONS[name] || '';
	return node;
}

export function iconSource(name) {
	return ICONS[name] || '';
}
