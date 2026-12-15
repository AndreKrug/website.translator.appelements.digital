import type { MetadataRoute } from "next";
import { locales } from "@/i18n/locales";
import { routes } from "@/routes";
import { languageAlternates, localeUrl } from "@/seo";

export const dynamic = "force-static";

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
