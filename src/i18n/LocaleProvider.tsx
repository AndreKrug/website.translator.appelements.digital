"use client";

import { type AbstractIntlMessages, NextIntlClientProvider } from "next-intl";
import { createContext, useCallback, useContext, useMemo } from "react";
import { type Locale, localePath, stripLocale } from "./locales";
import type { messages as allMessages } from "./messages";

interface LocaleSwitcherContextValue {
	locale: Locale;
	/** Navigates to the same page in another locale */
	setLocale: (locale: Locale) => void;
}

const LocaleSwitcherContext = createContext<LocaleSwitcherContextValue | null>(
	null,
);

export const useLocaleSwitcher = () => {
	const ctx = useContext(LocaleSwitcherContext);
	if (!ctx) {
		throw new Error("useLocaleSwitcher must be used within LocaleProvider");
	}
	return ctx;
};

interface LocaleProviderProps {
	locale: Locale;
	messages: (typeof allMessages)[Locale];
	children: React.ReactNode;
}

/**
 * The locale comes from the route ("/" is German, "/en/" English), so every
 * language has its own crawlable URL. Switching languages is a navigation.
 */
const LocaleProvider = ({
	locale,
	messages,
	children,
}: LocaleProviderProps) => {
	const setLocale = useCallback(
		(next: Locale) => {
			if (next === locale) return;
			const { pathname, hash } = window.location;
			window.location.assign(localePath(next, stripLocale(pathname)) + hash);
		},
		[locale],
	);

	const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

	return (
		<LocaleSwitcherContext.Provider value={value}>
			<NextIntlClientProvider
				locale={locale}
				// Arrays (FAQ, features) are read with `t.raw`, which the message type does not model
				messages={messages as unknown as AbstractIntlMessages}
				timeZone="UTC"
			>
				{children}
			</NextIntlClientProvider>
		</LocaleSwitcherContext.Provider>
	);
};

export default LocaleProvider;
