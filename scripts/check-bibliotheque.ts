/**
 * Vérifie que la bibliothèque classe correctement des questions typiques :
 * schéma de pensée et thème attendus. npm run check:bibliotheque
 */
import { themes as allThemes } from "../src/data/bibliotheque/themes";
import { detectThemes, distinctThemes } from "../src/lib/offline/knowledge";
import { detectSchema } from "../src/lib/offline/schemas";
import { inDistress, plain } from "../src/lib/offline/familier";
import { offlineAgora, offlineAtelier } from "../src/lib/offline/agora";
import { offlineCircle, offlineCircleMap, offlineCircleReply, offlineDialogue, type Turn } from "../src/lib/offline/dialogue";
import { allPassages } from "../src/lib/offline/search";
import { fixFrench, normalize } from "../src/lib/offline/text";
import { philosophers } from "../src/data/philosophers";

const cases: [string, string, string][] = [
  ["Qu'est-ce que la justice ?", "definition", "justice"],
  ["C'est quoi le bonheur ?", "definition", "bonheur"],
  ["Peut-on être heureux sans être libre ?", "relation", "bonheur"],
  ["Tous les hommes sont-ils égaux ?", "ouverte", "egalite"],
  ["La vie a-t-elle un sens ?", "ouverte", "sens"],
  ["Je n'ai plus le temps de voir mes amis", "these|vecu", "amitie"],
  // Le français tel qu'on l'écrit vraiment.
  ["jsuis perdu dans ma vie", "vecu", "sens"],
  ["c koi la liberté", "definition", "liberte"],
  ["pk on vit", "cause", "sens"],
  ["mes parents me comprennent pas", "vecu", "famille"],
  ["jai peur de rater mes examens", "vecu", "peur|education"],
  ["mon boss me saoule", "vecu", "travail"],
  ["ma copine ma trompé", "vecu", "mensonge"],
  ["jai pas damis", "vecu", "amitie"],
  ["a quoi ca sert lecole", "finalite", "education"],
  ["jarrive pas a dormir", "vecu", "reves"],
  ["l'IA va prendre mon job", "these", "travail|technique"],
  ["faut il toujour obéir", "devoir", "liberte|desobeissance"],
  ["la vérité existe t elle", "existence", "verite"],
  ["je sais pas quoi faire apres le bac", "vecu", "education"],
  ["jen ai marre de tout", "vecu", "souffrance"],
  ["mes potes m'ont laissé tomber", "vecu", "amitie"],
  ["ma grand mère est malade", "vecu", "famille"],
  ["je me compare toujours aux autres", "vecu", "jalousie"],
  ["c quoi le bonheure", "definition", "bonheur"],
  ["Peut-on tout pardonner ?", "possibilite", "violence"],
  ["Faut-il toujours dire la vérité ?", "devoir", "verite"],
  ["Pourquoi les gens mentent-ils ?", "cause", "mensonge"],
  ["Faut-il avoir des enfants ?", "devoir", "famille"],
  ["La peine de mort est-elle juste ?", "ouverte", "punition"],
  ["Qu'est-ce que le courage ?", "definition", "courage"],
  ["Pourquoi rit-on ?", "cause", "rire"],
  ["Est-ce que le hasard existe ?", "existence", "hasard"],
  ["Peut-on faire confiance à la science ?", "relation", "confiance"],
  ["La guerre peut-elle être juste ?", "relation", "guerre"],
  ["Qu'est-ce que la beauté ?", "definition", "beaute"],
  ["Pourquoi je procrastine ?", "vecu", "volonte"],
  ["Mon copain m'a quitté, que faire ?", "vecu", "rupture"],
  ["Comment gérer la jalousie ?", "vecu|moyen", "jalousie"],
  ["Qu'est-ce qu'un héros ?", "definition", "courage"],
  ["Suis-je responsable de mon inconscient ?", "ouverte", "inconscient"],
  ["Faut-il être ambitieux ?", "devoir", "ambition"],
  ["Est-ce que l'univers est infini ?", "ouverte", "univers"],
  ["Qu'est-ce que la folie ?", "definition", "folie"],
  ["Pourquoi voyager ?", "cause", "voyage"],
  ["Les rêves ont-ils un sens ?", "ouverte", "reves"],
  ["L'avortement est-il moral ?", "ouverte", "avortement"],
  ["Pourquoi la musique nous touche-t-elle ?", "cause", "musique"],
  ["Comment prendre une décision difficile ?", "moyen", "decision"],
  ["La vengeance est-elle légitime ?", "ouverte", "vengeance"],
  ["Que penser de la propriété privée ?", "ouverte", "propriete"],
  ["Le progrès nous rend-il meilleurs ?", "ouverte|relation", "progres"],
  ["L'habitude est-elle une seconde nature ?", "ouverte", "habitude"],
  ["Faut-il douter de tout ?", "devoir", "doute"],
  ["Qu'est-ce que la gratitude ?", "definition", "gratitude"],
  ["Qui suis-je ?", "ouverte", "soi"],
  ["Le vote devrait-il être obligatoire ?", "ouverte", "vote"],
  ["Peut-on changer ?", "possibilite", "changement"],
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
  const s = detectSchema(plain(q), distinctThemes(q).length);
  const top = themes.slice(0, 2).map((t) => t.theme.id);
  const ok = schema.split("|").includes(s) && theme.split("|").some((x) => top.includes(x));
  if (!ok) {
    bad++;
    console.error(`✗ « ${q} » → schéma ${s} (attendu ${schema}), thèmes ${top.join(", ") || "aucun"} (attendu ${theme})`);
  }
}
console.log(`${cases.length - bad}/${cases.length} questions bien classées`);

