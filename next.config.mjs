/** @type {import("next").NextConfig} */
const config = {
	output: "export",
	images: { unoptimized: true },
	trailingSlash: true,
	reactStrictMode: true,
	// Each language has its own root layout, so the 404 page needs its own document
	experimental: { globalNotFound: true },
	compiler: {
		removeConsole: { exclude: ["error"] },
	},
};

export default config;
