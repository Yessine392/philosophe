"use client";

import { philosopherBySlug } from "@/data/philosophers";
import { paintingsFor, sceneOf } from "@/data/tableaux";

type Downloads = { save: (f: { filename: string; data: string | Blob }) => Promise<unknown> };
type ClaudeGlobal = { use: (name: string) => Promise<unknown> };

/** Propose un fichier au visiteur : par la page Artifact si elle l'autorise, sinon par le navigateur. */
export async function downloadFile(filename: string, content: string, type = "text/html"): Promise<boolean> {
  const c = (window as Window & { claude?: ClaudeGlobal }).claude;
  if (c?.use) {
    const downloads = (await c.use("downloads").catch(() => null)) as Downloads | null;
    if (downloads) {
      try {
        await downloads.save({ filename, data: new Blob([content], { type: `${type};charset=utf-8` }) });
        return true;
      } catch {
        return false;
      }
    }
  }
  try {
    const url = URL.createObjectURL(new Blob([content], { type: `${type};charset=utf-8` }));
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return true;
  } catch {
    return false;
  }
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Markdown minimal (gras, italique, paragraphes, listes) vers HTML échappé. */
function mdToHtml(text: string) {
  return text
    .replace(/\r/g, "")
    .split(/\n{2,}/)
    .map((block) => {
      const inline = (t: string) =>
        esc(t)
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
          .replace(/\*([^*\n]+)\*/g, "<em>$1</em>")
          .replace(/_([^_\n]+)_/g, "<em>$1</em>");
      const lines = block.split("\n").filter((l) => l.trim());
      if (lines.length && lines.every((l) => /^\s*>/.test(l))) {
        const clean = lines.map((l) => l.replace(/^\s*>\s?/, ""));
        const src = clean.filter((l) => /^[—–-]\s+/.test(l));
        const body = clean.filter((l) => !/^[—–-]\s+/.test(l));
        return `<figure><blockquote>${inline(body.join(" "))}</blockquote>${src.length ? `<figcaption>${inline(src.join(" "))}</figcaption>` : ""}</figure>`;
      }
      if (lines.length && lines.every((l) => /^\s*[-•*]\s+/.test(l))) {
        return `<ul>${lines.map((l) => `<li>${inline(l.replace(/^\s*[-•*]\s+/, ""))}</li>`).join("")}</ul>`;
      }
      return `<p>${inline(lines.join(" "))}</p>`;
    })
    .join("\n");
}

function slugify(s: string) {
  return (
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 50) || "cercle"
  );
}

/** Toutes les réponses d'un cercle, dans un fichier HTML qui s'ouvre dans n'importe quel navigateur. */
type DlVoice = { slug: string; raw: string; reply?: string; replyStatus?: string };

export function cercleHtml(asked: string, voices: DlVoice[], synthesis?: string) {
  const answered = voices.filter((v) => sceneOf(v.raw).body.trim());
  const date = new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  const items = answered
    .map((v, i) => {
      const p = philosopherBySlug[v.slug];
      if (!p) return "";
      const painting = paintingsFor(p)[0];
      return `<article id="${esc(p.slug)}">
  <p class="n">${i + 1} / ${answered.length}</p>
  <h2>${esc(p.name)}</h2>
  <p class="meta">${esc(p.dates)} · ${esc(p.school)} · <em>${esc(painting.title)}</em></p>
  ${mdToHtml(sceneOf(v.raw).body)}
  ${v.reply && v.replyStatus !== "erreur" ? `<aside><p class="n">Au second tour</p>${mdToHtml(sceneOf(v.reply).body)}</aside>` : ""}
</article>`;
    })
    .join("\n");
  const toc = answered
    .map((v) => {
      const p = philosopherBySlug[v.slug];
      return p ? `<a href="#${esc(p.slug)}">${esc(p.name)}</a>` : "";
    })
    .join("");
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Le Cercle · ${esc(asked)}</title>
<style>
:root{color-scheme:light dark}
body{margin:0;background:#f7f2e8;color:#1d1a16;font:17px/1.75 Georgia,"Times New Roman",serif}
main{max-width:44rem;margin:0 auto;padding:3rem 1.25rem 5rem}
.eyebrow{font:600 .72rem/1 system-ui,sans-serif;letter-spacing:.3em;text-transform:uppercase;color:#a07a2c}
h1{font-weight:400;font-style:italic;font-size:2.2rem;line-height:1.25;margin:.6rem 0 1rem}
.date{font:.85rem system-ui,sans-serif;color:#7a7264}
nav{display:flex;flex-wrap:wrap;gap:.4rem;margin:2rem 0 3rem}
nav a{font:.8rem system-ui,sans-serif;color:#5d5442;border:1px solid #d9ceb6;border-radius:99px;padding:.25rem .7rem;text-decoration:none}
article{border-top:1px solid #d9ceb6;padding:2.2rem 0 1rem}
article h2{font-weight:400;font-size:1.6rem;margin:.2rem 0}
.n{font:.72rem system-ui,sans-serif;letter-spacing:.2em;color:#a07a2c;margin:0}
.meta{font:.82rem system-ui,sans-serif;color:#7a7264;margin:0 0 1rem}
em{color:#7d5a17}
figure{margin:1.2rem 0;padding:.2rem 0 .2rem 1.1rem;border-left:2px solid #a07a2c}blockquote{margin:0;font-style:italic}figcaption{font:.8rem system-ui,sans-serif;color:#7a7264;margin-top:.3rem}
aside{margin:1.2rem 0 0;padding:1rem 1.2rem;border-radius:12px;background:rgba(160,122,44,.08)}
.carte{margin-top:3rem;padding:1.6rem;border:1px solid #d9ceb6;border-radius:16px}
footer{margin-top:3rem;font:.8rem system-ui,sans-serif;color:#7a7264}
@media (prefers-color-scheme:dark){body{background:#0b0b12;color:#e9e4d8}nav a{color:#d8cdb2;border-color:#3a3528}article{border-color:#2a2720}em{color:#e8c77a}}
</style></head>
<body><main>
<p class="eyebrow">Philosophe · Le Cercle</p>
<h1>« ${esc(asked)} »</h1>
<p class="date">${answered.length} réponse${answered.length > 1 ? "s" : ""} · ${date}</p>
<nav>${toc}</nav>
${items}
${synthesis ? `<section class="carte"><p class="eyebrow">Carte du cercle</p>${mdToHtml(synthesis)}</section>` : ""}
<footer>Personnages incarnés par une IA (Claude) à partir des œuvres des philosophes : vérifie toujours dans les textes.</footer>
</main></body></html>`;
}

export function downloadCercle(asked: string, voices: DlVoice[], synthesis?: string) {
  return downloadFile(`cercle-${slugify(asked)}.html`, cercleHtml(asked, voices, synthesis));
}
