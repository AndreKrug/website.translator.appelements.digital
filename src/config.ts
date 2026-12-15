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
	description:
		"Open-Source KI-Übersetzer für Mac und Windows: lokal mit Ollama oder integriertem LLM offline übersetzen, oder OpenAI und OpenRouter nutzen. Kostenlos.",
	logo: "/AppIcon.png",
	keywords: [
		"KI-Übersetzer",
		"LLM-Übersetzer",
		"Ollama",
		"lokales LLM",
		"Offline-Übersetzer",
		"Open Source",
		"macOS",
		"Windows",
	],
	repository,
	downloads: {
		macos: `${repository.url}/releases/download/v${version}/translator-macos.dmg`,
		windows: `${repository.url}/releases/download/v${version}/translator-windows-setup-${version}.exe`,
	},
	version,
	releaseDate: "November 04, 2026",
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
	{ src: "/assets/screenshots/standard-translator.png", caption: "standard" },
	{ src: "/assets/screenshots/chat-translator.png", caption: "chat" },
	{ src: "/assets/screenshots/local-llm.png", caption: "local" },
];
