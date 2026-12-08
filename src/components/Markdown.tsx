import { Fragment, type ReactNode } from "react";

function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|\*[^*\n]+\*|_[^_\n]+_)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const t = m[0];
    if (t.startsWith("**")) out.push(<strong key={k++}>{t.slice(2, -2)}</strong>);
    else out.push(<em key={k++}>{t.slice(1, -1)}</em>);
    last = m.index + t.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Une citation sourcée : le texte, puis sa référence (« — *Œuvre*, livre… »). */
function Citation({ lines }: { lines: string[] }) {
  const body: string[] = [];
  const source: string[] = [];
  for (const raw of lines) {
    const l = raw.replace(/^\s*>\s?/, "").trim();
    if (!l) continue;
    if (/^[—–-]\s+/.test(l) || (source.length > 0 && body.length > 0)) source.push(l.replace(/^[—–-]\s+/, ""));
    else body.push(l);
  }
  return (
    <figure className="citation">
      <blockquote>
        {body.map((l, j) => (
          <Fragment key={j}>
            {j > 0 && <br />}
            {inline(l)}
          </Fragment>
        ))}
      </blockquote>
      {source.length > 0 && <figcaption>{inline(source.join(" "))}</figcaption>}
    </figure>
  );
}

type Kind = "quote" | "ul" | "ol" | "text";
const kindOf = (line: string): Kind =>
  /^\s*>/.test(line) ? "quote" : /^\s*[-•*]\s+/.test(line) ? "ul" : /^\s*\d+[.)]\s+/.test(line) ? "ol" : "text";

/** Découpe un bloc en suites homogènes : citation, liste ou texte. */
function splitQuotes(block: string): { quote: boolean; text: string }[] {
  const out: { kind: Kind; text: string }[] = [];
  for (const line of block.split("\n")) {
    if (!line.trim()) continue;
    const kind = kindOf(line);
    const last = out[out.length - 1];
    if (last && last.kind === kind) last.text += "\n" + line;
    else out.push({ kind, text: line });
  }
  return out.map((b) => ({ quote: b.kind === "quote", text: b.text }));
}

/** Références d'œuvres citées dans une réponse (« — *Œuvre*, … »), pour les afficher à part. */
export function citedWorks(text: string): string[] {
  const found = new Set<string>();
  for (const m of text.matchAll(/^\s*>\s*[—–-]\s+(.+)$/gm)) found.add(m[1].replace(/[*_]/g, "").trim());
  return [...found];
}

/** Rendu minimal et sûr du markdown produit par les philosophes. */
export function Markdown({ text }: { text: string }) {
  const blocks = text
    .replace(/\r/g, "")
    .split(/\n{2,}/)
    .flatMap((b) => splitQuotes(b));
  return (
    <div className="prose-philo">
      {blocks.map(({ quote, text: block }, i) => {
        const lines = block.split("\n").filter((l) => l.trim());
        if (!lines.length) return null;
        if (quote) return <Citation key={i} lines={lines} />;
        if (lines.length && lines.every((l) => /^\s*[-•*]\s+/.test(l))) {
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^\s*[-•*]\s+/, ""))}</li>
              ))}
            </ul>
          );
        }
        if (lines.length && lines.every((l) => /^\s*\d+[.)]\s+/.test(l))) {
          return (
            <ol key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^\s*\d+[.)]\s+/, ""))}</li>
              ))}
            </ol>
          );
        }
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {inline(l.replace(/^#+\s*/, ""))}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
