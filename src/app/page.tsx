import type { Metadata } from "next";
import AppHero from "@/components/AppHero";
import FAQ from "@/components/FAQ";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import Screenshots from "@/components/Screenshots";
import { screenshots, site } from "@/config";

export const metadata: Metadata = {
	title: {
		absolute:
			"KI-Übersetzer für Mac & Windows, lokal mit Ollama oder integriertem LLM – LLM-Translator",
	},
	alternates: { canonical: "/" },
};

export default function HomePage() {
	return (
		<main className="container mx-auto px-3 md:px-6">
			<AppHero
				title={site.name}
				logo={site.logo}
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
}
