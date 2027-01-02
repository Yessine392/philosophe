# Philosophe

**Deviens philosophe en dialoguant avec les siècles.**

Une application web pour apprendre la philosophie, d'Héraclite à Foucault et de Confucius à Fanon, puis en discuter directement avec les penseurs, incarnés par Claude à partir de leurs œuvres.

## Ce qu'on y trouve

- **Parcours** : 7 parcours, 21 leçons (présocratiques, sagesses antiques, Asie, falsafa et scolastique, raison moderne, XIXe siècle, XXe siècle). Chaque leçon a une méditation à écrire et un quiz.
- **Philosophes** : 90 fiches, de Protagoras à Wiredu, de Mozi et Shankara à Dōgen, Christine de Pizan, Zera Yacob, Amo, Olympe de Gouges, Du Bois ou Césaire (vie, idées clés, œuvres, citations, concepts), avec recherche et filtres par époque et tradition.
- **Dialogue** : conversation en streaming avec chaque philosophe. Le persona s'appuie sur ses œuvres réelles, refuse d'inventer des citations, assume ses zones d'ombre et pousse l'élève à penser par lui-même. Cinq manières de dialoguer : conversation, maïeutique, contradiction, lecture commentée, oral noté. Les citations s'affichent en encadré avec leur référence précise.
- **Mémoire des échanges** : chaque philosophe se souvient des voyages précédents avec toi (et de ce que tu as demandé aux autres) ; un court résumé part avec chaque question, désactivable.
- **Le Cercle** : une phrase, autant de philosophes que voulu ; puis un second tour où ils se répondent nommément, et une « carte du cercle » dressée par le professeur.
- **Agora** : deux philosophes débattent d'une question, en débat libre, en disputatio scolastique ou en interrogatoire ; tu interviens en modérateur et tu demandes une synthèse.
- **Concepts** : 68 notions reliées aux penseurs qui les ont forgées.
- **Frise** : toute l'histoire de la pensée d'un seul regard.
- **Carnet** : rangs (de Curieux à Sage), points de sagesse, progression et pensées gardées. Tout est stocké dans le navigateur.

## Lancer le projet

```bash
npm install
cp .env.example .env.local   # puis renseigner ANTHROPIC_API_KEY
npm run dev
```

Ouvrir http://localhost:3000. **Sans clé, toute l'application fonctionne** : les philosophes répondent en mode bibliothèque (voir plus bas).

## Mode bibliothèque (sans API d'IA)

Sans `ANTHROPIC_API_KEY`, ou avec `PHILOSOPHE_MODE=bibliotheque`, les dialogues, le Cercle, l'Agora et la relecture de l'Atelier sont composés sans aucun appel à une IA, à partir de contenu écrit et relu :

- `src/data/bibliotheque/themes.ts` et `themes-plus.ts` : 77 questions, générales ou précises (bonheur, liberté, mort, Dieu, justice, vérité, mal, corps, histoire, argent, animal…), avec leurs mots-clés, distinctions, expériences de pensée et questions de relance ; `exercices.ts` : des exercices pratiques, à la manière des Anciens.
- `src/data/bibliotheque/positions-*.ts` : 1 115 positions de philosophes sur ces questions, à la première personne (paraphrases proches des textes, jamais présentées comme des citations). Chacun des 90 penseurs en a au moins trois.
- `src/lib/offline/schemas.ts` : les **schémas de pensée**. La forme d'une question dit comment y répondre : définition (« Qu'est-ce que… ? »), possibilité (« Peut-on… ? » : le fait et le droit), devoir (« Faut-il… ? » : nécessité, utilité, morale), valeur, alternative, rapport entre deux notions, origine (« Pourquoi… ? » : cause, raison, fin), but (« À quoi sert… ? »), chemin (« Comment… ? », avec un exercice), existence, question vécue, affirmation. Chaque schéma a son ouverture, sa distinction de méthode, son piège et ses relances ; l'Atelier s'en sert pour corriger la méthode de la dissertation selon le type de sujet.
- `src/data/bibliotheque/passages.json` : plus de 2 300 passages exacts tirés de traductions et d'œuvres du domaine public (38 philosophes, source Wikisource), avec œuvre, division et traducteur. L'orthographe ancienne est modernisée (« étoit » devient « était ») et les coquilles de numérisation sûres sont corrigées ; aucun mot n'est changé.
- `src/lib/offline/search.ts` : la recherche dans ces textes (BM25, racines françaises, familles de mots voisins) ; `relance.ts` : la lecture de la phrase exacte de l'élève (définition, raison, condition, opposition, généralisation…) pour y répondre.
- `scripts/corpus/` : la fabrication de `passages.json` à partir des pages Wikisource (`stems.ts`, puis `phares.py` pour les passages célèbres listés dans `phares.txt`, puis `extraire.py`).
- `src/lib/offline/` : le moteur qui reconnaît le schéma, le thème et l'intention, puis compose la réponse : position, citation attestée de la fiche, contradicteur, distinction ou exercice, relance. Les cinq modes de dialogue, le Cercle, l'Agora et l'Atelier ont chacun leur logique. `npm run check:data` vérifie aussi la bibliothèque et le classement de 62 questions types, puis simule des milliers de réponses et refuse toute citation absente de la bibliothèque (`scripts/check-bibliotheque.ts`).

Les réponses arrivent mot à mot, animent le tableau comme celles de l'IA, et l'interface signale le mode bibliothèque. Pour essayer en ligne de commande : `npx tsx scripts/try-bibliotheque.ts kant "Ai-je le droit de mentir ?"`.

## Déployer sur Vercel

Importer le dépôt sur vercel.com (Next.js est détecté automatiquement, aucune configuration). Sans variable d'environnement, l'application tourne en mode bibliothèque, gratuitement. Pour réactiver l'IA plus tard, ajouter `ANTHROPIC_API_KEY` dans les variables du projet Vercel.

## Technique

- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion.
- `src/data/` : tout le contenu (philosophes, concepts, parcours). `npm run check:data` vérifie les liens entre eux.
- `src/lib/persona.ts` : prompts des personas, de l'Agora, du Cercle et des synthèses ; `src/lib/modes.ts` : modes de dialogue et formats de débat ; `src/lib/requests.ts` : construction des requêtes, partagée par les routes et la version Artifact.
- `src/data/philosophers-more.ts` : les nouvelles voix, la langue de pensée de chacun et ses grands interlocuteurs.
- `src/app/api/dialogue`, `src/app/api/cercle` et `src/app/api/agora` : routes qui diffusent la réponse de Claude (`claude-opus-5-5` par défaut, réglable via `PHILOSOPHE_MODEL`) avec la réflexion adaptative et le repli automatique côté serveur en cas de refus.
