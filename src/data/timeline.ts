import type { EraId, TraditionId } from "@/lib/types";

export interface TimelineEvent {
  year: number;
  /** Affichage de la date quand elle est approximative (« v. 387 av. J.-C. »). */
  when?: string;
  era: EraId;
  kind: "oeuvre" | "histoire";
  title: string;
  /** Philosophe concerné (slug), le cas échéant. */
  philosopher?: string;
  tradition?: TraditionId;
}

/** Œuvres majeures et événements qui jalonnent l'histoire de la pensée. */
export const timeline: TimelineEvent[] = [
  { year: -585, era: "antiquite", kind: "histoire", title: "Selon la tradition, Thalès prédit une éclipse de soleil", tradition: "occident" },
  { year: -399, era: "antiquite", kind: "histoire", title: "Procès et mort de Socrate à Athènes", philosopher: "socrate" },
  { year: -387, when: "v. 387 av. J.-C.", era: "antiquite", kind: "histoire", title: "Platon fonde l'Académie", philosopher: "platon" },
  { year: -335, era: "antiquite", kind: "histoire", title: "Aristote fonde le Lycée", philosopher: "aristote" },
  { year: -331, era: "antiquite", kind: "histoire", title: "Fondation d'Alexandrie par Alexandre le Grand", tradition: "occident" },
  { year: -306, when: "v. 306 av. J.-C.", era: "antiquite", kind: "histoire", title: "Épicure ouvre le Jardin à Athènes", philosopher: "epicure" },
  { year: -136, era: "antiquite", kind: "histoire", title: "Sous l'empereur Wudi, le confucianisme devient doctrine officielle des Han", tradition: "orient" },
  { year: 64, when: "v. 62-65", era: "antiquite", kind: "oeuvre", title: "Sénèque écrit les Lettres à Lucilius", philosopher: "seneque" },
  { year: 175, when: "v. 170-180", era: "antiquite", kind: "oeuvre", title: "Marc Aurèle écrit ses Pensées pour moi-même", philosopher: "marc-aurele" },
  { year: 398, when: "v. 397-401", era: "medieval", kind: "oeuvre", title: "Augustin, Les Confessions", philosopher: "augustin" },
  { year: 415, era: "antiquite", kind: "histoire", title: "Assassinat d'Hypatie à Alexandrie", philosopher: "hypatie" },
  { year: 830, when: "v. 830", era: "medieval", kind: "histoire", title: "À Bagdad, la Maison de la sagesse traduit les savants grecs en arabe", tradition: "islam" },
  { year: 1027, when: "v. 1020-1027", era: "medieval", kind: "oeuvre", title: "Avicenne, Le Livre de la guérison", philosopher: "avicenne" },
  { year: 1095, era: "medieval", kind: "histoire", title: "Crise de doute d'Al-Ghazâlî, qui quitte sa chaire de Bagdad", philosopher: "al-ghazali" },
  { year: 1180, when: "v. 1180", era: "medieval", kind: "oeuvre", title: "Averroès, L'Incohérence de l'Incohérence", philosopher: "averroes" },
  { year: 1190, when: "v. 1190", era: "medieval", kind: "oeuvre", title: "Maïmonide, Le Guide des égarés", philosopher: "maimonide" },
  { year: 1265, era: "medieval", kind: "oeuvre", title: "Thomas d'Aquin commence la Somme théologique", philosopher: "thomas-d-aquin" },
  { year: 1377, era: "medieval", kind: "oeuvre", title: "Ibn Khaldoun, la Muqaddima", philosopher: "ibn-khaldoun" },
  { year: 1454, when: "v. 1454", era: "renaissance", kind: "histoire", title: "Gutenberg imprime à Mayence : le livre change le savoir", tradition: "occident" },
  { year: 1513, era: "renaissance", kind: "oeuvre", title: "Machiavel écrit Le Prince", philosopher: "machiavel" },
  { year: 1543, era: "renaissance", kind: "histoire", title: "Copernic place le Soleil au centre du monde", tradition: "occident" },
  { year: 1580, era: "renaissance", kind: "oeuvre", title: "Première édition des Essais de Montaigne", philosopher: "montaigne" },
  { year: 1633, era: "renaissance", kind: "histoire", title: "Condamnation de Galilée par l'Inquisition", tradition: "occident" },
  { year: 1637, era: "renaissance", kind: "oeuvre", title: "Descartes, Discours de la méthode", philosopher: "descartes" },
  { year: 1651, era: "renaissance", kind: "oeuvre", title: "Hobbes, Léviathan", philosopher: "hobbes" },
  { year: 1670, era: "renaissance", kind: "oeuvre", title: "Publication posthume des Pensées de Pascal", philosopher: "pascal" },
  { year: 1677, era: "renaissance", kind: "oeuvre", title: "Publication posthume de l'Éthique de Spinoza", philosopher: "spinoza" },
  { year: 1687, era: "renaissance", kind: "histoire", title: "Newton, Principes mathématiques de la philosophie naturelle", tradition: "occident" },
  { year: 1690, era: "renaissance", kind: "oeuvre", title: "Locke, Essai sur l'entendement humain et Second Traité", philosopher: "locke" },
  { year: 1748, era: "lumieres", kind: "oeuvre", title: "Hume, Enquête sur l'entendement humain", philosopher: "hume" },
  { year: 1751, era: "lumieres", kind: "histoire", title: "Premier volume de l'Encyclopédie de Diderot et d'Alembert", tradition: "occident" },
  { year: 1759, era: "lumieres", kind: "oeuvre", title: "Voltaire, Candide", philosopher: "voltaire" },
  { year: 1762, era: "lumieres", kind: "oeuvre", title: "Rousseau, Du contrat social et Émile", philosopher: "rousseau" },
  { year: 1781, era: "lumieres", kind: "oeuvre", title: "Kant, Critique de la raison pure", philosopher: "kant" },
  { year: 1789, era: "lumieres", kind: "histoire", title: "Révolution française et Déclaration des droits de l'homme et du citoyen", tradition: "occident" },
  { year: 1792, era: "lumieres", kind: "oeuvre", title: "Wollstonecraft, Défense des droits de la femme", philosopher: "wollstonecraft" },
  { year: 1807, era: "xixe", kind: "oeuvre", title: "Hegel, Phénoménologie de l'esprit", philosopher: "hegel" },
  { year: 1819, era: "xixe", kind: "oeuvre", title: "Schopenhauer, Le Monde comme volonté et comme représentation", philosopher: "schopenhauer" },
  { year: 1843, era: "xixe", kind: "oeuvre", title: "Kierkegaard, Ou bien… ou bien", philosopher: "kierkegaard" },
  { year: 1848, era: "xixe", kind: "oeuvre", title: "Marx et Engels, Manifeste du parti communiste", philosopher: "marx" },
  { year: 1859, era: "xixe", kind: "oeuvre", title: "Mill, De la liberté ; la même année, Darwin publie L'Origine des espèces", philosopher: "mill" },
  { year: 1883, era: "xixe", kind: "oeuvre", title: "Nietzsche, Ainsi parlait Zarathoustra (première partie)", philosopher: "nietzsche" },
  { year: 1889, era: "xixe", kind: "oeuvre", title: "Bergson, Essai sur les données immédiates de la conscience", philosopher: "bergson" },
  { year: 1900, era: "contemporain", kind: "histoire", title: "Freud, L'Interprétation du rêve : la découverte de l'inconscient", tradition: "occident" },
  { year: 1911, era: "contemporain", kind: "oeuvre", title: "Nishida, Étude sur le bien", philosopher: "nishida" },
  { year: 1921, era: "contemporain", kind: "oeuvre", title: "Wittgenstein, Tractatus logico-philosophicus", philosopher: "wittgenstein" },
  { year: 1927, era: "contemporain", kind: "oeuvre", title: "Heidegger, Être et Temps", philosopher: "heidegger" },
  { year: 1942, era: "contemporain", kind: "oeuvre", title: "Camus, Le Mythe de Sisyphe", philosopher: "camus" },
  { year: 1943, era: "contemporain", kind: "oeuvre", title: "Sartre, L'Être et le Néant", philosopher: "sartre" },
  { year: 1945, era: "contemporain", kind: "histoire", title: "Fin de la Seconde Guerre mondiale, Hiroshima, découverte des camps", tradition: "occident" },
  { year: 1949, era: "contemporain", kind: "oeuvre", title: "Beauvoir, Le Deuxième Sexe", philosopher: "beauvoir" },
  { year: 1952, era: "contemporain", kind: "oeuvre", title: "Fanon, Peau noire, masques blancs", philosopher: "fanon" },
  { year: 1958, era: "contemporain", kind: "oeuvre", title: "Arendt, Condition de l'homme moderne", philosopher: "arendt" },
  { year: 1961, era: "contemporain", kind: "oeuvre", title: "Levinas, Totalité et Infini", philosopher: "levinas" },
  { year: 1963, era: "contemporain", kind: "oeuvre", title: "Arendt, Eichmann à Jérusalem", philosopher: "arendt" },
  { year: 1975, era: "contemporain", kind: "oeuvre", title: "Foucault, Surveiller et punir", philosopher: "foucault" },
];
