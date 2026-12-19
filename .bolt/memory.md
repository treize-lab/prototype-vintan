# Project memory

## Product intent & audience

- Site d'agence de gestion d'athlètes de football (players/athletes showcase, section « Players Who Trust Us »).
- Audience : joueurs de football et prospects évaluant l'agence ; le site sert de vitrine des athlètes représentés.

## Brand personality & voice

- Ton professionnel et premium, orienté sport de haut niveau.
- UI en anglais (ex. « Players Who Trust Us ») ; communication utilisateur en français.

## Visual design & UX direction

- Stack : React + Vite, JSX, Tailwind CSS, lucide-react pour les icônes/logos (pas d'autres packages UI sauf nécessité — voir `.bolt/prompt`).
- Galeries photos par athlète : chaque joueur possède sa propre galerie (6 photos distinctes, portraits + entraînement + match, photos de football libres de droits, sources variées).
- Pattern galerie : grande photo principale avec animation de fondu au changement, vignettes cliquables en dessous, vignette active soulignée en or, compteur de photos (icône appareil photo) sur l'image principale.
- Couleur d'accent or utilisée pour l'état actif/sélection.
- Éviter la réutilisation des mêmes photos d'une carte à l'autre ; privilégier la variété visuelle par carte.

## Decisions, constraints & rationale

- Chaque athlète a ≥ 5 photos (implémenté : 6) pour éviter la répétition visuelle d'un stock limité (~8 photos réutilisées au départ).
- Galerie interactive intégrée directement dans la carte joueur (pas de page dédiée).
- Build vérifié après chaque modification structurelle majeure.

## Open questions & assumptions

- Hypothèse : les photos de stock libres de droits suffisent ; pas encore de vraies photos/contenu fourni par l'agence.
- Nom des joueurs et contenu textuel = placeholder, à confirmer.
- Ouvert : besoin éventuel d'une vue plein écran/lightbox au-delà des vignettes cliquables.