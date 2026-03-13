import {
	IconMail,
	IconMapPin,
	IconPhone,
	IconWorld,
} from "@tabler/icons-react";
import type { ComponentType } from "react";
import resumeData from "../../resume.json";

export function decodeEntities(str: string) {
	return str
		.replace(/&amp;/g, "&")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&nbsp;/g, " ");
}

export function htmlToText(html: string) {
	return decodeEntities(
		html
			.replace(/<[^>]+>/g, " ")
			.replace(/\s+/g, " ")
			.trim(),
	);
}

export function extractList(html: string) {
	const matches = Array.from(html.matchAll(/<li><p>(.*?)<\/p><\/li>/g)).map(
		(m) => decodeEntities(m[1].trim()),
	);
	if (matches.length) return matches;
	return [htmlToText(html)];
}

export const summaryText = htmlToText(resumeData.summary.content);

export const experiences = resumeData.sections.experience.items.map((item) => ({
	company: item.company.trim(),
	role: item.position.trim(),
	location: item.location,
	period: item.period.replace("-", " — "),
	bullets: extractList(item.description),
}));

export const education = resumeData.sections.education.items.map((item) => ({
	school: item.school,
	place: item.area,
	period: item.period.replace("-", " — "),
	notes: htmlToText(item.description),
}));

export const skills = resumeData.sections.skills.items.map((item) => ({
	name: item.name,
	detail: item.proficiency,
}));

export const languages = resumeData.sections.languages.items.map((item) => ({
	label: item.language,
	value: item.fluency,
}));

export const interests = resumeData.sections.interests.items.map(
	(item) => item.name,
);

export const profiles = resumeData.sections.profiles.items.map((item) => ({
	label: `${item.network}: ${item.username}`,
	href: item.website.url,
}));

export type ContactProps = {
	icon: ComponentType<{ size?: number; className?: string }>;
	label: string;
	href?: string;
};

export const contacts: ContactProps[] = [
	{
		icon: IconMail,
		label: resumeData.basics.email,
		href: `mailto:${resumeData.basics.email}`,
	},
	{
		icon: IconPhone,
		label: resumeData.basics.phone,
		href: `tel:${resumeData.basics.phone.replace(/\s+/g, "")}`,
	},
	{
		icon: IconWorld,
		label: resumeData.basics.website.url,
		href: resumeData.basics.website.url,
	},
	{ icon: IconMapPin, label: resumeData.basics.location },
];

export const basics = resumeData.basics;
