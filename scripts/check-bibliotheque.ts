/**
 * Vérifie que la bibliothèque classe correctement des questions typiques :
 * schéma de pensée et thème attendus. npm run check:bibliotheque
 */
import { detectThemes } from "../src/lib/offline/knowledge";
import { detectSchema } from "../src/lib/offline/schemas";

const cases: [string, string, string][] = [
  ["Qu'est-ce que la justice ?", "definition", "justice"],
  ["C'est quoi le bonheur ?", "definition", "bonheur"],
  ["Peut-on être heureux sans être libre ?", "relation", "bonheur"],
  ["Peut-on tout pardonner ?", "possibilite", "violence"],
  ["Faut-il toujours dire la vérité ?", "devoir", "verite"],
  ["Ai-je le droit de mentir pour sauver un ami ?", "devoir", "morale"],
  ["Faut-il respecter les traditions ?", "devoir", "culture"],
  ["Vaut-il mieux être riche ou heureux ?", "valeur", "argent"],
  ["La raison ou la foi ?", "alternative", "dieu"],
  ["Pourquoi y a-t-il du mal dans le monde ?", "cause", "mal"],
  ["Pourquoi obéir aux lois ?", "cause", "politique"],
  ["À quoi sert l'art ?", "finalite", "art"],
  ["À quoi bon philosopher ?", "finalite", "sagesse"],
  ["Comment ne plus avoir peur de la mort ?", "moyen", "mort"],
  ["Comment devenir soi-même ?", "moyen", "soi"],
  ["Dieu existe-t-il ?", "existence", "dieu"],
  ["Je me sens seul et perdu en ce moment", "vecu", "autrui"],
  ["J'ai peur de la mort", "vecu", "mort"],
  ["L'argent fait le bonheur", "these", "argent"],
  ["L'homme est naturellement égoïste", "these", "nature"],
  ["Les animaux pensent-ils ?", "ouverte", "animal"],
  ["L'histoire a-t-elle un sens ?", "ouverte", "histoire"],
  ["La démocratie est-elle le meilleur régime ?", "ouverte", "politique"],
  ["Qu'est-ce que le temps ?", "definition", "temps"],
  ["Pourquoi y a-t-il quelque chose plutôt que rien ?", "cause", "etre"],
  ["Le corps est-il une prison pour l'âme ?", "ouverte", "corps"],
  ["Comment convaincre quelqu'un qui ne veut pas changer d'avis ?", "moyen", "raisonnement"],
  ["Faut-il manger les animaux ?", "devoir", "animal"],
  ["Peut-on vivre sans espoir ?", "relation", "esperance"],
  ["Peut-on tout savoir ?", "possibilite", "connaissance"],
  ["Qu'est-ce que la colère ?", "definition", "emotions"],
];

let bad = 0;
for (const [q, schema, theme] of cases) {
  const themes = detectThemes(q);
  const s = detectSchema(q, themes.length >= 2 && themes[1].score >= 1 ? 2 : themes.length);
  const top = themes.slice(0, 2).map((t) => t.theme.id);
  const ok = s === schema && top.includes(theme);
  if (!ok) {
    bad++;
    console.error(`✗ « ${q} » → schéma ${s} (attendu ${schema}), thèmes ${top.join(", ") || "aucun"} (attendu ${theme})`);
  }
}
console.log(`${cases.length - bad}/${cases.length} questions bien classées`);
process.exit(bad ? 1 : 0);
