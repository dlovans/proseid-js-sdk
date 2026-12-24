import { adoptStyles } from '../../stylesheet.js';
import { copyLanguage } from '../../i18n.js';
import { text } from '../dom.js';
import { focusHeading } from '../focus.js';

export function installStyles() {
	adoptStyles(this.shadow, { nonce: this.options.nonce });
}

export function renderLoading() {
	this.shadow.replaceChildren();
	this.installStyles();
	const shell = text('div', 'shell');
	const loading = text('p', 'sr-only', this.copy.journeyLoading);
	loading.setAttribute('role', 'status');
	const skeleton = text('div', 'skeleton');
	for (let i = 0; i < 6; i++) skeleton.append(text('div', 'skeleton-line'));
	const ledger = this.renderLedger('loading');
	if (ledger) shell.append(ledger);
	shell.append(loading, skeleton);
	this.shadow.append(shell);
}

export function renderForm() {
	this.shadow.replaceChildren();
	this.installStyles();
	const shell = text('section', 'shell');
	shell.setAttribute('aria-label', this.manifest.step.title);
	const head = text('header', 'head');
	const brands = text('div', 'brands');
	brands.append(this.brand(this.manifest.publisher));
	const respondentTools = text('div', 'respondent-tools');
	respondentTools.append(this.renderLanguageSelector());
	const proseidBrand = this.proseidBrand();
	if (proseidBrand) respondentTools.append(proseidBrand);
	brands.append(respondentTools);
	head.append(brands, text('h1', '', this.manifest.step.title));
	if (this.manifest.step.description) head.append(text('p', 'description', this.manifest.step.description));
	const schemaDetails = this.renderSchemaDetails();
	if (schemaDetails) head.append(schemaDetails);
	this.statusNode = text('div', 'status');
	this.statusNode.dataset.state = 'idle';
	this.statusNode.append(text('span', 'status-dot'), text('span', 'status-copy', this.copy.idle));
	head.append(this.statusNode);
	this.settledState = 'idle';
	this.liveNode = text('p', 'sr-only');
	this.liveNode.setAttribute('role', 'status');
	head.append(this.liveNode);

	const body = text('div', 'body');
	this.formError = text('div', 'form-error');
	this.formError.setAttribute('role', 'alert');
	this.formError.hidden = true;
	this.formNode = document.createElement('form');
	this.formNode.noValidate = true;
	this.formNode.addEventListener('submit', (event) => this.submit(event));
	this.fieldList = text('div', 'fields');
	for (const [name, definition] of Object.entries(this.manifest.schema?.definitions || {})) {
		if (definition?.readonly === true) continue;
		this.fieldList.append(this.renderField(name, definition));
	}
	this.submitButton = text('button', 'submit', this.options.submitLabel || this.defaultSubmitLabel());
	this.submitButton.type = 'submit';
	this.submitButton.disabled = true;
	this.validationNavigator = this.renderValidationNavigator();
	if (this.experience === 'guided_assessment') this.formNode.append(this.renderGuided());
	else if (this.experience === 'determination') this.formNode.append(this.renderDetermination());
	else if (this.experience === 'checklist') this.formNode.append(this.renderChecklist());
	else this.formNode.append(this.fieldList, this.renderActions({ standardForm: true }));
	body.append(this.formError, this.formNode);
	this.progressNode = this.renderLedger();
	this.progressFill = this.progressNode?.querySelector('.ledger-fill') || null;
	if (this.progressNode) {
		this.progressNode.setAttribute('role', 'progressbar');
		this.progressNode.setAttribute('aria-label', this.copy.answerProgress);
		this.progressNode.setAttribute('aria-valuemin', '0');
		this.progressNode.setAttribute('aria-valuemax', '100');
		shell.append(this.progressNode);
	}
	shell.append(head, body);
	this.markPolicyLanguage(shell);
	this.shadow.append(shell);
	this.updateAnswerProgress();
	this.updateValidationNavigator();
}

/** The Policy's own words: its titles, questions, choices and notes. */
const POLICY_TEXT = 'h1, .description, .schema-title, .schema-summary, .label, legend, .boolean-copy, .check-copy, .info-popover, .field-message, .hint:not(.format-hint), select.control option:not([value=""])';

/**
 * The renderer's own copy follows the respondent's language, but a Policy is written in one. When
 * they differ, mark the Policy's words, so a screen reader reads each with the right voice.
 */
export function markPolicyLanguage(root) {
	const language = String(this.manifest.step?.language || '').trim();
	if (!language || copyLanguage(this.locale) === language.toLowerCase().split('-')[0]) return;
	for (const node of root.querySelectorAll(POLICY_TEXT)) node.setAttribute('lang', language);
	for (const badge of root.querySelectorAll('.required')) badge.setAttribute('lang', copyLanguage(this.locale));
}

/** Focus the heading of the screen now shown, for a host that moved the respondent here. */
export function focus() {
	focusHeading(this.shadow.querySelector('h1'));
}
