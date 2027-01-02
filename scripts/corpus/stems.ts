/** Exporte les racines des thèmes pour extraire.py : npx tsx scripts/corpus/stems.ts > stems.json */
import { themes } from "../../src/data/bibliotheque/themes";

console.log(JSON.stringify(themes.map((t) => ({ id: t.id, poids: t.poids ?? 1, stems: t.stems }))));
