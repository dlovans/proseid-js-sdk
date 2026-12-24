import { safeLogoUrl } from '../../presentation.js';
import { text } from '../dom.js';
import { icon } from '../../icons.js';

export function brand(publisher) {
	const wrap = text('div', 'brand');
	const organization = text('a', 'brand-organization');
	organization.href = this.registryUrl(`/registry/${encodeURIComponent(publisher.slug)}`);
	organization.target = '_blank';
	organization.rel = 'noopener noreferrer';
	organization.setAttribute('aria-label', this.copy.registryPage(`${publisher.name} @${publisher.slug}`));
	const customLogo = safeLogoUrl(this.options.branding?.logoUrl);
	const logo = customLogo || safeLogoUrl(publisher.logo);
	if (logo) {
		const img = document.createElement('img');
		img.src = logo;
		img.alt = this.options.branding?.logoAlt || `${publisher.name} logo`;
		organization.append(img);
	} else {
		organization.append(text('span', 'brand-fallback', publisher.name.slice(0, 2).toUpperCase()));
	}
	const copy = text('div', 'brand-copy');
	copy.append(text('div', 'brand-name', publisher.name));
	copy.append(text('div', 'brand-note', `@${publisher.slug}`));
	organization.append(copy);
	wrap.append(organization);
	const author = this.manifest.author;
	if (author?.username) {
		const authorLink = text('a', 'brand-author', `@${author.username}`);
		authorLink.href = this.registryUrl(`/registry/publishers/${encodeURIComponent(author.username)}`);
		authorLink.target = '_blank';
		authorLink.rel = 'noopener noreferrer';
		if (author.verified) {
			const verified = icon('verified', 'icon author-verified');
			verified.removeAttribute('aria-hidden');
			verified.setAttribute('role', 'img');
			verified.setAttribute('aria-label', this.copy.verifiedProfessional);
			verified.title = this.copy.verifiedProfessional;
			authorLink.append(verified);
		}
		wrap.append(authorLink);
	}
	return wrap;
}

export function registryUrl(path) {
	const base = safeLogoUrl(this.manifest?.branding?.proseid?.url) || 'https://proseid.com/';
	return new URL(path, base).href;
}

export function proseidBrand() {
	if (this.attribution === 'hidden') return null;
	const link = text('a', `proseid-brand${this.attribution === 'compact' ? ' compact' : ''}`);
	link.href = safeLogoUrl(this.manifest.branding?.proseid?.url) || 'https://proseid.com/';
	link.target = '_blank';
	link.rel = 'noopener noreferrer';
	link.setAttribute('aria-label', `${this.copy.verifiedBy} ProseID`);
	if (this.attribution === 'full') link.append(text('span', 'proseid-brand-label', this.copy.verifiedBy));
	link.append(icon('frame'), text('span', 'proseid-brand-name', 'ProseID'));
	return link;
}
