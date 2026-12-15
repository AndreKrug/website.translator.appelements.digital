import type { MetadataRoute } from "next";
import { locales } from "@/i18n/locales";
import { languageAlternates, localeUrl } from "@/seo";

export const dynamic = "force-static";

const routes: { path: string; priority: number }[] = [
	{ path: "/", priority: 1 },
	{ path: "/terms-of-service/", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
	// Static export: the build date is the date the content was last published
	const lastModified = new Date();
	return routes.flatMap(({ path, priority }) =>
		locales.map((locale) => ({
			url: localeUrl(locale, path),
			lastModified,
			priority,
			// Every URL lists all languages including itself, plus x-default
			alternates: { languages: languageAlternates(path) },
		})),
	);
}
