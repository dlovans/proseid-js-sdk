/** What to enter instead, for the rules a respondent can read off: a range, a length or a format. */
const correction = (rule, limit, copy) => ({
	date: () => copy.dateInvalid,
	number: () => copy.numberInvalid,
	email: () => copy.emailInvalid,
	atLeast: () => copy.atLeast(limit),
	atMost: () => copy.atMost(limit),
	notBefore: () => copy.notBefore(limit),
	notAfter: () => copy.notAfter(limit),
	minLength: () => copy.minLength(limit),
	maxLength: () => copy.maxLength(limit)
})[rule]?.();

/**
 * One problem in the respondent's words. `broken` is this browser's own reading of the same answer:
 * the server names the rule in English without its limit, so the limit comes from there.
 */
export const friendlyIssue = (issue, label, copy, broken = null) => {
	const known = issue?.rule ? issue : broken?.kind === issue?.kind ? broken : null;
	const suggestion = known && correction(known.rule, known.limit, copy);
	if (suggestion) return suggestion;
	switch (issue?.kind) {
		case 'missing_required': return copy.required(label);
		case 'attestation_incomplete': return copy.confirm;
		case 'type_mismatch': return copy.format(label);
		case 'constraint_violation':
			if (/pattern/i.test(issue.message || '')) return copy.validValue;
			if (/too short|minimum .* character/i.test(issue.message || '')) return copy.tooShort;
			if (/too long|maximum .* character/i.test(issue.message || '')) return copy.tooLong;
			return issue.message || copy.checkValue;
		default: return issue?.message || copy.checkValue;
	}
};
