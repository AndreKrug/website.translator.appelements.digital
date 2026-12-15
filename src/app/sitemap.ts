import type { MetadataRoute } from "next";
import { site } from "@/config";

export const dynamic = "force-static";

const routes: { path: string; priority: number }[] = [
	{ path: "/", priority: 1 },
	{ path: "/terms-of-service/", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
	return routes.map(({ path, priority }) => ({
		url: `${site.url}${path}`,
		priority,
	}));
}
