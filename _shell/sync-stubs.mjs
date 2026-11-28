#!/usr/bin/env node
/** Refresh deck index.html stubs and the root catalog. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const shellDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(shellDir);
const indexTpl = fs.readFileSync(path.join(shellDir, "deck-index.html"), "utf8");
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const catalogTitle = pkg.catalogTitle || "Presentations";

function walk(dir, out = []) {
	for (const name of fs.readdirSync(dir)) {
		if (name === ".git" || name === "_shell" || name === "node_modules") continue;
		const full = path.join(dir, name);
		const st = fs.statSync(full);
		if (st.isDirectory()) walk(full, out);
		else if (name === "slides.md") out.push(path.dirname(full));
	}
	return out;
}

function readDeckJson(deckDir) {
	const p = path.join(deckDir, "deck.json");
	if (!fs.existsSync(p)) return {};
	try {
		return JSON.parse(fs.readFileSync(p, "utf8"));
	} catch {
		return {};
	}
}

/** @returns {{ label: string, sortKey: string }} */
function resolveDate(rel, cfg) {
	const base = path.posix.basename(rel);
	const stamped = base.match(/^(\d{4})(\d{2})(\d{2})(?:$|-)/);
	if (stamped) {
		const [, y, mo, d] = stamped;
		return { label: `${d}/${mo}/${y}`, sortKey: `${y}-${mo}-${d}` };
	}
	if (typeof cfg.date === "string" && cfg.date.trim()) {
		const raw = cfg.date.trim();
		const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
		if (iso) {
			const [, y, mo, d] = iso;
			return { label: `${d}/${mo}/${y}`, sortKey: raw };
		}
		const yearOnly = raw.match(/^(\d{4})$/);
		if (yearOnly) {
			return { label: yearOnly[1], sortKey: `${yearOnly[1]}-99-99` };
		}
		return { label: raw, sortKey: raw };
	}
	const year = rel.split("/")[0];
	if (/^\d{4}$/.test(year)) {
		return { label: year, sortKey: `${year}-99-99` };
	}
	return { label: "", sortKey: "0000-00-00" };
}

function escapeHtml(s) {
	return s
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

function hrefForDeck(rel) {
	return `./${rel.split("/").map(encodeURIComponent).join("/")}/`;
}

const deckDirs = walk(root);

for (const deckDir of deckDirs) {
	const rel = path.relative(root, deckDir).split(path.sep).join("/");
	fs.writeFileSync(path.join(deckDir, "index.html"), indexTpl.replaceAll("__DECK__", rel));
	for (const legacy of ["serve.mjs", "package.json"]) {
		const p = path.join(deckDir, legacy);
		if (fs.existsSync(p)) fs.unlinkSync(p);
	}
	console.log(rel);
}

const catalog = deckDirs
	.map((deckDir) => {
		const rel = path.relative(root, deckDir).split(path.sep).join("/");
		if (rel === "template" || rel.startsWith("template/")) return null;
		const cfg = readDeckJson(deckDir);
		const title = (cfg.title && String(cfg.title).trim()) || path.posix.basename(rel);
		const { label, sortKey } = resolveDate(rel, cfg);
		const year = (sortKey.match(/^(\d{4})/) || rel.match(/^(\d{4})/) || ["", "Other"])[1];
		return { rel, title, label, sortKey, year };
	})
	.filter(Boolean)
	.sort((a, b) => {
		// Within a year: chronological (unknown dates last). Years themselves stay reverse-chrono below.
		const aUnk = a.sortKey.endsWith("-99-99");
		const bUnk = b.sortKey.endsWith("-99-99");
		if (aUnk !== bUnk) return aUnk ? 1 : -1;
		return a.sortKey.localeCompare(b.sortKey) || a.title.localeCompare(b.title);
	});

const byYear = new Map();
for (const entry of catalog) {
	if (!byYear.has(entry.year)) byYear.set(entry.year, []);
	byYear.get(entry.year).push(entry);
}

const yearSections = [...byYear.entries()]
	.sort(([a], [b]) => b.localeCompare(a))
	.map(([year, entries]) => {
		const items = entries
			.map((e) => {
				const prefix = e.label ? `${escapeHtml(e.label)} - ` : "";
				return `      <li>${prefix}<a href="${hrefForDeck(e.rel)}">${escapeHtml(e.title)}</a></li>`;
			})
			.join("\n");
		return `  <section>\n    <h2>${escapeHtml(year)}</h2>\n    <ul>\n${items}\n    </ul>\n  </section>`;
	})
	.join("\n\n");

const siteIndex = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(catalogTitle)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;600&display=swap" rel="stylesheet">
  <style>
    :root { color-scheme: light dark; }
    body {
      margin: 0 auto;
      max-width: 42rem;
      padding: 2.5rem 1.25rem 4rem;
      font-family: "IBM Plex Sans", system-ui, sans-serif;
      line-height: 1.5;
      color: #1a1a1a;
      background: #f7f8fa;
    }
    @media (prefers-color-scheme: dark) {
      body { color: #f0f0f0; background: #141414; }
      a { color: #6cb6ff; }
      a:hover { color: #9fd0ff; }
      header img { background: #fff; border-radius: 0.5rem; }
    }
    header { display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem; }
    header img { width: 4rem; height: 4rem; }
    h1 { margin: 0; font-size: 1.75rem; font-weight: 600; }
    h2 { margin: 1.75rem 0 0.5rem; font-size: 1.1rem; font-weight: 600; }
    ul { margin: 0; padding-left: 1.2rem; }
    li { margin: 0.35rem 0; }
    a { color: #2a76dd; text-decoration: none; }
    a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <header>
    <img src="./_shell/making_sense_logo_2025_simple.png" width="64" height="64" alt="Making Sense">
    <h1>${escapeHtml(catalogTitle)}</h1>
  </header>

${yearSections}

</body>
</html>
`;

fs.writeFileSync(path.join(root, "index.html"), siteIndex);
console.log("index.html (site catalog)");
