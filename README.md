# MÉMOIRE 2046

**Le musée des réussites de l’Humanité, 2006–2046.** Une expérience éditoriale en français, conçue et produite par l’équipe **Gemba** pour le défi Toyota de la Nuit de l’Info 2026.

Neuf archives sourcées racontent des ruptures scientifiques, techniques et collectives. Trois fictions clairement identifiées invitent ensuite chaque visiteur à choisir le futur plutôt qu’à le subir.

## Visiter

- **Collection** : recherche insensible aux accents, filtres par salle et par temporalité.
- **Cartels** : récit, héritage, crédit et source primaire dans une boîte de dialogue native.
- **Visite guidée** : parcours borné, commandes précédent/suivant et raccourcis fléchés.
- **Atelier des futurs** : manifeste personnel et lien de partage, sans compte ni serveur.
- **Préférences** : thème clair/sombre conservé localement, stockage indisponible toléré.

Aucune fiction post-2026 n’est présentée comme un fait. Les textes éditoriaux renvoient aux sources listées dans chaque cartel ; les crédits visuels et typographiques sont dans [`public/NOTICE.txt`](public/NOTICE.txt).

## Démarrer

Prérequis : **Node.js 22.12+** (Node 24 utilisé par la CI).

```bash
npm ci
npm run dev
```

Le serveur Vite accepte les arguments habituels, par exemple `npm run dev -- --port 7100`.

## Fabriquer sans détériorer

```bash
npm run typecheck   # TypeScript strict, sans émission
npm test            # tests unitaires et d’intégration
npm run coverage    # LCOV + JSON, seuils bloquants
npm run build       # vérification des types + bundle de production
npm run check       # porte complète : types + couverture + build
npm run audit       # vulnérabilités hautes/critiques bloquantes
```

Les seuils de couverture sont **95 %** pour les instructions, fonctions et lignes, et **90 %** pour les branches. Ils ne doivent pas être abaissés pour faire passer un changement. `src/main.ts`, qui ne fait qu’amorcer l’application, est le seul fichier exclu du rapport local ; aucune exclusion SonarCloud n’est configurée.

La chaîne indépendante [`.github/workflows/factory.yml`](.github/workflows/factory.yml) rejoue cette porte sur Ubuntu, audite les dépendances et publie les rapports. Le fichier d’appel officiel Toyota est ajouté **strictement tel quel** après génération par le bot d’inscription ; il ne doit jamais être reconstruit à la main.

## Architecture

```text
src/
  domain/       catalogue, filtres, visite, manifeste, stockage
  ui/           rendu DOM sûr, cartels, préférences
  app.ts        orchestration des interactions
  main.ts       amorçage uniquement
  style.css     système visuel responsive et impression
tests/          domaine + intégration de la page réelle
public/         médias et polices locaux, licences, en-têtes
docs/           architecture, accessibilité et preuve qualité
```

- **Zéro dépendance de production** : TypeScript et les outils de test/build sont des dépendances de développement.
- **DOM sûr** : contenu créé avec `createElement` et `textContent`, pas de HTML injecté depuis les entrées.
- **Confidentialité par défaut** : aucun traceur, aucune API applicative, aucun envoi de données.
- **Médias locaux** : pas de dépendance visuelle à un CDN tiers.

Les décisions et le modèle de menace sont décrits dans [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), les vérifications humaines dans [`docs/ACCESSIBILITY.md`](docs/ACCESSIBILITY.md) et la preuve reproductible dans [`docs/QUALITY.md`](docs/QUALITY.md).

## Contribuer

Consultez [`CONTRIBUTING.md`](CONTRIBUTING.md) et [`SECURITY.md`](SECURITY.md). Chaque incrément doit être petit, testé, explicable et laisser la ligne plus propre qu’il ne l’a trouvée.

## Licence

Code sous [licence MIT](LICENSE). Les polices et photographies conservent leurs licences respectives, détaillées dans [`public/NOTICE.txt`](public/NOTICE.txt).
