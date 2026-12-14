import { paths } from "@/data/paths";
import { concepts } from "@/data/concepts";
import { streakOf, type Progress } from "@/lib/progress";

export interface Achievement {
  id: string;
  title: string;
  hint: string;
  /** Avancement entre 0 et 1 (1 = obtenu). */
  progress: number;
}

const ratio = (n: number, of: number) => Math.min(1, of ? n / of : 0);

/** Les succès, calculés à partir de la progression (rien n'est stocké en plus). */
export function achievementsOf(p: Progress): Achievement[] {
  const lessonsDone = Object.keys(p.lessons).length;
  const perfect = Object.values(p.lessons).filter((s) => s === 3).length;
  const pathsDone = paths.filter((path) => path.lessons.every((l) => p.lessons[`${path.slug}/${l.slug}`] !== undefined)).length;
  const questionPathsDone = paths.filter(
    (path) => path.kind === "question" && path.lessons.every((l) => p.lessons[`${path.slug}/${l.slug}`] !== undefined),
  ).length;
  const daily = Object.keys(p.exercises).filter((k) => k.startsWith("defi:")).length;
  const dissertations = Object.keys(p.exercises).filter((k) => k.startsWith("dissertation:")).length;
  const anchored = Object.values(p.review).filter((r) => r.box >= 3).length;
  const longestStreak = (() => {
    const days = [...p.days].sort();
    let best = 0;
    let run = 0;
    let prev: Date | null = null;
    for (const d of days) {
      const cur = new Date(`${d}T12:00:00`);
      run = prev && Math.round((cur.getTime() - prev.getTime()) / 86400000) === 1 ? run + 1 : 1;
      best = Math.max(best, run);
      prev = cur;
    }
    return Math.max(best, streakOf(p));
  })();

  return [
    { id: "seuil", title: "Le seuil", hint: "Termine ta première leçon.", progress: ratio(lessonsDone, 1) },
    { id: "parcours", title: "Le chemin parcouru", hint: "Termine un parcours entier.", progress: ratio(pathsDone, 1) },
    { id: "questions", title: "Penser par problèmes", hint: "Termine deux parcours « Grandes questions ».", progress: ratio(questionPathsDone, 2) },
    { id: "sans-faute", title: "Sans faute", hint: "Obtiens 3/3 au quiz de cinq leçons.", progress: ratio(perfect, 5) },
    { id: "encyclopediste", title: "L'encyclopédiste", hint: "Termine toutes les leçons.", progress: ratio(lessonsDone, paths.reduce((n, x) => n + x.lessons.length, 0)) },
    { id: "assiduite", title: "L'assiduité", hint: "Atteins une série de sept jours.", progress: ratio(longestStreak, 7) },
    { id: "defis", title: "Le rendez-vous", hint: "Relève dix défis du jour.", progress: ratio(daily, 10) },
    { id: "lexique", title: "La mémoire vive", hint: `Ancre durablement ${Math.min(20, concepts.length)} notions en révision.`, progress: ratio(anchored, Math.min(20, concepts.length)) },
    { id: "dialecticien", title: "Le dialecticien", hint: "Obtiens au moins 80 % à la chasse aux sophismes.", progress: (p.exercises["sophismes"] ?? 0) >= 80 ? 1 : (p.exercises["sophismes"] ?? 0) / 80 },
    { id: "plume", title: "La plume", hint: "Travaille trois sujets de dissertation.", progress: ratio(dissertations, 3) },
    { id: "banquet", title: "Le banquet", hint: "Dialogue avec dix philosophes.", progress: ratio(p.met.length, 10) },
    { id: "agora", title: "L'arbitre de l'Agora", hint: "Arbitre trois débats.", progress: ratio(p.debates, 3) },
  ];
}
