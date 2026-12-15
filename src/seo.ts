import type { Metadata } from "next";
import { site } from "@/config";
import {
	defaultLocale,
	type Locale,
	localePath,
	locales,
	ogLocales,
} from "@/i18n/locales";

/** Absolute URL of a locale-independent path in a locale */
export const localeUrl = (locale: Locale, path: string) =>
	`${site.url}${localePath(locale, path)}`;

/** hreflang alternates of a path, including the page itself and x-default */
export const languageAlternates = (path: string) => ({
	...Object.fromEntries(locales.map((l) => [l, localeUrl(l, path)])),
	"x-default": localeUrl(defaultLocale, path),
});

interface PageMeta {
	locale: Locale;
	/** Locale-independent path with trailing slash, e.g. "/" or "/terms-of-service/" */
	path: string;
	/** Full title as shown in the browser and in search results */
	title: string;
	description: string;
	keywords?: string[];
}

/**
 * Complete metadata for one page: title, description, canonical, hreflang,
 * Open Graph and Twitter. Next.js replaces `openGraph` and `twitter` instead of
 * merging them with the layout, so image, locale and site name are always set here.
 */
export const pageMeta = ({
	locale,
	path,
	title,
	description,
	keywords,
}: PageMeta): Metadata => {
	const url = localeUrl(locale, path);
	return {
		title: { absolute: title },
		description,
		...(keywords && { keywords }),
		alternates: { canonical: url, languages: languageAlternates(path) },
		openGraph: {
			type: "website",
			url,
			siteName: site.name,
			title,
			description,
			locale: ogLocales[locale],
			alternateLocale: locales
				.filter((l) => l !== locale)
				.map((l) => ogLocales[l]),
			images: [{ url: "/og.png", width: 1200, height: 630, alt: site.name }],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: ["/og.png"],
		},
	};
};
