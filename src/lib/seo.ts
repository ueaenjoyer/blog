export const PERSON_ID = 'https://blog.ionchino.lat/#john-cueva';
export const SITE_URL = 'https://blog.ionchino.lat';

export const PERSON = {
	'@type': 'Person',
	'@id': PERSON_ID,
	name: 'John Cueva',
	alternateName: ['John Paul Cueva Martínez', 'John Paul Cueva', 'jcueva', 'johncuevadev'],
	url: SITE_URL + '/',
	image: SITE_URL + '/favicon.svg',
	jobTitle: 'Desarrollador web e IA local',
	description:
		'Desarrollador en El Coca, Orellana. Escribo sobre desarrollo web, IA local, agentes documentales y herramientas open source.',
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'Puerto Francisco de Orellana (El Coca)',
		addressRegion: 'Orellana',
		addressCountry: 'EC',
	},
	areaServed: ['El Coca', 'Orellana', 'Ecuador'],
	alumniOf: {
		'@type': 'CollegeOrUniversity',
		name: 'Universidad Estatal Amazónica',
	},
	sameAs: [
		'https://github.com/ueaenjoyer',
		'https://www.linkedin.com/in/johncuevadev/',
	],
	knowsAbout: [
		'Desarrollo web',
		'Astro',
		'Python',
		'FastAPI',
		'IA local',
		'Cloudflare Workers AI',
		'Agentes documentales',
		'Huella de carbono',
		'PWA',
		'Educación',
	],
} as const;

export function websiteJsonLd() {
	return {
		'@context': 'https://schema.org',
		'@graph': [
			PERSON,
			{
				'@type': 'WebSite',
				'@id': SITE_URL + '/#website',
				url: SITE_URL + '/',
				name: 'John Cueva',
				description:
					'Blog personal de John Cueva: desarrollo web, IA local, agentes documentales y herramientas open source desde El Coca, Ecuador.',
				inLanguage: 'es-EC',
				author: { '@id': PERSON_ID },
				publisher: { '@id': PERSON_ID },
			},
		],
	};
}

export function blogPostingJsonLd(input: {
	title: string;
	description: string;
	pathname: string;
	imageSrc?: string;
	imageAlt?: string;
	publishedTime?: Date;
	modifiedTime?: Date;
	lang: string;
}) {
	const url = new URL(input.pathname, SITE_URL).toString();
	return {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'BlogPosting',
				'@id': url + '#article',
				headline: input.title,
				description: input.description,
				url,
				mainEntityOfPage: { '@type': 'WebPage', '@id': url },
				inLanguage: input.lang,
				datePublished: input.publishedTime?.toISOString(),
				dateModified: (input.modifiedTime ?? input.publishedTime)?.toISOString(),
				author: { '@id': PERSON_ID },
				publisher: { '@id': PERSON_ID },
				...(input.imageSrc
					? {
							image: {
								'@type': 'ImageObject',
								url: new URL(input.imageSrc, SITE_URL).toString(),
								caption: input.imageAlt,
							},
						}
					: {}),
			},
			{
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'John Cueva', item: SITE_URL + '/' },
					{ '@type': 'ListItem', position: 2, name: 'Blog', item: SITE_URL + '/blog/' },
					{ '@type': 'ListItem', position: 3, name: input.title, item: url },
				],
			},
		],
	};
}
