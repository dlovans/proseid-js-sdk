import { localConstraintIssue } from './local-constraints.js';

export function localValidationIssues(names, { includeRequired = false } = {}) {
	const selected = names ? new Set(names) : null;
	const issues = [];
	for (const [name, field] of this.fields) {
		if (selected && !selected.has(name)) continue;
		if (field.engineVisible === false) continue;
		const issue = localConstraintIssue(name, field.definition, this.values[name], { includeRequired });
		if (issue) issues.push(issue);
	}
	return issues;
}

export function renderLocalIssues(names, issues = this.localValidationIssues(names)) {
	const selected = new Set(names || []);
	const others = (list) => list.filter((issue) => !selected.has(issue?.field_id));
	// The other answers keep what they show: the server's last word where there is one, and the
	// local rules otherwise (no server check runs on mount, so after Submit these name every missing
	// answer). Server issues come later, so they win for an answer both speak about.
	const local = others(this.localValidationIssues(null, { includeRequired: this.submittedAttempted }));
	const server = others(this.lastValidation?.issues || []);
	this.renderIssues([...local, ...server, ...issues]);
}
