import type { Metadata } from "next";
import AppHero from "@/components/AppHero";
import FAQ from "@/components/FAQ";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Screenshots from "@/components/Screenshots";
import { fillRepo, screenshots, site } from "@/config";
import type { Locale } from "@/i18n/locales";
import { messages } from "@/i18n/messages";
import { localeUrl, pageMeta } from "@/seo";
import type { FAQItem } from "@/types";

export const homeMetadata = (locale: Locale): Metadata => {
	const { seo } = messages[locale];
	return pageMeta({
		locale,
		path: "/",
		title: seo.homeTitle,
		description: seo.homeDescription,
		keywords: seo.keywords,
	});
};

const author = {
	"@type": "Person",
	"@id": `${site.author.url}/#person`,
	name: site.author.name,
	url: site.author.url,
	sameAs: site.social.map(({ url }) => url),
};

// Built from the same messages as the visible page content.
// Add `downloadUrl` once the release repository is public.
const structuredData = (locale: Locale) => {
	const m = messages[locale];
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "SoftwareApplication",
				name: site.name,
				description: m.seo.homeDescription,
				url: localeUrl(locale, "/"),
				applicationCategory: "UtilitiesApplication",
				operatingSystem: "macOS 14+, Windows 10+",
				softwareVersion: site.version,
				datePublished: site.releaseDate,
				inLanguage: locale,
				license: "https://www.apache.org/licenses/LICENSE-2.0",
				image: `${site.url}${site.logo}`,
				screenshot: screenshots.map(({ src }) => `${site.url}${src}`),
				offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
				author,
				featureList: m.features.items.map(({ title }) => title),
			},
			{
				"@type": "FAQPage",
				inLanguage: locale,
				mainEntity: (m.faq.items as FAQItem[]).map(({ question, answer }) => ({
					"@type": "Question",
					name: fillRepo(question),
					acceptedAnswer: { "@type": "Answer", text: fillRepo(answer) },
				})),
			},
		],
	};
};

const HomePage = ({ locale }: { locale: Locale }) => (
	<main className="container mx-auto px-3 md:px-6">
		<script
			type="application/ld+json"
			// Escape "<" so the JSON cannot close the script tag
			dangerouslySetInnerHTML={{
				__html: JSON.stringify(structuredData(locale)).replace(/</g, "\\u003c"),
			}}
		/>
		<AppHero
			title={site.name}
			logo={site.icon}
			downloads={site.downloads}
			version={site.version}
			releaseDate={site.releaseDate}
		/>
		<section id="screenshots" className="mb-16 scroll-mt-8 md:mb-24">
			<Screenshots images={screenshots} />
		</section>
		<section id="features" className="mb-16 scroll-mt-8 md:mb-24">
			<Features />
		</section>
		<section id="pricing" className="mb-16 scroll-mt-8 md:mb-24">
			<Pricing />
		</section>
		<section id="faq" className="mb-16 scroll-mt-8 md:mb-24">
			<FAQ />
		</section>
	</main>
);

export default HomePage;
