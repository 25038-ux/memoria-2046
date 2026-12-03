# Preuve qualité

## Porte locale reproductible

```bash
npm ci
npm run check
npm run audit
git diff --check
```

La commande `npm run coverage` produit :

- `coverage/lcov.info` pour SonarCloud ;
- `coverage/coverage-summary.json` pour une lecture machine ;
- le rapport console pour la revue humaine.

Seuils : instructions/lignes/fonctions **95 %**, branches **90 %**. Le build doit réussir sans avertissement de sécurité connu et l’audit sans vulnérabilité haute ou critique.

## Preuves distantes à attacher à la livraison

Les seuls résultats officiels sont ceux des runs GitHub et du leaderboard Toyota. À vérifier, sans extrapolation :

1. `Factory — vérification indépendante` vert, artefacts `factory-coverage` et `museum-dist` présents.
2. Workflow d’appel Toyota identique au bloc généré dans l’issue d’inscription.
3. Artefacts Toyota `test-results`, `coverage-reports` et `trivy-report` présents.
4. Quality Gate SonarCloud vert, maintenabilité A, sécurité A, couverture au moins 60 %.
5. Au moins 20 commits dans la fenêtre officielle, `main` protégée par le Quality Gate.
6. Entrée Gemba éligible sur le leaderboard, avec horodatage et décomposition du score.

## Registre Kaizen

Chaque itération consigne : défaut ou risque, preuve, changement minimal, nouveau contrôle, résultat. Les corrections réelles sont préférées aux changements cosmétiques. Aucun échec n’est provoqué pour gagner des points de résilience.

## Revue finale

- sources primaires et licences accessibles ;
- absence de secrets et de contenu généré dans le suivi Git ;
- interaction réelle à petit et grand écran ;
- documentation cohérente avec les mesures observées ;
- rapport jury fondé sur les artefacts, jamais sur des badges inventés.
