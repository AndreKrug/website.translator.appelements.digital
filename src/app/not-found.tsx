import type { Metadata } from "next";
import NotFoundContent from "@/components/NotFoundContent";

export const metadata: Metadata = {
	title: "Seite nicht gefunden",
	description: "Diese Seite existiert nicht oder wurde verschoben.",
};

export default function NotFound() {
	return <NotFoundContent />;
}
