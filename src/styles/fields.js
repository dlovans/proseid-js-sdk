export const fieldsStyles = `.fields { display: grid; gap: var(--proseid-field-gap); }
.field { display: grid; gap: 8px; }
.field[hidden] { display: none; }
.label-row, .check-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.check-row .check { flex: 1 1 auto; }
.label { color: var(--proseid-ink); font-size: 13.5px; font-weight: 500; line-height: 1.35; }
.required { display: inline-flex; align-items: center; margin-left: 8px; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-control-radius), 3px); padding: 2px 5px; color: var(--proseid-muted); font: 500 9.5px/1.2 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; vertical-align: 2px; }
.required[hidden] { display: none; }
.info-tip { position: relative; z-index: 1; flex: 0 0 auto; }
.info-trigger { display: grid; width: 26px; height: 26px; place-items: center; border: 0; border-radius: min(var(--proseid-control-radius), 4px); outline: 0; background: transparent; padding: 0; color: var(--proseid-muted); cursor: help; transition: color .16s ease; }
.info-trigger .icon { width: 17px; height: 17px; }
.info-trigger:hover { color: var(--proseid-ink); }
.info-trigger:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 1px; }
.info-popover { position: absolute; right: 0; bottom: calc(100% + 8px); width: min(270px, calc(100vw - 60px)); border-radius: min(var(--proseid-radius), 8px); background: var(--proseid-ink); box-shadow: 0 18px 36px -18px rgba(0, 0, 0, .45); padding: 10px 12px; color: var(--proseid-surface); font-size: 12px; font-weight: 400; line-height: 1.55; opacity: 0; visibility: hidden; transform: translateY(3px); transition: opacity .14s ease, transform .14s ease, visibility .14s; }
.info-popover::after { position: absolute; top: 100%; right: 0; left: 0; height: 9px; content: ''; }
.info-tip.open { z-index: 50; }
.info-tip.open .info-popover { opacity: 1; visibility: visible; transform: translateY(0); }
.checklist-boolean-name { display: contents; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; margin: -1px; padding: 0; border: 0; clip: rect(0, 0, 0, 0); white-space: nowrap; }
.boolean-field { min-width: 0; margin: 0; padding: 0; border: 0; }
.boolean-row { display: flex; min-width: 0; align-items: center; justify-content: space-between; gap: 18px; min-height: 60px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); padding: 12px 14px; }
.boolean-copy { display: flex; min-width: 0; align-items: center; gap: 8px; color: var(--proseid-copy); font-size: 14px; line-height: 1.5; }
.boolean-row .boolean-choice label { position: relative; display: grid; min-width: 56px; min-height: 34px; place-items: center; color: var(--proseid-muted); font: 600 11px/1 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; cursor: pointer; transition: color .16s ease; }
.boolean-row .boolean-choice label + label { border-left: 1px solid var(--proseid-rule); }
.boolean-row .boolean-choice label:hover { color: var(--proseid-ink); }
.boolean-row .boolean-choice label.selected { color: var(--proseid-ink); box-shadow: inset 0 -2px var(--proseid-accent); }
.boolean-row .boolean-choice input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.boolean-row .boolean-choice label:has(input:focus-visible) { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.field.highlight, .field.warning, .field.success, .field.error { border: 1px solid color-mix(in srgb, var(--proseid-accent) 32%, var(--proseid-rule)); border-radius: var(--proseid-control-radius); background: color-mix(in srgb, var(--proseid-accent) 5%, var(--proseid-surface)); padding: 14px; }
.field.muted :is(.label, .boolean-copy, .check-copy) { color: var(--proseid-muted); }
.hint { color: var(--proseid-muted); font-size: 12.5px; line-height: 1.5; }
.field-message { border-left: 2px solid var(--proseid-accent); padding-left: 10px; color: var(--proseid-copy); font-size: 12.5px; line-height: 1.55; }
.field-message[hidden] { display: none; }
.control { width: 100%; min-height: 44px; border: 1px solid var(--proseid-field-rule); border-radius: var(--proseid-control-radius); outline: none; background: var(--proseid-surface); padding: 10px 13px; color: var(--proseid-ink); font-size: 14.5px; transition: border-color .16s ease, box-shadow .16s ease; }
.control::placeholder { color: var(--proseid-muted); opacity: 1; }
.control:hover { border-color: color-mix(in srgb, var(--proseid-ink) 70%, var(--proseid-rule)); }
.control:focus { border-color: var(--proseid-accent); box-shadow: inset 0 0 0 1px var(--proseid-accent); }
.control[aria-invalid="true"] { border-color: var(--proseid-accent); }
.control[aria-invalid="true"]:focus { box-shadow: inset 0 0 0 1px var(--proseid-accent), 0 0 0 3px color-mix(in srgb, var(--proseid-accent) 30%, transparent); }
select.control { appearance: none; background-image: linear-gradient(45deg, transparent calc(50% - .8px), var(--proseid-muted) calc(50% - .8px), var(--proseid-muted) calc(50% + .8px), transparent calc(50% + .8px)), linear-gradient(135deg, transparent calc(50% - .8px), var(--proseid-muted) calc(50% - .8px), var(--proseid-muted) calc(50% + .8px), transparent calc(50% + .8px)); background-position: calc(100% - 21px) 50%, calc(100% - 16px) 50%; background-size: 5px 5px; background-repeat: no-repeat; padding-right: 40px; }
textarea.control { min-height: 150px; resize: vertical; line-height: 1.6; }
.date-control { position: relative; width: 100%; }
.date-input { padding-right: 47px; font-variant-numeric: tabular-nums; }
.date-trigger { position: absolute; top: 50%; right: 5px; display: grid; width: 34px; height: 34px; place-items: center; border: 0; border-radius: max(0px, min(var(--proseid-control-radius), 999px) - 2px); outline: none; background: transparent; color: var(--proseid-muted); cursor: pointer; transform: translateY(-50%); }
.date-trigger:hover, .date-trigger[aria-expanded="true"] { color: var(--proseid-ink); }
.date-trigger:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 1px; }
.date-trigger svg { width: 17px; height: 17px; }
.date-panel { position: fixed; z-index: 2147483646; top: var(--date-top); left: var(--date-left); width: var(--date-width); max-height: calc(100dvh - 24px); overflow: auto; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-radius) + 4px, 10px); background: var(--proseid-surface); box-shadow: 0 1px 2px rgba(23, 25, 26, .06), 0 24px 56px -24px rgba(23, 25, 26, .34); color: var(--proseid-ink); }
.date-panel-head { display: flex; min-height: 73px; align-items: center; justify-content: space-between; gap: 14px; padding: 14px 16px 12px; border-bottom: 1px solid var(--proseid-rule); }
.date-panel-title { display: grid; min-width: 0; gap: 2px; }
.date-panel-title span { color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.date-panel-title strong { overflow: hidden; font: 500 20px/1.15 var(--proseid-display-font); letter-spacing: -.03em; text-overflow: ellipsis; white-space: nowrap; }
.date-panel-period { display: flex; min-width: 0; align-items: center; gap: 8px; }
.date-year-select { height: 30px; border: 1px solid var(--proseid-field-rule); border-radius: var(--proseid-control-radius); outline: none; appearance: none; background-color: var(--proseid-surface); background-image: linear-gradient(45deg, transparent 50%, var(--proseid-muted) 50%), linear-gradient(135deg, var(--proseid-muted) 50%, transparent 50%); background-position: calc(100% - 16px) 50%, calc(100% - 12px) 50%; background-size: 4px 4px; background-repeat: no-repeat; padding: 0 29px 0 9px; color: var(--proseid-ink); font: 650 10px var(--font-mono, ui-monospace, monospace); cursor: pointer; }
.date-year-select:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.date-navigation { display: flex; gap: 5px; }
.date-navigation button { display: grid; width: 32px; height: 32px; place-items: center; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); padding: 0; color: var(--proseid-copy); cursor: pointer; }
.date-navigation .icon { width: 16px; height: 16px; }
.date-navigation .previous .icon { transform: rotate(180deg); }
.date-navigation button:hover { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); color: var(--proseid-ink); }
.date-navigation button:focus-visible, .date-grid button:focus-visible, .date-panel-footer button:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.date-weekdays, .date-week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); }
.date-weekdays { padding: 12px 13px 4px; }
.date-weekdays span { color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-align: center; text-transform: uppercase; }
.date-week { gap: 2px; }
.date-grid { display: grid; gap: 2px; padding: 3px 13px 13px; }
.date-grid button { position: relative; display: grid; min-width: 0; aspect-ratio: 1; place-items: center; border: 0; border-radius: var(--proseid-control-radius); outline: none; background: transparent; color: var(--proseid-ink); font: 600 12px/1 var(--proseid-mono-font); font-variant-numeric: tabular-nums; cursor: pointer; }
.date-grid button:hover:not(:disabled) { background: var(--proseid-canvas); color: var(--proseid-ink); }
.date-grid button.outside { color: var(--proseid-muted); font-weight: 400; }
.date-grid button.today::after { position: absolute; bottom: 4px; width: 4px; height: 4px; background: var(--proseid-accent); content: ''; }
.date-grid button.selected { background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.date-grid button.selected::after { background: var(--proseid-submit-ink); }
.date-grid button:disabled { cursor: not-allowed; opacity: .24; }
.date-panel-footer { display: flex; justify-content: space-between; gap: 8px; border-top: 1px solid var(--proseid-rule); padding: 10px 14px 13px; }
.date-panel-footer button { min-height: 32px; border: 1px solid transparent; border-radius: var(--proseid-button-radius); background: transparent; padding: 6px 10px; color: var(--proseid-copy); font: 600 10.5px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; cursor: pointer; }
.date-panel-footer button:hover:not(:disabled) { background: var(--proseid-canvas); color: var(--proseid-ink); }
.date-panel-footer button:disabled { cursor: not-allowed; opacity: .35; }
.date-panel-footer .today-action { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); color: var(--proseid-ink); }
.check { position: relative; display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: center; min-height: 60px; padding: 14px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); cursor: pointer; transition: border-color .16s ease; }
.check:hover { border-color: color-mix(in srgb, var(--proseid-ink) 28%, var(--proseid-rule)); }
.check input { position: absolute; width: 1px; height: 1px; overflow: hidden; opacity: 0; pointer-events: none; }
.toggle-track { position: relative; width: 38px; height: 22px; margin-top: 1px; border: 1px solid var(--proseid-field-rule); border-radius: min(var(--proseid-control-radius), 999px); background: var(--proseid-canvas); transition: border-color .2s ease, background .2s ease; }
.toggle-track::after { position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: max(0px, min(var(--proseid-control-radius), 999px) - 2px); background: var(--proseid-muted); content: ''; transition: background .2s ease, transform .25s var(--proseid-ease); }
.check input:checked + .toggle-track { border-color: var(--proseid-accent); background: var(--proseid-accent); }
.check input:checked + .toggle-track::after { background: var(--proseid-submit-ink); transform: translateX(16px); }
.check input:focus-visible + .toggle-track { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.check-copy { color: var(--proseid-copy); font-size: 14px; line-height: 1.5; }
.error { min-height: 0; color: var(--proseid-accent-ink); font-size: 12.5px; line-height: 1.5; }
.form-error { margin-bottom: 18px; border: 1px solid color-mix(in srgb, var(--proseid-accent) 40%, var(--proseid-rule)); border-left-width: 2px; border-radius: var(--proseid-control-radius); background: color-mix(in srgb, var(--proseid-accent) 6%, var(--proseid-surface)); padding: 12px 14px; color: var(--proseid-accent-ink); font-size: 13px; line-height: 1.5; }
`;
