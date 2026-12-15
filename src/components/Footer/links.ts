import type { Locale } from "@/i18n/locales";

export const NAV_LINKS = [
	{ key: "features", href: "#features" },
	{ key: "screenshots", href: "#screenshots" },
	{ key: "faq", href: "#faq" },
] as const;

/** Privacy policy, imprint and contact live on appelements.digital and open in a new tab */
export const LEGAL_LINKS: {
	key: "privacyPolicy" | "termsOfService" | "imprint" | "contact";
	href: Record<Locale, string>;
	external?: boolean;
}[] = [
	{
		key: "privacyPolicy",
		href: {
			de: "https://appelements.digital/de/datenschutz/",
			en: "https://appelements.digital/privacy/",
		},
		external: true,
	},
	{
		key: "termsOfService",
		href: { de: "/terms-of-service/", en: "/en/terms-of-service/" },
	},
	{
		key: "imprint",
		href: {
			de: "https://appelements.digital/de/impressum/",
			en: "https://appelements.digital/imprint/",
		},
		external: true,
	},
	{
		key: "contact",
		href: {
			de: "https://appelements.digital/de/contact/",
			en: "https://appelements.digital/contact/",
		},
		external: true,
	},
];

export const fade = (delay = 0) => ({
	initial: { opacity: 0, y: 16 },
	whileInView: { opacity: 1, y: 0 },
	viewport: { once: true },
	transition: { duration: 0.5, delay },
});
