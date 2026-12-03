# Accessibilité — cible WCAG 2.2 AA

Ce document distingue les mécanismes implémentés, les vérifications automatisées et les contrôles humains. Il ne constitue pas une déclaration de conformité.

## Mécanismes

- langue `fr`, titre unique, landmarks et hiérarchie de titres ;
- lien d’évitement vers le contenu principal ;
- formulaires avec labels, groupes et légendes ;
- statut du nombre de résultats en région live ;
- boutons nommés avec le titre et l’année de chaque œuvre ;
- `<dialog>` natif, fermeture explicite et Échap ;
- visite annoncée par une région live et une barre de progression nommée ;
- thème avec `aria-pressed` et nom d’action dynamique ;
- focus visible, cibles principales d’au moins 44 px ;
- thèmes clair/sombre et prise en charge de `prefers-reduced-motion` ;
- mise en page à partir de 320 px, contenu textuel réel et zoom navigateur libre ;
- alternatives descriptives et crédits pour les images porteuses d’information.

## Protocole manuel avant livraison

- [ ] Tout parcourir au clavier, dans les deux sens, sans piège hors dialogue.
- [ ] Vérifier le retour du focus après fermeture d’un cartel et de la visite.
- [ ] Tester NVDA + Firefox ou JAWS + Chrome : titres, filtres, dialogue, manifeste.
- [ ] Vérifier le zoom 200 % et le reflow à 320 CSS px sans défilement horizontal.
- [ ] Contrôler les contrastes des textes, icônes, focus et états dans les deux thèmes.
- [ ] Vérifier les messages d’erreur et la copie refusée avec un lecteur d’écran.
- [ ] Tester la réduction des animations et l’impression.
- [ ] Faire relire les fictions : leur statut doit être perceptible sans la couleur.

## Vérifications observées

Les tests d’intégration exercent filtres, dialogue, navigation au clavier de la visite, formulaire, refus de valeurs forgées, copie et préférences. Une inspection Chromium à 1440 px et 390 px vérifie les landmarks, les noms accessibles, l’absence de débordement horizontal et les interactions principales. Ces observations ne remplacent pas les cases humaines ci-dessus.
