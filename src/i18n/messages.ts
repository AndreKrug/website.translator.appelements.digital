import de from "@/messages/de.json";
import en from "@/messages/en.json";
import type { Locale } from "./locales";

export const messages = { de, en } satisfies Record<Locale, typeof de>;
