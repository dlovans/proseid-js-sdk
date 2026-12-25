import { safeLogoUrl } from '../../presentation.js';
import { text } from '../dom.js';
import { icon } from '../../icons.js';

/**
 * A name in the brand line: a link when the server gives it a public page (`profileUrl`), otherwise
 * the same text without a link.
 */
function profile(tag, className, value, profileUrl) {
	const href = safeLogoUrl(profileUrl);
	if (!href) return text(tag, className, value);
	const link = text('a', className, value);
	link.href = href;
	link.target = '_blank';
	link.rel = 'noopener noreferrer';
	return link;
}

export function brand(publisher) {
	const wrap = text('div', 'brand');
	const organization = profile('div', 'brand-organization', undefined, publisher.profileUrl);
	if (organization.href) organization.setAttribute('aria-label', this.copy.registryPage(`${publisher.name} @${publisher.slug}`));
	const customLogo = safeLogoUrl(this.options.branding?.logoUrl);
	const logo = customLogo || safeLogoUrl(publisher.logo);
	if (logo) {
		const img = document.createElement('img');
		img.src = logo;
		img.alt = this.options.branding?.logoAlt || `${publisher.name} logo`;
		organization.append(img);
	} else {
		const initials = text('span', 'brand-fallback', publisher.name.slice(0, 2).toUpperCase());
		initials.setAttribute('aria-hidden', 'true');
		organization.append(initials);
	}
	const copy = text('div', 'brand-copy');
	copy.append(text('div', 'brand-name', publisher.name));
	copy.append(text('div', 'brand-note', `@${publisher.slug}`));
	organization.append(copy);
	wrap.append(organization);
	const author = this.manifest.author;
	if (author?.username) {
		const handle = profile('div', 'brand-author', `@${author.username}`, author.profileUrl);
		if (author.verified) {
			const verified = icon('verified', 'icon author-verified');
			verified.removeAttribute('aria-hidden');
			verified.setAttribute('role', 'img');
			verified.setAttribute('aria-label', this.copy.verifiedProfessional);
			verified.title = this.copy.verifiedProfessional;
			handle.append(verified);
		}
		wrap.append(handle);
	}
	return wrap;
}

export function proseidBrand() {
	if (this.attribution === 'hidden') return null;
	const link = text('a', `proseid-brand${this.attribution === 'compact' ? ' compact' : ''}`);
	link.href = safeLogoUrl(this.manifest.branding?.proseid?.url) || 'https://proseid.com/';
	link.target = '_blank';
	link.rel = 'noopener noreferrer';
	link.setAttribute('aria-label', `${this.copy.verifiedBy} ProseID`);
	// The space keeps the two words apart for assistive technology; the layout doesn't show it.
	if (this.attribution === 'full') link.append(text('span', 'proseid-brand-label', this.copy.verifiedBy), ' ');
	link.append(icon('frame'), text('span', 'proseid-brand-name', 'ProseID'));
	return link;
}
