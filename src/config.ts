import type { Screenshot, SocialLink } from "@/types";

/**
 * Source code repository. Changing `url` (e.g. to Codeberg) updates the
 * download links and the pricing cards; Forgejo/Codeberg use the same
 * `/releases/download/<tag>/<file>` layout as GitHub.
 */
const repository = {
	host: "GitHub",
	url: "https://github.com/AndreKrug/app.translate",
};

/** Fills `{repoUrl}` / `{repoHost}` in message texts read via `t.raw()`, which skips ICU interpolation */
export const fillRepo = (text: string) =>
	text
		.replaceAll("{repoUrl}", repository.url)
		.replaceAll("{repoHost}", repository.host);

const version = "0.0.5";

export const site = {
	name: "LLM-Translator",
	url: "https://translator.appelements.digital",
	/** 512 px, used for the manifest and structured data */
	logo: "/AppIcon.png",
	/** 160 px, shown at up to 80 px in hero and footer */
	icon: "/AppIcon-160.webp",
	author: { name: "André Krug", url: "https://appelements.digital" },
	repository,
	downloads: {
		macos: `${repository.url}/releases/download/v${version}/translator-macos.dmg`,
		windows: `${repository.url}/releases/download/v${version}/translator-windows-setup-${version}.exe`,
	},
	version,
	/** ISO date, formatted per locale in the hero */
	releaseDate: "2026-11-04",
	social: [
		{
			url: "https://www.linkedin.com/in/andrekrug/",
			icon: "RiLinkedinFill",
			label: "LinkedIn",
		},
		{
			url: "https://github.com/AndreKrug",
			icon: "RiGithubFill",
			label: "GitHub",
		},
	] as SocialLink[],
} as const;

export const screenshots: Screenshot[] = [
	{
		src: "/assets/screenshots/standard-translator.webp",
		width: 1600,
		height: 1000,
		caption: "standard",
	},
	{
		src: "/assets/screenshots/chat-translator.webp",
		width: 1600,
		height: 1010,
		caption: "chat",
	},
	{
		src: "/assets/screenshots/local-llm.webp",
		width: 1600,
		height: 998,
		caption: "local",
	},
];
