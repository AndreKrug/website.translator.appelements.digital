import { marked } from "marked";

const slugify = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)/g, "");

const renderer = new marked.Renderer();
renderer.heading = ({ text, depth }: { text: string; depth: number }) => {
	const plainText = text.replace(/<[^>]*>/g, "");
	const id = slugify(plainText);
	return `<h${depth} id="${id}">${text}</h${depth}>`;
};

// External links (e.g. imprint and contact on appelements.digital) open in a new tab
const defaultLink = renderer.link.bind(renderer);
renderer.link = (token) => {
	const html = defaultLink(token);
	return /^https?:\/\//.test(token.href)
		? html.replace(/^<a /, '<a target="_blank" rel="noopener noreferrer" ')
		: html;
};

marked.setOptions({ gfm: true, breaks: false, renderer });

export const parseMarkdown = (content: string) => marked.parse(content);
export { slugify };
