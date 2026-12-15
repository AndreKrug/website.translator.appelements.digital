"use client";

import { type AbstractIntlMessages, NextIntlClientProvider } from "next-intl";
import { createContext, useContext, useMemo } from "react";
import type { Locale } from "./locales";
import type { messages as allMessages } from "./messages";

interface LocaleContextValue {
	locale: Locale;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export const useLocaleSwitcher = () => {
	const ctx = useContext(LocaleContext);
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
 * language has its own crawlable URL. LanguageSwitcher links between them.
 */
const LocaleProvider = ({
	locale,
	messages,
	children,
}: LocaleProviderProps) => {
	const value = useMemo(() => ({ locale }), [locale]);

	return (
		<LocaleContext.Provider value={value}>
			<NextIntlClientProvider
				locale={locale}
				// Arrays (FAQ, features) are read with `t.raw`, which the message type does not model
				messages={messages as unknown as AbstractIntlMessages}
				timeZone="UTC"
			>
				{children}
			</NextIntlClientProvider>
		</LocaleContext.Provider>
	);
};

export default LocaleProvider;
