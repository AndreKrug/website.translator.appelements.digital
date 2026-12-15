import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import MarkdownLayout from "@/components/Markdown";
import { parseMarkdown } from "@/components/Markdown/parseMarkdown";
import { site } from "@/config";
import type { Locale } from "@/i18n/locales";
import { messages } from "@/i18n/messages";
import { pageMeta } from "@/seo";

export const termsMetadata = (locale: Locale): Metadata => {
	const { seo } = messages[locale];
	return pageMeta({
		locale,
		path: "/terms-of-service/",
		title: `${seo.termsTitle} — ${site.name}`,
		description: seo.termsDescription,
	});
};

const TermsPage = async ({ locale }: { locale: Locale }) => {
	const raw = fs
		.readFileSync(
			path.join(process.cwd(), `src/content/terms.${locale}.md`),
			"utf-8",
		)
		// Title and date come from the page header
		.replace(/^#[^\n]+\n+\*\*[^\n]+\n+/, "");
	const html = String(await parseMarkdown(raw));
	const { seo } = messages[locale];

	return (
		<main className="px-4 pb-8 pt-8 md:px-6 md:pt-12">
			<div className="mx-auto max-w-375">
				<Breadcrumbs items={[{ labelKey: "legal.termsOfServiceTitle" }]} />
				<MarkdownLayout
					content={{ html, raw }}
					title={seo.termsTitle}
					lastUpdated={seo.lastUpdated}
				/>
			</div>
		</main>
	);
};

export default TermsPage;
