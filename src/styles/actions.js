export const actionsStyles = `.actions { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 18px; margin-top: 28px; padding-top: 22px; border-top: 1px solid var(--proseid-rule); }
.action-meta { display: flex; min-width: 0; align-items: center; justify-content: flex-end; }
.standard-form-actions { grid-template-columns: minmax(0, 1fr); }
.standard-form-actions .submit { display: flex; width: 100%; align-items: center; justify-content: center; text-align: center; }
.privacy { display: flex; align-items: flex-start; gap: 8px; color: var(--proseid-muted); font-size: 12px; line-height: 1.55; }
.privacy svg { width: 14px; height: 14px; flex: 0 0 14px; margin-top: 2px; }
.submit { display: inline-flex; min-width: 132px; min-height: 46px; align-items: center; justify-content: center; gap: 10px; border: 1px solid var(--proseid-ink); border-radius: var(--proseid-button-radius); background: var(--proseid-ink); padding: 12px 20px; color: var(--proseid-surface); font: 600 11.5px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; cursor: pointer; transition: background .16s ease, border-color .16s ease, color .16s ease, opacity .16s ease; }
.submit:hover:not(:disabled) { border-color: var(--proseid-accent-fill); background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.submit:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.submit:disabled { cursor: not-allowed; opacity: .4; }
.submit[aria-busy="true"] { opacity: 1; }
.button-spinner { width: 14px; height: 14px; flex: 0 0 14px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: button-spin .7s linear infinite; }
.button-label { white-space: nowrap; }
.validation-navigator-slot { position: relative; z-index: 40; display: flex; height: 46px; min-width: 46px; flex: 0 0 auto; justify-content: flex-end; pointer-events: none; }
.validation-navigator { display: flex; width: fit-content; height: 46px; max-width: 100%; flex: 0 0 auto; align-items: stretch; border: 1px solid transparent; border-radius: var(--proseid-control-radius); background: transparent; box-shadow: none; pointer-events: auto; transition: border-color .18s ease, background .18s ease, box-shadow .22s ease; }
.validation-navigator[data-open="true"] { border-color: color-mix(in srgb, var(--proseid-ink) 13%, var(--proseid-rule)); background: color-mix(in srgb, var(--proseid-surface) 94%, transparent); box-shadow: 0 18px 42px -22px rgba(18, 20, 19, .66); backdrop-filter: blur(14px); }
.validation-orb { position: relative; z-index: 1; display: grid; width: 44px; height: 44px; flex: 0 0 44px; place-items: center; border: 0; border-radius: var(--proseid-button-radius); outline: 0; background: var(--proseid-ink); padding: 0; color: var(--proseid-surface); font: 600 12px/1 var(--proseid-mono-font); font-variant-numeric: tabular-nums; cursor: pointer; transition: border-radius .22s ease, filter .16s ease; }
.validation-orb-value { display: grid; grid-area: 1 / 1; place-items: center; }
.validation-orb-value .icon { width: 18px; height: 18px; }
.validation-orb:hover { filter: brightness(.94); }
.validation-navigator[data-open="true"] .validation-orb { border-radius: 0 var(--proseid-control-radius) var(--proseid-control-radius) 0; }
.validation-orb:focus-visible, .validation-jump:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }
.validation-navigator[data-state="needed"] .validation-orb, .validation-navigator[data-state="attention"] .validation-orb { background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.validation-navigator[data-state="ready"] .validation-orb { background: var(--proseid-success); color: var(--proseid-surface); }
.validation-navigator[data-state="checking"] .validation-orb::before { width: 16px; height: 16px; grid-area: 1 / 1; border: 2px solid color-mix(in srgb, var(--proseid-surface) 30%, transparent); border-top-color: var(--proseid-surface); border-radius: 50%; content: ''; animation: validation-spin .8s linear infinite; }
.validation-reveal { width: 0; min-width: 0; overflow: hidden; opacity: 0; pointer-events: none; transform: translateX(-8px); transition: width .34s cubic-bezier(.22, 1, .36, 1), opacity .18s ease, transform .34s cubic-bezier(.22, 1, .36, 1); }
.validation-navigator[data-open="true"] .validation-reveal { width: min(292px, calc(100cqw - 82px)); opacity: 1; transform: translateX(0); }
.validation-navigator[data-open="true"] .validation-reveal { pointer-events: auto; }
.validation-jump { display: grid; width: 100%; height: 44px; grid-template-columns: minmax(0, 1fr) 42px; align-items: stretch; border: 0; outline: 0; background: transparent; padding: 0; color: var(--proseid-ink); text-align: left; cursor: pointer; }
.validation-copy { display: grid; min-width: 0; align-content: center; gap: 2px; padding: 6px 12px 6px 13px; }
.validation-label, .validation-detail { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.validation-label { font-size: 12.5px; font-weight: 500; line-height: 1.2; }
.validation-detail { color: var(--proseid-muted); font: 500 9.5px/1.25 var(--proseid-mono-font); letter-spacing: .04em; text-transform: uppercase; }
.validation-arrow { display: grid; place-items: center; border-left: 1px solid var(--proseid-rule); color: var(--proseid-muted); }
.validation-arrow .icon { width: 16px; height: 16px; }
.validation-navigator[data-state="ready"] .validation-label, .validation-navigator[data-state="ready"] .validation-arrow { color: var(--proseid-success); }
@keyframes validation-spin { to { transform: rotate(360deg); } }
.eyebrow { color: var(--proseid-muted); font: 500 10.5px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.primary-action, .secondary-action { min-height: 44px; border-radius: var(--proseid-button-radius); padding: 11px 18px; font: 600 11px/1.3 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; white-space: nowrap; cursor: pointer; transition: background .16s ease, border-color .16s ease, color .16s ease; }
.primary-action { border: 1px solid var(--proseid-ink); background: var(--proseid-ink); color: var(--proseid-surface); }
.primary-action:hover:not(:disabled) { border-color: var(--proseid-accent-fill); background: var(--proseid-accent-fill); color: var(--proseid-submit-ink); }
.secondary-action { border: 1px solid color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); background: transparent; color: var(--proseid-ink); }
.secondary-action:hover:not(:disabled) { border-color: var(--proseid-ink); background: var(--proseid-ink); color: var(--proseid-surface); }
.primary-action:disabled, .secondary-action:disabled { cursor: not-allowed; opacity: .45; }
.primary-action:focus-visible, .secondary-action:focus-visible, .review-change:focus-visible, .boolean-choice button:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 3px; }

`;
