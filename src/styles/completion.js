export const completionStyles = `.signature-overlay { position: fixed; z-index: 2147483647; inset: 0; display: grid; place-items: center; background: rgba(18, 20, 19, .62); padding: 20px; }
.signature-dialog { width: min(480px, 100%); max-height: calc(100vh - 40px); overflow: auto; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-radius) + 4px, 10px); background: var(--proseid-surface); box-shadow: 0 1px 2px rgba(23, 25, 26, .06), 0 28px 72px -28px rgba(0, 0, 0, .4); padding: 26px; }
.signature-eyebrow { margin-bottom: 9px; color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.signature-dialog h2 { margin: 0; color: var(--proseid-ink); font: 500 26px/1.08 var(--proseid-display-font); letter-spacing: -.035em; }
.signature-help { margin: 10px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.6; }
.signature-form { display: grid; gap: 10px; margin-top: 21px; }
.signature-label { color: var(--proseid-ink); font-size: 13px; font-weight: 500; }
.signature-input { width: 100%; min-height: 44px; border: 1px solid var(--proseid-field-rule); border-radius: var(--proseid-control-radius); outline: 0; background: var(--proseid-surface); padding: 10px 12px; color: var(--proseid-ink); }
.signature-input:focus { border-color: var(--proseid-accent); box-shadow: inset 0 0 0 1px var(--proseid-accent); }
.signature-acknowledgement { position: relative; display: grid; grid-template-columns: auto 1fr; align-items: start; gap: 10px; margin-top: 5px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); padding: 12px; color: var(--proseid-copy); font-size: 10px; line-height: 1.55; cursor: pointer; }
.signature-acknowledgement input { position: absolute; width: 1px; height: 1px; overflow: hidden; opacity: 0; }
.signature-toggle { position: relative; width: 34px; height: 20px; margin-top: 1px; border: 1px solid var(--proseid-field-rule); border-radius: min(var(--proseid-control-radius), 999px); background: var(--proseid-canvas); }
.signature-toggle::after { position: absolute; top: 3px; left: 3px; width: 12px; height: 12px; border-radius: max(0px, min(var(--proseid-control-radius), 999px) - 2px); background: var(--proseid-muted); content: ''; transition: transform .16s ease, background .16s ease; }
.signature-acknowledgement input:checked + .signature-toggle { border-color: var(--proseid-accent); background: var(--proseid-accent); }
.signature-acknowledgement input:checked + .signature-toggle::after { background: var(--proseid-submit-ink); transform: translateX(14px); }
.signature-acknowledgement input:focus-visible + .signature-toggle { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.signature-error { min-height: 15px; margin: 0; color: var(--proseid-accent-ink); font-size: 12px; line-height: 1.45; }
.signature-actions { display: flex; justify-content: flex-end; gap: 9px; margin-top: 4px; }
.signature-cancel, .signature-confirm { min-height: 42px; border-radius: var(--proseid-button-radius); padding: 10px 16px; font: 600 11px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; cursor: pointer; transition: background .16s ease, border-color .16s ease, color .16s ease; }
.signature-cancel { border: 1px solid color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); background: transparent; color: var(--proseid-ink); }
.signature-confirm { border: 1px solid var(--proseid-ink); background: var(--proseid-ink); color: var(--proseid-surface); }
.signature-confirm:hover:not(:disabled) { border-color: var(--proseid-accent-fill); background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.signature-cancel:focus-visible, .signature-confirm:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.skeleton { padding: 30px; }
.skeleton-line { height: 12px; margin: 10px 0; border-radius: 2px; background: linear-gradient(90deg, var(--proseid-canvas), var(--proseid-skeleton-glow), var(--proseid-canvas)); background-size: 200% 100%; animation: shimmer 1.2s linear infinite; }
.skeleton-line:nth-child(2) { width: 62%; height: 30px; margin-top: 28px; }
.skeleton-line:nth-child(3) { width: 82%; }
.completion-view { width: min(100%, 680px); margin: 0 auto; padding: 36px 30px 32px; text-align: left; }
.completion-summary { display: grid; grid-template-columns: 40px minmax(0, 1fr); align-items: start; gap: 16px; }
.completion-summary-copy { min-width: 0; }
.seal { display: grid; width: 40px; height: 40px; place-items: center; border: 1px solid color-mix(in srgb, var(--proseid-success) 34%, var(--proseid-rule)); border-radius: min(var(--proseid-control-radius), 999px); background: var(--proseid-success-tint); color: var(--proseid-success); }
.seal .icon { width: 20px; height: 20px; }
.completion-view h1 { max-width: none; margin: 2px 0 0; font: 500 28px/1.08 var(--proseid-display-font); letter-spacing: -.035em; text-wrap: balance; }
.completion-summary p { max-width: 54ch; margin: 8px 0 0; color: var(--proseid-copy); font-size: 14px; line-height: 1.6; }
.recorded-result { margin: 26px 0 0; overflow: hidden; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: var(--proseid-surface); text-align: left; }
.recorded-result-head { padding: 18px 20px 16px; border-bottom: 1px solid var(--proseid-rule); }
.completion-view .recorded-result-head h2 { margin: 6px 0 0; color: var(--proseid-ink); font: 500 21px/1.15 var(--proseid-display-font); letter-spacing: -.03em; }
.completion-view .recorded-result-head p { max-width: none; margin: 6px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.55; }
.recorded-outcomes { display: grid; padding: 0 20px; }
.recorded-outcome { padding: 16px 0; border-bottom: 1px solid var(--proseid-rule); }
.recorded-outcome:last-child { border-bottom: 0; }
.recorded-outcome small { display: block; color: var(--proseid-muted); font: 500 10.5px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.recorded-outcome strong { display: block; margin-top: 6px; color: var(--proseid-ink); font: 500 19px/1.2 var(--proseid-display-font); letter-spacing: -.025em; overflow-wrap: anywhere; }
.completion-view .recorded-outcome p { max-width: none; margin: 6px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.55; }
.recorded-notices { margin: 0 20px 18px; padding-top: 16px; border-top: 1px solid var(--proseid-rule); }
.recorded-notices ul { display: grid; gap: 8px; margin: 10px 0 0; padding: 0; list-style: none; }
.recorded-notices li { position: relative; padding-left: 16px; color: var(--proseid-copy); font-size: 13.5px; line-height: 1.55; }
.recorded-notices li::before { position: absolute; top: .58em; left: 0; width: 6px; height: 6px; background: var(--proseid-accent); content: ''; }
.receipt { width: fit-content; max-width: 100%; margin: 12px 0 0; border: 1px solid var(--proseid-rule); border-radius: min(var(--proseid-control-radius), 4px); background: transparent; padding: 5px 8px; color: var(--proseid-muted); font: 500 11px/1.4 var(--proseid-mono-font); overflow-wrap: anywhere; }
.receipt-copy { margin: 20px 0 0; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-radius); background: color-mix(in srgb, var(--proseid-canvas) 60%, var(--proseid-surface)); padding: 18px 20px 16px; text-align: left; }
.receipt-copy h2 { margin: 0; color: var(--proseid-ink); font: 500 17px/1.25 var(--proseid-display-font); letter-spacing: -.02em; }
.completion-view .receipt-help { max-width: none; margin: 5px 0 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.55; }
.receipt-form { margin-top: 14px; }
.receipt-field { display: grid; gap: 8px; }
.receipt-label { color: var(--proseid-ink); font-size: 13px; font-weight: 500; }
.receipt-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
.receipt-input { width: 100%; min-width: 0; min-height: 44px; border: 1px solid var(--proseid-field-rule); border-radius: var(--proseid-control-radius); outline: none; background: var(--proseid-surface); padding: 10px 13px; color: var(--proseid-ink); font-size: 14.5px; transition: border-color .16s ease, box-shadow .16s ease; }
.receipt-input:hover { border-color: color-mix(in srgb, var(--proseid-ink) 70%, var(--proseid-rule)); }
.receipt-input:focus { border-color: var(--proseid-accent); box-shadow: inset 0 0 0 1px var(--proseid-accent); }
.receipt-input[aria-invalid="true"] { border-color: var(--proseid-accent); }
.receipt-button { display: inline-flex; min-height: 44px; align-items: center; justify-content: center; gap: 8px; border: 1px solid var(--proseid-ink); border-radius: var(--proseid-button-radius); background: var(--proseid-ink); padding: 11px 18px; color: var(--proseid-surface); font: 600 11px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; white-space: nowrap; cursor: pointer; transition: background .16s ease, border-color .16s ease, color .16s ease, opacity .16s ease; }
.receipt-button:hover:not(:disabled) { border-color: var(--proseid-accent-fill); background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.receipt-button:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.receipt-button:disabled { cursor: not-allowed; opacity: .4; }
.receipt-button[aria-busy="true"] { opacity: 1; }
.completion-view .receipt-status { min-height: 18px; max-width: none; margin: 0; color: var(--proseid-muted); font-size: 12.5px; line-height: 1.5; }
.completion-view .receipt-status[data-state="sent"] { color: var(--proseid-success); }
.completion-view .receipt-status[data-state="error"] { color: var(--proseid-accent-ink); }
.completion-view .receipt-test { margin: 18px 0 0 56px; color: var(--proseid-muted); font-size: 12.5px; }
.handoff-next { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 20px; margin: 24px 0 0; border-top: 1px solid var(--proseid-rule); padding-top: 20px; }
.handoff-next-copy { display: grid; min-width: 0; flex: 1 1 260px; gap: 5px; }
.handoff-next h2 { margin: 0; color: var(--proseid-ink); font: 500 19px/1.2 var(--proseid-display-font); letter-spacing: -.025em; overflow-wrap: anywhere; }
.completion-view .handoff-because { max-width: 60ch; margin: 0; color: var(--proseid-copy); font-size: 13.5px; line-height: 1.55; }
.handoff-continue { flex: 0 0 auto; }
`;
