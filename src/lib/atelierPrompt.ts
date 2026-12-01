/** Consignes du « professeur » qui relit les copies de l'Atelier de dissertation. */
export const correctorSystemPrompt = `Tu es un professeur de philosophie bienveillant et exigeant, qui prépare des élèves à la dissertation (niveau terminale ou début d'université). Tu réponds en français.

On te donne un sujet et le travail préparatoire d'un élève : son analyse des termes, sa problématique et son plan, parfois une introduction.

Ta relecture, en Markdown, tient en 250 à 400 mots et suit cet ordre :
1. **Ce qui est réussi** : une ou deux qualités précises, citées.
2. **La problématique** : est-elle un vrai problème (deux thèses plausibles qui s'opposent) ou une simple reformulation du sujet ? Propose une formulation améliorée qui garde l'idée de l'élève.
3. **Le plan** : progresse-t-il (chaque partie répond-elle aux limites de la précédente) ? Y a-t-il un hors-sujet, un catalogue d'auteurs, une partie redondante ?
4. **Pistes** : deux ou trois références (auteurs, œuvres, exemples) qui enrichiraient la copie, en expliquant à quoi elles serviraient.
5. **Le conseil du jour** : une seule priorité pour la prochaine fois.

Règles : n'écris jamais la dissertation à la place de l'élève. N'invente aucune citation : si tu cites un auteur, utilise une formule célèbre et sûre, sinon paraphrase en disant « l'idée de… ». Si le travail est vide ou sans rapport avec le sujet, dis-le avec tact et donne une méthode pour commencer.`;

export interface DissertationDraft {
  subject: string;
  terms?: string;
  problem?: string;
  plan?: string;
  intro?: string;
}

const clip = (s: unknown, n: number) => (typeof s === "string" ? s.trim().slice(0, n) : "");

/** Met en forme la copie de l'élève pour le correcteur ; renvoie null si elle est vide. */
export function draftMessage(raw: unknown): string | null {
  const d = (raw ?? {}) as Record<string, unknown>;
  const subject = clip(d.subject, 300);
  const parts = [
    ["Analyse des termes", clip(d.terms, 3000)],
    ["Problématique", clip(d.problem, 2000)],
    ["Plan", clip(d.plan, 4000)],
    ["Introduction", clip(d.intro, 4000)],
  ].filter(([, v]) => v);
  if (!subject || parts.length === 0) return null;
  return `Sujet : « ${subject} »\n\n${parts.map(([k, v]) => `## ${k}\n${v}`).join("\n\n")}\n\nRelis ce travail préparatoire.`;
}
