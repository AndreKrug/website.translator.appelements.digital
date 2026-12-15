export const locales = ["de", "en"] as const;

export type Locale = (typeof locales)[number];

/** Served without a path prefix ("/"); every other locale lives under "/<locale>/" */
export const defaultLocale: Locale = "de";

export const isLocale = (value: string | null | undefined): value is Locale =>
	!!value && (locales as readonly string[]).includes(value);

/** Open Graph locale per language */
export const ogLocales: Record<Locale, string> = { de: "de_DE", en: "en_US" };

/**
 * Path of a page in a locale. `path` is locale-independent and starts and ends with "/",
 * e.g. localePath("en", "/terms-of-service/") -> "/en/terms-of-service/".
 */
export const localePath = (locale: Locale, path: string) =>
	locale === defaultLocale ? path : `/${locale}${path}`;

/** Strips the locale prefix from a pathname: "/en/terms-of-service/" -> "/terms-of-service/" */
export const stripLocale = (pathname: string) => {
	const [, first, ...rest] = pathname.split("/");
	return isLocale(first) && first !== defaultLocale
		? `/${rest.join("/")}`
		: pathname;
};
