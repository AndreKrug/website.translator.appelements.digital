/** Locale-independent pages; each exists under "/" (German) and "/en/" (English) */
export const routes = [
	{ path: "/", priority: 1 },
	{ path: "/terms-of-service/", priority: 0.3 },
] as const;

export const isRoute = (path: string) => routes.some((r) => r.path === path);
