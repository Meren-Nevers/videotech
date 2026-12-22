# Ma Vidéothèque — site statique local

Site de vidéothèque 100 % statique (HTML + CSS + JavaScript vanilla, sans
aucune dépendance, sans build, sans serveur). Il suffit d'ouvrir
`index.html` dans un navigateur (protocole `file://`).

## Arborescence

```
videotheque/
├── index.html            # Accueil : bannière aléatoire + 50 vidéos les plus récentes
├── acteurs.html          # Vidéos groupées par acteur + filtres A-Z
├── style.css             # Feuille de style unique (toutes les pages)
├── catalogue.js          # <<< VOS MÉTADONNÉES VIDÉO ICI (tableau CATALOGUE)
├── script.js             # Comportements communs + liste SIDES à compléter
├── LISEZ-MOI.md
├── pages/
│   ├── page1.html        # Catalogue, vidéos de la page 1
│   ├── ...               # page2.html à page10.html : gabarit identique,
│   └── page10.html       # seul data-num / le titre changent
├── videos/               # <<< VOS FICHIERS VIDÉO ICI (démos : video-01..24.mp4)
└── images/
    ├── img1.png … img44.png   # Illustrations (posters, bannière, fonds de sections)
    └── sides/
        └── side1.png … side8.png  # Décor latéral aléatoire (liste SIDES dans script.js)
```

## Mode d'emploi

1. **Vos vidéos** : copiez vos fichiers dans `videos/` (ex. `videos/mon-film.mp4`).
   Vous pouvez supprimer les `video-01.mp4` … `video-24.mp4` de démonstration.
2. **Vos métadonnées** : dans `catalogue.js`, remplacez les entrées de
   démonstration du tableau `CATALOGUE` par les vôtres (bloc de commentaires
   « ZONE À PERSONNALISER » en tête de fichier). Une entrée par vidéo :
   `fichier`, `titre`, `acteurs`, `date` (AAAA-MM-JJ), `duree`, `page`,
   `description`, `poster` (optionnel). L'accueil, les pages 1 à 10 et la page
   Acteurs se mettent à jour automatiquement — ne touchez pas au HTML.
   - Si toutes les entrées ont un champ `page` valide (1 à 10), il est utilisé.
   - Sinon, la répartition sur les 10 pages est calculée automatiquement
     (découpage uniforme dans l'ordre du catalogue).
3. **Images latérales aléatoires** : déposez vos images dans `images/sides/`,
   puis complétez le tableau `SIDES` en tête de `script.js` (bloc
   « CONFIGURATION À PERSONNALISER ») avec leurs chemins, et retirez les
   entrées de démonstration devenues invalides. À chaque chargement de page,
   une image est tirée au hasard pour le côté gauche et une pour le côté droit.
4. **Illustrations** : remplacez `images/img1.png` … `img44.png` par vos
   propres visuels (mêmes noms) pour la bannière d'accueil (image aléatoire à
   chaque chargement), les posters des cartes et les fonds des sections
   « Acteurs ». Vous pouvez aussi ajuster la liste `IMAGES_DECOR` dans
   `script.js`.

## Fonctionnement

- **Cartes** : vignette `<video preload="metadata" muted playsinline>` (la
  frame sert de vignette, avec `poster` en secours). Au survol : lecture muette
  automatique ; au retrait : pause et retour au début.
- **Lightbox maison** : clic sur une carte (ou touche Entrée) → lecture avec
  contrôles natifs. Fermeture par la croix, la touche Échap ou un clic sur le
  fond.
- **Pages de catalogue** : navigation « Précédent / 1 … 10 / Suivant » en bas
  de page, page active surlignée. Les pages dans `pages/` utilisent
  `<base href="../">` pour que tous les chemins restent relatifs à la racine.
- **Page Acteurs** : acteurs triés par nombre de vidéos décroissant, barre de
  lettres A-Z avec défilement doux sans rechargement.
- **Decoration** : deux images de `images/sides/` tirées au hasard
  (`Math.random`) à chaque chargement, masquées sur mobile.
