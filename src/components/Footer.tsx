export default function Footer() {
	const year = new Date().getFullYear();

	return (
		<footer className="mt-12 px-4 py-8 text-(--muted)">
			<div className="page-wrap flex flex-col items-center gap-2 text-sm">
				<div className="ascii-line">{"-".repeat(64)}</div>
				<p className="mono-heading m-0 text-xs uppercase">© {year}</p>
				<div className="ascii-line">{"-".repeat(64)}</div>
			</div>
		</footer>
	);
}
