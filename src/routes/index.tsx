import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
	basics,
	type ContactProps,
	contacts,
	education,
	experiences,
	interests,
	languages,
	profiles,
	skills,
	summaryText,
} from "../lib/resume";

export const Route = createFileRoute("/")({ component: ResumePage });

const LINE = "-".repeat(300);

function ResumePage() {

	const sections: { key: string; title?: string; content: ReactNode }[] = [
		{
			key: "intro",
			content: (
				<div className="space-y-8">
					<div>
						<h1 className="resume-title mono-block">{basics.name}</h1>
						<p className="subhead mono-block text-xl">{basics.headline}</p>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
						<div className="space-y-3">
							<div className="muted uppercase tracking-widest text-xs font-bold">
								Contact
							</div>
							<div className="space-y-2">
								{contacts.map((contact) => (
									<div key={contact.label}>
										<ContactItem {...contact} />
									</div>
								))}
							</div>
						</div>
						<div className="space-y-3">
							<div className="muted uppercase tracking-widest text-xs font-bold">
								Profils
							</div>
							<div className="space-y-2">
								{profiles.map((profile) => (
									<a
										key={profile.label}
										href={profile.href}
										target="_blank"
										rel="noreferrer"
										className="flex items-center gap-2 mono-block text-sm hover:underline"
									>
										<span className="muted-soft">{">"}</span> {profile.label}
									</a>
								))}
							</div>
						</div>
					</div>

					<div className="space-y-3">
						<div className="muted uppercase tracking-widest text-xs font-bold">
							Résumé
						</div>
						<p className="mono-block leading-relaxed text-[var(--ink)] text-sm md:text-base text-justify">
							{summaryText}
						</p>
					</div>
				</div>
			),
		},
		{
			key: "exp",
			title: "Expérience",
			content: (
				<div className="space-y-10">
					{experiences.map((exp) => (
						<div key={exp.company} className="space-y-3">
							<div>
								<div className="mono-block font-bold text-base md:text-lg">
									{exp.role} @ {exp.company}
								</div>
								<div className="muted text-sm mt-1">
									{exp.period} | {exp.location}
								</div>
							</div>
							<ul className="bullet-list mono-block text-sm md:text-base leading-relaxed">
								{exp.bullets.map((item) => (
									<li key={item}>
										<span className="muted-soft">-</span> <span>{item}</span>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>
			),
		},
		{
			key: "skills",
			title: "Compétences",
			content: (
				<div className="space-y-4">
					{skills.map((skill) => (
						<div
							key={skill.name}
							className="mono-block text-sm md:text-base grid grid-cols-1 md:grid-cols-[200px_1fr] gap-1 md:gap-4"
						>
							<div className="font-bold">{skill.name}</div>
							<div className="text-[var(--ink)]">{skill.detail}</div>
						</div>
					))}
				</div>
			),
		},
		{
			key: "edu",
			title: "Éducation",
			content: (
				<div className="space-y-2">
					{education.map((edu, idx) => (
						<div
							key={edu.school}
							className="mono-block text-sm md:text-base whitespace-pre-wrap leading-relaxed"
						>
							<span className="muted-soft">
								{idx === education.length - 1 ? "`--" : "|--"}
							</span>{" "}
							<span className="font-bold">{edu.period}</span> — {edu.school}
							{"\n"}
							<span className="muted-soft">
								{idx === education.length - 1 ? "   " : "|  "}
							</span>{" "}
							<span className="muted">{edu.place}</span>
							{"\n"}
							<span className="muted-soft">
								{idx === education.length - 1 ? "   " : "|  "}
							</span>{" "}
							{edu.notes}
						</div>
					))}
				</div>
			),
		},
		{
			key: "lang_interests",
			content: (
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
					<div className="space-y-4">
						<p className="section-title">Langues</p>
						<ul className="bullet-list mono-block text-sm md:text-base">
							{languages.map((lang) => (
								<li key={lang.label}>
									<span className="muted-soft">-</span> {lang.label} (
									{lang.value})
								</li>
							))}
						</ul>
					</div>
					<div className="space-y-4">
						<p className="section-title">Intérêts</p>
						<ul className="bullet-list mono-block text-sm md:text-base">
							{interests.map((interest) => (
								<li key={interest}>
									<span className="muted-soft">-</span> {interest}
								</li>
							))}
						</ul>
					</div>
				</div>
			),
		},
	];

	return (
		<main className="page-wrap px-6 md:px-8 pb-16 pt-16 space-y-12">
			{sections.map((section, idx) => (
				<section key={section.key}>
					{idx > 0 ? <div className="ascii-line mb-10">{LINE}</div> : null}
					{section.title ? (
						<h2 className="section-title mb-6">{section.title}</h2>
					) : null}
					{section.content}
				</section>
			))}
		</main>
	);
}

function ContactItem({ icon: Icon, label, href }: ContactProps) {
	const content = (
		<span className="flex items-center gap-3 mono-block text-sm">
			<Icon size={16} className="shrink-0 muted-soft" />
			<span>{label}</span>
		</span>
	);

	if (href) {
		return (
			<a
				href={href}
				target={href.startsWith("http") ? "_blank" : undefined}
				rel="noreferrer"
				className="hover:underline"
			>
				{content}
			</a>
		);
	}

	return content;
}
