import TermsPage, { termsMetadata } from "@/views/TermsPage";

export const metadata = termsMetadata("de");

export default function Page() {
	return <TermsPage locale="de" />;
}
