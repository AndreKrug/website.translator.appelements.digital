import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";
import { site } from "@/config";
import LocaleProvider from "@/i18n/LocaleProvider";
import type { Locale } from "@/i18n/locales";
import { messages } from "@/i18n/messages";
import "@/app/globals.css";

const spaceGrotesk = Space_Grotesk({
	subsets: ["latin", "latin-ext"],
	display: "swap",
	fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
	variable: "--font-space-grotesk",
});

/** Metadata shared by every page; pages add title, description, canonical and hreflang */
export const baseMetadata: Metadata = {
	metadataBase: new URL(site.url),
	icons: {
		icon: { url: "/favicon.ico", type: "image/x-icon" },
		apple: "/favicon.ico",
	},
};

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f9fafb" },
		{ media: "(prefers-color-scheme: dark)", color: "#060606" },
	],
};

const themeScript = `(function(){
  var t=localStorage.getItem('theme')||'system';
  var r=document.documentElement;
  r.classList.remove('light','dark');
  if(t==='system'){
    r.classList.add(window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
  }else{
    r.classList.add(t);
  }
  if(!localStorage.getItem('theme'))localStorage.setItem('theme','system');
})();`;

interface RootShellProps {
	locale: Locale;
	children: React.ReactNode;
	/** Without footer and back-to-top button, e.g. for the 404 page */
	bare?: boolean;
}

/** `<html>` and `<body>` of a root layout; each language has its own root layout */
const RootShell = ({ locale, children, bare = false }: RootShellProps) => (
	<html
		lang={locale}
		className={spaceGrotesk.variable}
		suppressHydrationWarning
	>
		{/* biome-ignore lint/style/noHeadElement: this is the document of the App Router root layouts, not a Pages Router page */}
		<head>
			<script dangerouslySetInnerHTML={{ __html: themeScript }} />
		</head>
		<body
			suppressHydrationWarning
			className="overflow-x-clip bg-gray-50 text-gray-900 dark:bg-[#060606] dark:text-white"
		>
			<LocaleProvider locale={locale} messages={messages[locale]}>
				<div className="mx-auto max-w-375">
					{children}
					{!bare && <Footer name={site.name} logo={site.icon} />}
				</div>
				{!bare && <BackToTop />}
			</LocaleProvider>
		</body>
	</html>
);

export default RootShell;
