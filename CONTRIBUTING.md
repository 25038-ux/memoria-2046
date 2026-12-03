# Contribuer à la ligne Gemba

## Le contrat de production

1. **Gemba** — reproduire le comportement avant de modifier le code.
2. **Jidoka** — arrêter la ligne au premier défaut ; ne jamais masquer un test rouge.
3. **Poka-yoke** — préférer un type, une borne ou un test qui empêche la régression.
4. **Kaizen** — livrer un petit incrément complet plutôt qu’un grand lot tardif.
5. **Heijunka** — conserver des commits lisibles et réguliers, sans rafales artificielles.

## Avant chaque commit

```bash
npm run check
npm run audit
git diff --check
```

Vérifiez aussi les parcours touchés dans le navigateur. Un test automatisé ne prouve ni la qualité éditoriale ni l’aisance d’usage.

## Un bon incrément

- une intention exprimée par le message de commit (`feat`, `fix`, `test`, `docs`, `build`, `refactor`, `perf`) ;
- les tests de comportement qui prouvent l’intention ;
- les sources et licences pour tout nouveau contenu ;
- aucune clé, aucun token, aucune donnée personnelle ;
- aucune baisse des seuils de couverture ni suppression de contrôle.

Les messages suivent la forme `type(portée): intention observable`, en minuscules après le préfixe. Ne commitez pas `node_modules`, `dist`, `coverage` ni les fichiers d’environnement.

## Ajouter une œuvre

1. Compléter `src/domain/catalogue.ts` avec un identifiant unique et une source primaire HTTPS.
2. Pour une archive, vérifier la date et le récit à la source ; pour une projection, utiliser `era: 'projection'` et un texte conditionnel.
3. Ajouter tout média local avec auteur, licence et lien dans `public/NOTICE.txt`.
4. Faire passer `validateCatalogue`, puis tester la recherche, le cartel et la visite si nécessaire.

## Revue humaine minimale

Clavier seul, focus visible, zoom 200 %, largeur 320 px, thème clair et sombre, réduction des animations, lecteur d’écran sur les changements dynamiques. La cible est WCAG 2.2 AA ; ne déclarez une conformité qu’après un audit complet documenté.
