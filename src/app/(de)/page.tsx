import HomePage, { homeMetadata } from "@/views/HomePage";

export const metadata = homeMetadata("de");

export default function Page() {
	return <HomePage locale="de" />;
}
