# Sécurité

## Signaler un défaut

N’ouvrez pas d’issue publique pour une vulnérabilité exploitable. Utilisez l’avis de sécurité privé GitHub du dépôt lorsque cette fonction est disponible, ou contactez le propriétaire du dépôt par un canal privé. Incluez la version, le scénario de reproduction et l’impact ; retirez toute donnée sensible.

## Périmètre

MÉMOIRE 2046 est une application statique sans backend, compte, analyse d’audience ou dépendance de production. Le seul stockage applicatif est la préférence de thème dans `localStorage`. Le manifeste reste dans le navigateur ; seul le lien explicitement copié contient ses choix.

## Garde-fous

- entrées bornées et choix validés contre des listes fermées ;
- rendu avec les API DOM sûres, sans `innerHTML` dans le code de production ;
- liens de sources limités aux URL HTTPS du catalogue relu ;
- attributs `noopener noreferrer` sur les liens ouvrant un onglet ;
- politique de sécurité de contenu et en-têtes anti-framing dans `public/_headers` ;
- dépendances verrouillées par `package-lock.json` et audit bloquant en CI ;
- secrets uniquement dans GitHub Actions, jamais dans le code ou les issues.

Les en-têtes `_headers` sont appliqués par les hébergeurs compatibles. Pour un autre hébergeur, reproduisez-les dans sa configuration : leur simple présence dans le dépôt ne garantit pas leur émission HTTP.

## Dépendances et chaîne d’appel

`npm audit --audit-level=high` doit rester vert. Le scan Toyota/Trivy constitue une seconde porte indépendante. Le secret `SONAR_TOKEN` appartient à l’équipe et ne doit jamais être journalisé. Le workflow officiel d’appel est copié sans modification ; toute évolution de sécurité passe par la chaîne indépendante `factory.yml`, pas par une altération du fichier officiel.
