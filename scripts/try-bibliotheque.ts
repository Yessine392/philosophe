/** Essaie le mode bibliothèque en ligne de commande : npx tsx scripts/try-bibliotheque.ts kant "Qu'est-ce que la liberté ?" [mode] */
import { offlineDialogue, type Turn } from "../src/lib/offline/dialogue";
import { fixFrench } from "../src/lib/offline/text";
import type { DialogueMode } from "../src/lib/modes";

const [slug = "socrate", ...rest] = process.argv.slice(2);
const mode = (["maieutique", "contradiction", "texte", "oral"].includes(rest[rest.length - 1]) ? rest.pop() : "voyage") as DialogueMode;
const turns: Turn[] = [];
for (const q of rest.length ? rest : ["Qu'est-ce que le bonheur ?"]) {
  turns.push({ role: "user", content: q });
  const a = fixFrench(offlineDialogue(slug, turns, mode));
  console.log(`\n— Toi : ${q}\n— ${slug} :\n${a}\n`);
  turns.push({ role: "assistant", content: a });
}