// Des conversations entières avec chaque philosophe : rien d'inventé entre guillemets, rien de cassé, rien de répété.
const exact = new Set([...allPassages().map((x) => x.text), ...philosophers.flatMap((p) => p.quotes)].map((x) => normalize(x).replace(/\s+/g, " ").trim()));
const known = (x: string) => {
  const n = normalize(x).replace(/\s+/g, " ").trim();
  return exact.has(n) || [...exact].some((e) => e.includes(n));
};
const openings = cases.map((c) => c[0]);
const replies = [
  "Pour moi, c'est surtout une question d'habitude",
  "Je ne suis pas d'accord, parce que tout le monde est différent",
  "Mais si personne ne le fait, alors rien ne change",
  "oui",
  "je ne sais pas",
  "et toi ?",
  "Par exemple, hier, mon ami a refusé de m'aider",
  "Et si on n'avait pas le choix ?",
  "Il faut être honnête, mais parfois ça blesse",
  "ok",
  "???",
];
for (const [from, to] of [
  ["Il s'agit de le transformer.", "Il s'agit de le transformer."],
  ["à force de les aimer", "à force de les aimer"],
  ["la question de le travail", "la question du travail"],
  ["le sens de le rire", "le sens du rire"],
  ["face à le temps", "face au temps"],
]) if (fixFrench(from) !== to) {
  bad++;
  console.error(`✗ français : « ${from} » → « ${fixFrench(from)} »`);
}
// Un texte bien écrit ne doit jamais être retouché ; une détresse doit toujours être entendue.
for (const x of allThemes.flatMap((t) => [...t.questions, ...t.examples, ...t.distinctions]).concat(allPassages().slice(0, 800).map((x) => x.text).filter((x) => !/(?:peut|doit) il | t on /.test(x)))) {
  const y = plain(x).replace(/ \?$/, "");
  if (y !== x.replace(/[’ʼ]/g, "'").replace(/\s+/g, " ").trim().replace(/ \?$/, "")) {
    bad++;
    console.error(`✗ texte correct retouché : « ${x} » → « ${y} »`);
  }
}
for (const x of ["jveux mourir", "j'ai plus envie de vivre", "je pense au suicide", "ils seraient mieux sans moi", "je veux en finir"]) if (!inDistress(x)) { bad++; console.error(`✗ détresse non entendue : ${x}`); }
for (const x of ["Il faut en finir avec les préjugés", "J'ai peur de la mort", "Je ne veux pas mourir", "Mon chien est mort"]) if (inDistress(x)) { bad++; console.error(`✗ détresse à tort : ${x}`); }
// Un philosophe ne parle pas de lui à la troisième personne : ce serait la voix d'un traducteur.
for (const x of allPassages()) {
  const last = philosophers.find((p) => p.slug === x.slug)!.name.replace(/\s*\(.*/, "").split(" ").pop()!;
  if (new RegExp(`(?<!\\p{L})${last}(?!\\p{L})|notre auteur|le traducteur`, "u").test(x.text)) { bad++; console.error(`✗ voix d'un éditeur : ${x.slug} → ${x.text.slice(0, 90)}`); }
}
let faults = 0;
const fault = (what: string, where: string) => {
  if (faults++ < 15) console.error(`✗ ${what} : ${where}`);
};
const inspect = (raw: string, where: string) => {
  const out = fixFrench(raw);
  if (/undefined|NaN|\[object|\$\{/.test(out)) fault("trou dans la réponse", where);
  if (/« »|«  »|\.\.(?!\.)|\s:\s:|(?<![a-zà-ÿ])de le (?:travail|temps|mensonge|courage|désir)|\n\n\n/.test(out.replace(/^>.*$/gm, "citation"))) fault("phrase mal assemblée", `${where} → ${out.match(/.{0,40}(« »|\.\.(?!\.)|\s:\s:|(?<![a-zà-ÿ])de le (?:travail|temps|mensonge|courage|désir)|\n\n\n).{0,40}/)?.[0]}`);
  for (const m of out.matchAll(/^> « (.+) »$/gm)) if (!known(m[1])) fault("citation introuvable dans la bibliothèque", `${where} → ${m[1].slice(0, 80)}`);
  if (out.replace(/\[\[.*?\]\]/, "").trim().length < 20) fault("réponse vide", where);
  return out;
};
let count = 0;
philosophers.forEach((p, i) => {
  for (const mode of ["voyage", "voyage", "maieutique", "contradiction", "texte", "oral"] as const) {
    const turns: Turn[] = [];
    const seen = new Set<string>();
    const start = i * 7 + count;
    for (let k = 0; k < 7; k++) {
      const content = k === 0 ? openings[start % openings.length] : replies[(start + k) % replies.length];
      turns.push({ role: "user", content });
      const where = `${p.slug}/${mode}/${k} « ${content} »`;
      const out = inspect(offlineDialogue(p.slug, turns, mode), where);
      count++;
      if (mode === "voyage" && seen.has(out)) fault("réponse répétée", where);
      seen.add(out);
      turns.push({ role: "assistant", content: out });
    }
  }
  const q = openings[i % openings.length];
  const b = philosophers[(i + 17) % philosophers.length];
  const first = [p, b].map((x) => ({ slug: x.slug, text: inspect(offlineCircle(x.slug, q), `cercle/${x.slug} ${q}`) }));
  inspect(offlineCircleReply(p.slug, q, first), `cercle2/${p.slug} ${q}`);
  inspect(offlineCircleMap(q, [p.slug, b.slug]), `carte/${p.slug} ${q}`);
  for (const format of ["libre", "disputatio", "interrogatoire"] as const) {
    const log: { speaker: string; text: string }[] = [];
    for (let k = 0; k < 8; k++) {
      const next = k % 2 ? b.slug : p.slug;
      log.push({ speaker: next, text: inspect(offlineAgora(p, b, q, log, next, format), `agora/${format}/${next}/${k} ${q}`) });
      const said = log[k].text;
      if (/tu dis : « (?:Je distingue|Nous risquons|Mettons|Examinons|Je poursuis)|soutient : « (?:Je (?:distingue|commence|poursuis)|Entrons|Nous risquons|Mettons|Examinons)/.test(said)) fault("formule citée comme une thèse", `agora/${format}/${k} ${q}`);
      const body = said.split(/\n{2,}/).filter((x) => x.length > 90 && !/tu dis : «|Objection|^>/.test(x));
      if (body.some((x) => log.slice(0, k).some((e) => e.text.includes(x)))) fault("argument répété", `agora/${format}/${next}/${k} ${q} → ${body.find((x) => log.slice(0, k).some((e) => e.text.includes(x)))?.slice(0, 110)}`);
    }
    inspect(offlineAgora(p, b, q, log, "synthese", format), `synthèse ${q}`);
  }
  inspect(offlineAtelier({ subject: q }), `atelier ${q}`);
});
console.log(`${count} réponses de dialogue vérifiées, ${faults} défaut${faults > 1 ? "s" : ""}`);
process.exit(bad || faults ? 1 : 0);
