import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";
import RootShell, { baseMetadata } from "@/components/RootShell";

// Unmatched URLs of both languages land here, because each language has its own
// root layout. The page is German, the default language.
export const metadata: Metadata = {
	...baseMetadata,
	title: "Seite nicht gefunden — LLM-Translator",
	description: "Diese Seite existiert nicht oder wurde verschoben.",
};

export default function GlobalNotFound() {
	return (
		<RootShell locale="de">
			<NotFoundContent />
		</RootShell>
	);
}
