# Web48 Remix #2 · Nanna's Bakery (concept non officiel)

Site démo bilingue (FR/EN) pour Nanna's Bakery / Boulangerie Mémère, 608 Mountain Rd, Moncton.
Réalisé par Web48. Non affilié à Nanna's Bakery.

## Idée
La boulangerie a une file jusqu'à la porte et tout est derrière le comptoir avec des étiquettes écrites à la main.
Le site répond à ça :
- **Aujourd'hui au comptoir** : ce qui est sorti du four, en quatre colonnes, avec « disponible / presque épuisé / demain ».
- **Réservez avant la file** : on compose sa commande des fêtes, un bon de commande se remplit en direct, puis on appelle pour confirmer.
- **La maison** : les classiques (tartes, muffins, pain, carrés) en galerie éditoriale.
- **Nous trouver** : adresse, itinéraire Google Maps, barre d'appel fixe sur mobile.

## Style
Éditorial et sobre : grande typographie, filets fins, beaucoup d'air, vraies photos.
- Couleurs : papier #F2EBDF, papier foncé #E8DECD, encre #1E1916, bordeaux #7A1F2B (la couleur de leur logo).
- Polices : Newsreader (titres et menu), Hanken Grotesk (texte et étiquettes).
- Photos d'illustration Unsplash (licence Unsplash), chargées depuis images.unsplash.com. Ce ne sont pas les produits de la boulangerie : à remplacer par leurs vraies photos. Aucun logo de la boulangerie.

## Technique
HTML, CSS et JS sans dépendance ni build. Compatible GitHub Pages.
- Langue gardée dans localStorage (clé `nanna-lang`).
- Accessibilité : contrastes AA, focus visible, textes alternatifs FR/EN, cibles de 44 px, `prefers-reduced-motion`.

## À compléter
- `js/main.js` : la constante `PHONE` est vide. Y mettre le numéro de leur fiche Google (format +1506…). Tant qu'elle est vide, « Appeler » mène à la section « Nous trouver ».
- Les photos sont des images d'illustration : les remplacer par celles de la boulangerie.
- Les produits du comptoir et de la commande sont des exemples typiques (pains, tartes, muffins, carrés, biscuits), pas leur vrai menu du jour.

## Historique
- v1 (déc. 2026) : première version.
- v2 (déc. 2026) : refonte éditoriale, plus sobre : vraies photos, menu en colonnes, illustrations et effets « fait main » retirés.
