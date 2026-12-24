export const shellStyles = `
:host {
	--proseid-accent: #e34234;
	--proseid-accent-ink: #b22f22;
	--proseid-canvas: #f2f2ee;
	--proseid-surface: #fcfcfa;
	--proseid-ink: #17191a;
	--proseid-copy: #3c3f3e;
	--proseid-muted: #555a56;
	--proseid-rule: #d6d8d0;
	--proseid-success: #176b42;
	--proseid-success-tint: #e4efe8;
	--proseid-submit-ink: #ffffff;
	--proseid-skeleton-glow: #fcfcfa;
	--proseid-color-scheme: light;
	/* Filled accent surfaces that carry text use a deeper shade of the accent, so their copy keeps
	   AA contrast for any accent a website picks. */
	--proseid-accent-fill: color-mix(in srgb, var(--proseid-accent) 78%, #000);
	/* Outlines of fields and switches: strong enough to see (3:1), whatever hairline a palette uses. */
	--proseid-field-rule: color-mix(in srgb, var(--proseid-ink) 48%, var(--proseid-rule));
	--proseid-radius: 6px;
	--proseid-control-radius: 4px;
	--proseid-button-radius: 4px;
	--proseid-head-pad-y: 28px;
	--proseid-head-pad-x: 30px;
	--proseid-body-pad: 30px;
	--proseid-field-gap: 22px;
	/* ProseID's faces when the page has them (ProseID's own pages do); system faces otherwise. */
	--proseid-font: "Onest Variable", "Onest", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
	--proseid-display-font: "Funnel Display Variable", "Funnel Display", "Onest Variable", ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
	--proseid-mono-font: "JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
	--proseid-ease: cubic-bezier(.16, 1, .3, 1);
	display: block;
	min-width: 0;
	max-width: 100%;
	container-type: inline-size;
	color: var(--proseid-ink);
	font-family: var(--proseid-font);
	font-size: 14px;
	line-height: 1.5;
	font-synthesis: none;
	-webkit-font-smoothing: antialiased;
	color-scheme: var(--proseid-color-scheme);
}
:host([data-proseid-shape="capsule"]) { --proseid-radius: 18px; --proseid-control-radius: 999px; --proseid-button-radius: 999px; }
:host([data-proseid-shape="rigid"]) { --proseid-radius: 0px; --proseid-control-radius: 0px; --proseid-button-radius: 0px; }
:host([data-proseid-density="compact"]) { --proseid-head-pad-y: 18px; --proseid-head-pad-x: 20px; --proseid-body-pad: 20px; --proseid-field-gap: 14px; }
* { box-sizing: border-box; }
button, input, select, textarea { font: inherit; }
.icon { display: inline-grid; flex: none; place-items: center; }
.icon svg { display: block; width: 100%; height: 100%; }
.shell { position: relative; width: 100%; min-width: 0; max-width: 100%; overflow: visible; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: var(--proseid-surface); box-shadow: 0 1px 2px rgba(23, 25, 26, .04), 0 28px 56px -36px rgba(23, 25, 26, .22); }
.ledger { position: absolute; z-index: 2; top: -1px; right: -1px; left: -1px; height: max(2px, var(--proseid-radius)); overflow: hidden; border-radius: var(--proseid-radius) var(--proseid-radius) 0 0; pointer-events: none; }
.ledger::before { position: absolute; top: 0; right: 0; left: 0; height: 2px; background: transparent; content: ''; }
.ledger-fill { position: relative; z-index: 1; display: block; width: 0; height: 2px; background: var(--proseid-accent); transition: width .3s var(--proseid-ease); }
.ledger.loading .ledger-fill { width: 34%; animation: ledger-loading 1.15s ease-in-out infinite alternate; }
.ledger.complete .ledger-fill { width: 100%; background: var(--proseid-success); }
.head, .body, form, .fields, .field, .guided, .guided-layout, .guided-question, .determination, .determination-layout, .determination-facts, .checklist, .checklist-section, .actions { min-width: 0; max-width: 100%; }
.head { padding: var(--proseid-head-pad-y) var(--proseid-head-pad-x) calc(var(--proseid-head-pad-y) - 4px); border-bottom: 1px solid var(--proseid-rule); }
.brands { display: flex; align-items: center; justify-content: space-between; gap: 18px; margin-bottom: 30px; }
.respondent-tools { display: flex; flex: 0 0 auto; align-items: center; gap: 16px; }
.language-controls { display: flex; flex: 0 0 auto; align-items: center; }
.language-selector { position: relative; display: inline-flex; flex: 0 0 auto; align-items: center; }
.language-selector select { min-height: 34px; appearance: none; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: transparent; padding: 6px 34px 6px 11px; color: var(--proseid-copy); font-size: 12px; font-weight: 500; cursor: pointer; transition: border-color .16s ease, color .16s ease; }
.language-selector select:hover { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); color: var(--proseid-ink); }
.language-selector select:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.language-chevron { position: absolute; right: 14px; top: 50%; width: 6px; height: 6px; border-right: 1.5px solid var(--proseid-muted); border-bottom: 1.5px solid var(--proseid-muted); pointer-events: none; transform: translateY(-68%) rotate(45deg); }
.language-selector-mobile { position: relative; display: none; }
.language-summary { display: flex; min-width: 46px; min-height: 34px; align-items: center; justify-content: space-between; gap: 7px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: transparent; padding: 6px 13px 6px 11px; color: var(--proseid-copy); font: 600 11px/1 var(--proseid-mono-font); letter-spacing: .04em; text-transform: uppercase; cursor: pointer; list-style: none; }
.language-summary::-webkit-details-marker { display: none; }
.language-summary:hover { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); color: var(--proseid-ink); }
.language-summary:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.language-summary-chevron { width: 6px; height: 6px; border-right: 1.5px solid var(--proseid-muted); border-bottom: 1.5px solid var(--proseid-muted); transform: translateY(-2px) rotate(45deg); transition: transform .16s ease; }
.language-selector-mobile[open] .language-summary-chevron { transform: translateY(2px) rotate(225deg); }
.language-menu { position: absolute; z-index: 30; top: calc(100% + 6px); right: 0; display: grid; width: max-content; min-width: 132px; overflow: hidden; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-radius), 10px); background: var(--proseid-surface); padding: 4px; box-shadow: 0 18px 36px -18px rgba(23, 25, 26, .3); }
.language-option { border: 0; border-radius: min(var(--proseid-control-radius), 6px); background: transparent; padding: 9px 10px; color: var(--proseid-copy); font-size: 13px; font-weight: 500; text-align: left; cursor: pointer; }
.language-option:hover, .language-option:focus-visible { background: var(--proseid-canvas); color: var(--proseid-ink); }
.language-option:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: -2px; }
.language-option[aria-current="true"] { color: var(--proseid-accent-ink); }
.brand { display: flex; min-width: 0; flex-wrap: wrap; align-items: center; gap: 6px 12px; }
.brand-organization { display: flex; min-width: 0; align-items: center; gap: 11px; color: inherit; text-decoration: none; }
a.brand-organization:hover .brand-name, a.brand-author:hover { text-decoration: underline; text-decoration-color: color-mix(in srgb, currentColor 40%, transparent); text-underline-offset: 3px; }
.brand-organization:focus-visible, .brand-author:focus-visible { border-radius: 2px; outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.brand img, .brand-fallback { width: 36px; height: 36px; flex: 0 0 36px; border-radius: min(var(--proseid-control-radius), 8px); object-fit: contain; }
.brand-fallback { display: grid; place-items: center; border: 1px solid var(--proseid-rule); background: var(--proseid-canvas); color: var(--proseid-ink); font: 600 13px/1 var(--proseid-display-font); letter-spacing: -.02em; }
.brand-copy { display: grid; min-width: 0; gap: 3px; }
.brand-name { overflow: hidden; font-size: 14px; font-weight: 500; line-height: 1.2; text-overflow: ellipsis; white-space: nowrap; }
.brand-note { color: var(--proseid-muted); font: 500 11px/1.2 var(--proseid-mono-font); }
.brand-author { display: inline-flex; flex: 0 0 auto; align-items: center; gap: 5px; color: var(--proseid-muted); font: 500 11px/1.2 var(--proseid-mono-font); text-decoration: none; }
.author-verified { width: 15px; height: 15px; color: var(--proseid-success); }
.proseid-brand { display: inline-flex; flex: 0 0 auto; align-items: center; gap: 8px; color: var(--proseid-ink); text-decoration: none; }
.proseid-brand-label { color: var(--proseid-muted); font: 500 10px/1 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.proseid-brand .icon { width: 18px; height: 18px; }
.proseid-brand-name { font: 600 14px/1 var(--proseid-display-font); letter-spacing: -.04em; }
.proseid-brand:hover .proseid-brand-name { color: var(--proseid-accent-ink); }
.proseid-brand:focus-visible { border-radius: 2px; outline: 2px solid var(--proseid-accent); outline-offset: 4px; }
.proseid-brand.compact { gap: 6px; }
.proseid-brand.compact .icon { width: 16px; height: 16px; }
.proseid-brand.compact .proseid-brand-name { font-size: 13px; }
:is(h1, h2)[tabindex="-1"]:focus { outline: 0; }
h1 { max-width: 24ch; margin: 0; font: 500 clamp(26px, 5vw, 38px)/1.04 var(--proseid-display-font); letter-spacing: -.035em; text-wrap: balance; }
.description { max-width: 62ch; margin: 14px 0 0; color: var(--proseid-copy); font-size: 15px; line-height: 1.6; text-wrap: pretty; }
.schema-details { margin-top: 22px; border-top: 1px solid var(--proseid-rule); padding-top: 14px; }
.schema-details summary { display: inline-flex; width: fit-content; align-items: center; gap: 6px; color: var(--proseid-copy); font-size: 13px; font-weight: 500; cursor: pointer; list-style: none; }
.schema-details summary::-webkit-details-marker { display: none; }
.schema-details summary::before { width: 6px; height: 6px; margin: 0 3px 0 1px; border-right: 1.5px solid var(--proseid-muted); border-bottom: 1.5px solid var(--proseid-muted); content: ''; transform: rotate(-45deg); transition: transform .18s var(--proseid-ease); }
.schema-details[open] summary::before { transform: translateY(-2px) rotate(45deg); }
.schema-details summary:hover { color: var(--proseid-ink); }
.schema-details summary:focus-visible { border-radius: 2px; outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.schema-details-content { display: grid; gap: 16px; margin-top: 16px; }
.schema-title { color: var(--proseid-ink); font: 500 18px/1.2 var(--proseid-display-font); letter-spacing: -.025em; }
.schema-summary { margin: 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.6; }
.temporal-context { display: flex; flex-wrap: wrap; gap: 6px 14px; color: var(--proseid-muted); font: 500 11px/1.4 var(--proseid-mono-font); }
.metadata-group { display: grid; gap: 7px; }
.metadata-label { color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.jurisdiction-list { display: flex; flex-wrap: wrap; gap: 6px; }
.jurisdiction { display: inline-flex; align-items: center; gap: 6px; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-control-radius), 4px); padding: 4px 8px; color: var(--proseid-copy); font-size: 12px; line-height: 1.2; }
.jurisdiction code { color: var(--proseid-muted); font: 500 10px/1.2 var(--proseid-mono-font); }
.reference-list { display: grid; gap: 6px; margin: 0; padding-left: 18px; color: var(--proseid-copy); font-size: 13px; line-height: 1.5; }
.reference-list a { color: var(--proseid-ink); text-decoration-color: color-mix(in srgb, var(--proseid-ink) 35%, transparent); text-underline-offset: 3px; }
.reference-list a:hover { color: var(--proseid-accent-ink); text-decoration-color: currentColor; }
.status { display: flex; align-items: center; gap: 9px; margin-top: 18px; color: var(--proseid-muted); font: 500 10.5px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.status-dot { width: 6px; height: 6px; flex: 0 0 6px; background: transparent; box-shadow: inset 0 0 0 1.5px var(--proseid-muted); }
.status[data-state="checking"] .status-dot { background: var(--proseid-accent); box-shadow: none; animation: pulse 1s ease-in-out infinite; }
.status[data-state="ready"] { color: var(--proseid-success); }
.status[data-state="ready"] .status-dot { background: var(--proseid-success); box-shadow: none; }
.status[data-state="error"] { color: var(--proseid-accent-ink); }
.status[data-state="error"] .status-dot { background: var(--proseid-accent); box-shadow: none; }
.body { padding: calc(var(--proseid-body-pad) - 2px) var(--proseid-body-pad) var(--proseid-body-pad); border-radius: 0 0 var(--proseid-radius) var(--proseid-radius); background: color-mix(in srgb, var(--proseid-canvas) 55%, var(--proseid-surface)); }
`;
