# Architecture et décisions de production

## Intention

Le produit est un musée, pas un tableau de bord. La hiérarchie privilégie donc la lecture, les sources et la distinction entre archives et fictions. La technique doit rester presque invisible : peu de code, aucun service obligatoire, aucune dépendance d’exécution.

## Frontières

| Couche | Responsabilité | Ne doit pas |
| --- | --- | --- |
| `domain` | Invariants, filtrage, navigation, manifeste | Lire le DOM ou le navigateur |
| `ui` | Créer des éléments sûrs et accessibles | Contenir les règles du catalogue |
| `app` | Connecter les événements et orchestrer | Injecter du HTML ou porter les invariants |
| `main` | Démarrer une fois le DOM prêt | Contenir de la logique testable |
| `public` | Fournir médias, polices et politiques statiques | Exiger un service tiers |

Le domaine est testé sans navigateur réel. Les tests d’intégration chargent le véritable `index.html`, retirent uniquement ses ressources exécutables/style (déjà importés par le harnais), puis exercent `initApp`. Chaque document est rouvert pour éviter toute fuite d’état entre scénarios.

## Décisions

### TypeScript strict et Vitest

Le typage rend les salles, temporalités et états de visite explicites. Vitest produit LCOV, le format attendu par la chaîne Toyota. Les seuils bloquants empêchent une baisse silencieuse.

### DOM natif plutôt que framework

L’expérience tient dans un petit graphe d’interactions. Le DOM natif réduit le bundle, la surface de maintenance et le nombre de dépendances. Les données du catalogue et les entrées du manifeste sont écrites avec `textContent`.

### `<dialog>` natif

Le navigateur fournit le piège de focus, la fermeture par Échap et la sémantique de dialogue. Le code ne reproduit pas ces mécanismes. Un clic sur la toile de fond est distingué d’un clic dans le contenu.

### Aucun backend

Le musée et l’atelier n’ont pas besoin de collecter de données. Le partage encode uniquement les choix validés dans l’URL. Le thème est lu via un parseur strict et les erreurs de stockage sont contenues.

### Médias locaux et sobriété

Les polices latines variables et les images redimensionnées évitent les requêtes tierces. Les images de galerie sont chargées paresseusement ; la première est prioritaire. `prefers-reduced-motion` supprime les mouvements non essentiels.

## Modèle de menace

- **XSS via nom ou paramètres** : listes fermées et `textContent` ; aucun HTML de visiteur.
- **Lien malveillant** : sources fixes, HTTPS, `noopener noreferrer` pour les cibles externes.
- **Stockage corrompu ou interdit** : valeur parsée, repli système, exceptions contenues.
- **Navigation infinie de la visite** : indices bornés et entrées numériques finies.
- **Supply chain** : lockfile, versions exactes, audit npm et scan Trivy Toyota.
- **Framing / contenu mixte** : en-têtes CSP, anti-framing et mise à niveau HTTPS sur hébergeur compatible.

## Limites assumées

L’accessibilité automatisée ne prouve pas une conformité WCAG. La gestion des en-têtes dépend de l’hébergeur. Les liens externes peuvent évoluer ; la provenance et la date de consultation doivent être revues avant livraison. La couverture mesure l’exécution du code, pas la justesse éditoriale ni la qualité perçue.
