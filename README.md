# Web48 Remix #2 · Nanna's Bakery (concept non officiel)

Site démo bilingue (FR/EN) pour Nanna's Bakery / Boulangerie Mémère, 608 Mountain Rd, Moncton.
Réalisé par Web48. Non affilié à Nanna's Bakery.

## Idée
La boulangerie a une file jusqu'à la porte et tout est derrière le comptoir avec des étiquettes écrites à la main.
Le site répond à ça :
- **L'ardoise du jour** : ce qui est sorti du four, par catégorie, avec « Disponible / Presque épuisé / Demain ».
- **Réservez avant la file** : on compose sa commande des fêtes, un bon de commande se remplit en direct, puis on appelle pour confirmer.
- **Les classiques de Mémère** : quatre fiches recettes illustrées.
- **Nous trouver** : adresse, itinéraire Google Maps, barre d'appel fixe sur mobile.

## Style
Rétro chaleureux, façon fiches recettes de grand-maman.
- Couleurs : crème #F4E9D8, farine #FBF5EA, encre #2A1A14, bordeaux #7B1E2B, croûte #A0622D, beurre #E8B04A, bleuet #3E5C8A, ardoise #23302A.
- Polices : Fraunces (titres), Caveat (écriture à la main et craie), Work Sans (texte).
- Illustrations SVG originales dessinées pour ce concept (aucune photo, aucun logo de la boulangerie).

## Technique
HTML, CSS et JS sans dépendance ni build. Compatible GitHub Pages.
- Langue gardée dans localStorage (clé `nanna-lang`).
- Accessibilité : contrastes AA, focus visible, onglets au clavier, cibles de 44 px, `prefers-reduced-motion`.

## À compléter
- `js/main.js` : la constante `PHONE` est vide. Y mettre le numéro de leur fiche Google (format +1506…). Tant qu'elle est vide, « Appeler » mène à la section « Nous trouver ».
- Les produits de l'ardoise et de la commande sont des exemples typiques (pains, tartes, muffins, carrés, biscuits), pas leur vrai menu du jour.

## Historique
- v1 (déc. 2026) : première version.
