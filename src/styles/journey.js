/** Journey screens around the Policy steps (mountJourney). Appended after the renderer styles. */
export const journeyStyles = `
.journey { display: grid; gap: 12px; min-width: 0; }
.journey-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 0 2px; color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; }
.journey-bar b { margin-right: auto; overflow: hidden; color: var(--proseid-ink); font: 500 13px/1.3 var(--proseid-font); letter-spacing: 0; text-overflow: ellipsis; text-transform: none; white-space: nowrap; }
.journey-count { color: var(--proseid-success); }
.journey-card .brands { margin-bottom: 0; }
.journey-card .body { display: grid; gap: 14px; padding: calc(var(--proseid-body-pad) - 2px) var(--proseid-body-pad) var(--proseid-body-pad); }
.journey-card h1 { margin: 0; font: 500 clamp(24px, 4.5vw, 32px)/1.08 var(--proseid-display-font); letter-spacing: -.035em; text-wrap: balance; }
.journey-card .description, .journey-body { max-width: 62ch; margin: 0; color: var(--proseid-copy); font-size: 14px; line-height: 1.6; text-wrap: pretty; white-space: pre-line; }
.journey-facts { display: grid; gap: 6px; margin: 0; padding: 0; color: var(--proseid-muted); font: 500 11px/1.4 var(--proseid-mono-font); list-style: none; }
.journey-facts li, .journey-records li { position: relative; padding-left: 16px; }
.journey-facts li::before, .journey-records li::before { position: absolute; top: .5em; left: 0; width: 6px; height: 6px; background: var(--proseid-success); content: ''; }
.journey-actions { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 4px; }
.journey-actions a.submit { text-decoration: none; }
.journey-choices { display: grid; gap: 8px; }
.journey-choice { display: flex; min-height: 52px; align-items: center; justify-content: space-between; gap: 12px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); padding: 12px 16px; color: var(--proseid-ink); font-size: 14px; font-weight: 500; text-align: left; cursor: pointer; transition: border-color .16s ease, box-shadow .16s ease; }
.journey-choice::after { width: 7px; height: 7px; flex: 0 0 7px; margin-right: 3px; border-top: 1.5px solid var(--proseid-muted); border-right: 1.5px solid var(--proseid-muted); content: ''; transform: rotate(45deg); transition: transform .16s var(--proseid-ease), border-color .16s ease; }
.journey-choice:hover:not(:disabled) { border-color: color-mix(in srgb, var(--proseid-ink) 30%, var(--proseid-rule)); box-shadow: inset 2px 0 var(--proseid-accent); }
:host([data-proseid-shape="capsule"]) .journey-choice:hover:not(:disabled) { box-shadow: none; }
.journey-choice:hover:not(:disabled)::after { border-color: var(--proseid-ink); transform: translateX(2px) rotate(45deg); }
.journey-choice:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.journey-choice:disabled { cursor: progress; opacity: .6; }
.journey-note { margin: 0; color: var(--proseid-muted); font-size: 12px; }
.journey-error { margin: 0; color: var(--proseid-accent-ink); font-size: 13px; }
.journey-records { display: grid; gap: 8px; border-top: 1px solid var(--proseid-rule); padding-top: 14px; }
.journey-records h2 { margin: 0; color: var(--proseid-muted); font: 500 10px/1.4 var(--proseid-mono-font); letter-spacing: .05em; text-transform: uppercase; font-weight: 500; }
.journey-records ul { display: grid; gap: 6px; margin: 0; padding: 0; color: var(--proseid-copy); list-style: none; font-size: 13px; }
.journey-state { display: grid; justify-items: start; gap: 10px; }
.journey-next { display: flex; justify-content: flex-end; }
`;
