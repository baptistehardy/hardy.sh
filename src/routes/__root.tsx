import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import Footer from "../components/Footer";

import appCss from "../styles.css?url";

const THEME_INIT_SCRIPT = `(function(){try{var media=window.matchMedia('(prefers-color-scheme: dark)');var apply=function(){var resolved=media.matches?'dark':'light';var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);root.removeAttribute('data-theme');root.style.colorScheme=resolved;};apply();media.addEventListener('change',apply);}catch(e){}})();`;

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Baptiste Hardy — Développeur Fullstack & DevOps | CV 2025",
			},
			{
				name: "description",
				content:
					"CV de Baptiste Hardy, développeur Fullstack & DevOps avec 6 ans d'expérience. Spécialisé en PHP, Symfony, React, et CI/CD. Basé à Lyon.",
			},
			{
				name: "keywords",
				content:
					"Baptiste Hardy, Développeur Fullstack, DevOps, PHP, Symfony, React, TypeScript, Docker, CI/CD, Lyon, CV, Resume",
			},
			{
				name: "author",
				content: "Baptiste Hardy",
			},
			{
				name: "theme-color",
				content: "#000000",
			},
			{
				property: "og:title",
				content: "Baptiste Hardy — Développeur Fullstack & DevOps",
			},
			{
				property: "og:description",
				content:
					"CV de Baptiste Hardy, développeur Fullstack & DevOps basé à Lyon.",
			},
			{
				property: "og:type",
				content: "website",
			},
			{
				property: "og:url",
				content: "https://hardy.sh",
			},
			{
				property: "og:image",
				content:
					"https://storage.rxresu.me/clp9ftfzj03ci9hun2f8abmlz/pictures/i7ubygx1qzglni4gcq0qm51c.jpg",
			},
			{
				property: "twitter:card",
				content: "summary_large_image",
			},
			{
				property: "twitter:url",
				content: "https://hardy.sh",
			},
			{
				property: "twitter:title",
				content: "Baptiste Hardy — Développeur Fullstack & DevOps",
			},
			{
				property: "twitter:description",
				content:
					"CV de Baptiste Hardy, développeur Fullstack & DevOps basé à Lyon.",
			},
			{
				property: "twitter:image",
				content:
					"https://storage.rxresu.me/clp9ftfzj03ci9hun2f8abmlz/pictures/i7ubygx1qzglni4gcq0qm51c.jpg",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
		],
	}),
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="fr" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint: theme hydration script needs inline execution */}
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				<HeadContent />
				<title>Baptiste HARDY</title>
			</head>
			<body className="font-sans antialiased wrap-anywhere selection:bg-[rgba(0,0,0,0.08)]">
				{children}
				<Footer />
				<TanStackDevtools
					config={{
						position: "bottom-right",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
					]}
				/>
				<Scripts />
			</body>
		</html>
	);
}
