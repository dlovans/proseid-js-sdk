/** Journey screens around the Policy steps (mountJourney). Appended after the renderer styles. */
export const journeyStyles = `
.journey { display: grid; gap: 12px; min-width: 0; }
.journey-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 0 2px; color: var(--proseid-muted); font-size: 11px; }
.journey-bar b { margin-right: auto; overflow: hidden; color: var(--proseid-ink); font-size: 12px; font-weight: 700; text-overflow: ellipsis; white-space: nowrap; }
.journey-count { color: var(--proseid-success); font-weight: 650; }
.journey-card .body { display: grid; gap: 14px; padding: 4px var(--proseid-body-pad) var(--proseid-body-pad); }
.journey-card h1 { margin: 0; font: 500 26px/1.12 Georgia, serif; letter-spacing: -.02em; }
.journey-card .description, .journey-body { max-width: 62ch; margin: 0; color: var(--proseid-copy); font-size: 13px; line-height: 1.6; white-space: pre-line; }
.journey-facts { display: grid; gap: 6px; margin: 0; padding: 0; color: var(--proseid-copy); font-size: 12px; list-style: none; }
.journey-facts li::before { content: "✓"; margin-right: 8px; color: var(--proseid-success); font-weight: 700; }
.journey-actions { display: flex; flex-wrap: wrap; gap: 9px; margin-top: 4px; }
.journey-actions a.submit { text-decoration: none; }
.journey-choices { display: grid; gap: 8px; }
.journey-choice { display: flex; min-height: 48px; align-items: center; justify-content: space-between; gap: 12px; border: 1px solid var(--proseid-rule); border-radius: var(--proseid-control-radius); background: var(--proseid-surface); padding: 12px 14px; color: var(--proseid-ink); font-size: 13px; font-weight: 600; text-align: left; cursor: pointer; transition: border-color .15s ease, transform .15s ease; }
.journey-choice::after { content: "→"; color: var(--proseid-muted); }
.journey-choice:hover:not(:disabled) { border-color: var(--proseid-accent); transform: translateY(-1px); }
.journey-choice:focus-visible { outline: 2px solid var(--proseid-accent); outline-offset: 2px; }
.journey-choice:disabled { cursor: progress; opacity: .6; }
.journey-note { margin: 0; color: var(--proseid-muted); font-size: 11px; }
.journey-error { margin: 0; color: var(--proseid-accent-ink); font-size: 12px; }
.journey-records { display: grid; gap: 8px; border-top: 1px solid var(--proseid-rule); padding-top: 14px; }
.journey-records h2 { margin: 0; color: var(--proseid-muted); font-size: 10px; font-weight: 750; letter-spacing: .08em; text-transform: uppercase; }
.journey-records ul { display: grid; gap: 5px; margin: 0; padding: 0; list-style: none; font-size: 12px; }
.journey-records li::before { content: "✓"; margin-right: 8px; color: var(--proseid-success); font-weight: 700; }
.journey-state { display: grid; justify-items: start; gap: 10px; }
.journey-next { display: flex; justify-content: flex-end; }
`;
