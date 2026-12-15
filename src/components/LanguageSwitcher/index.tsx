"use client";

import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { FiGlobe } from "react-icons/fi";
import { useLocaleSwitcher } from "@/i18n/LocaleProvider";
import { localePath, locales, stripLocale } from "@/i18n/locales";
import { isRoute } from "@/routes";

/**
 * Plain links instead of a select, so search engines can follow them from one
 * language to the other. Each link points to the same page in the other language;
 * pages that exist in only one form (the 404 page) link to the home page.
 */
const LanguageSwitcher = () => {
	const t = useTranslations("languageSwitcher");
	const { locale } = useLocaleSwitcher();
	const pathname = usePathname() ?? "/";
	const path = stripLocale(pathname.endsWith("/") ? pathname : `${pathname}/`);
	const target = isRoute(path) ? path : "/";

	return (
		<nav
			aria-label={t("srLabel")}
			className="inline-flex items-center gap-0.5 rounded-xl border border-gray-200 bg-gray-100/60 p-1 dark:border-white/10 dark:bg-white/4"
		>
			<FiGlobe
				aria-hidden="true"
				className="mx-1.5 h-3.5 w-3.5 shrink-0 text-gray-500 dark:text-white/40"
			/>
			{locales.map((code) =>
				code === locale ? (
					<span
						key={code}
						aria-current="page"
						className="rounded-lg bg-white px-2.5 py-1.5 text-xs font-medium text-gray-900 shadow-sm shadow-black/8 dark:bg-white/10 dark:text-white"
					>
						{t(code)}
					</span>
				) : (
					<a
						key={code}
						href={localePath(code, target)}
						hrefLang={code}
						lang={code}
						className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-gray-500 transition-colors hover:text-gray-700 dark:text-white/40 dark:hover:text-white/70"
					>
						{t(code)}
					</a>
				),
			)}
		</nav>
	);
};

export default LanguageSwitcher;
