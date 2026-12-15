import RootShell, { baseMetadata } from "@/components/RootShell";

export const metadata = baseMetadata;
export { viewport } from "@/components/RootShell";

export default function Layout({ children }: { children: React.ReactNode }) {
	return <RootShell locale="en">{children}</RootShell>;
}
