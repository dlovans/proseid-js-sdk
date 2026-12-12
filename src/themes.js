export const THEMES = Object.freeze({
	// ProseID's own palette: warm green-grey paper and hairlines, ink, and vermilion kept for what
	// needs attention. charcoal is ProseID's dark; midnight and forest are alternative darks.
	light: Object.freeze({
		accent: '#e34234', accentInk: '#b22f22', canvas: '#f2f2ee', surface: '#fcfcfa',
		ink: '#17191a', copy: '#3c3f3e', muted: '#555a56', rule: '#d6d8d0',
		success: '#176b42', successTint: '#e4efe8', submitInk: '#ffffff',
		skeletonGlow: '#fcfcfa', colorScheme: 'light'
	}),
	charcoal: Object.freeze({
		accent: '#e34234', accentInk: '#ff7668', canvas: '#111316', surface: '#1c1f21',
		ink: '#f0f1ed', copy: '#c0c5c2', muted: '#929b97', rule: '#32383a',
		success: '#55bd80', successTint: '#16291f', submitInk: '#ffffff',
		skeletonGlow: '#25292d', colorScheme: 'dark'
	}),
	midnight: Object.freeze({
		accent: '#e34234', accentInk: '#ff7668', canvas: '#0f1522', surface: '#172033',
		ink: '#eff2f7', copy: '#c3cbd8', muted: '#949fb2', rule: '#2c3850',
		success: '#5cc394', successTint: '#132c28', submitInk: '#ffffff',
		skeletonGlow: '#222d44', colorScheme: 'dark'
	}),
	forest: Object.freeze({
		accent: '#e34234', accentInk: '#ff7668', canvas: '#121815', surface: '#1b231f',
		ink: '#eff2ec', copy: '#c3cbc3', muted: '#95a199', rule: '#303d36',
		success: '#5fc28d', successTint: '#142a1f', submitInk: '#ffffff',
		skeletonGlow: '#26312b', colorScheme: 'dark'
	})
});

export const THEME_NAMES = Object.freeze(Object.keys(THEMES));

export const COLOR_TOKEN_NAMES = Object.freeze([
	'accent',
	'accentInk',
	'canvas',
	'surface',
	'ink',
	'copy',
	'muted',
	'rule',
	'success',
	'successTint',
	'submitInk',
	'skeletonGlow'
]);

const COLOR_TOKEN_SET = new Set(COLOR_TOKEN_NAMES);
const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

export function normalizeTheme(value) {
	return typeof value === 'string' && Object.hasOwn(THEMES, value) ? value : 'light';
}

/**
 * Accept only named palette tokens containing a complete six-digit hex color. Values never become
 * CSS source text; the renderer assigns each accepted token through style.setProperty.
 */
export function normalizeColors(value) {
	if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
	const normalized = {};
	for (const [name, color] of Object.entries(value)) {
		if (COLOR_TOKEN_SET.has(name) && typeof color === 'string' && HEX_COLOR.test(color)) {
			normalized[name] = color.toLowerCase();
		}
	}
	return normalized;
}
