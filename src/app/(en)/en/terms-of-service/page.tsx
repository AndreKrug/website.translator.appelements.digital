import TermsPage, { termsMetadata } from "@/views/TermsPage";

export const metadata = termsMetadata("en");

export default function Page() {
	return <TermsPage locale="en" />;
}
