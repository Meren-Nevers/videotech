# Ma Vidéothèque — site statique local

Site 100 % statique (HTML + CSS + JavaScript vanilla, sans dépendance, sans
build et sans serveur). Ouvrez `index.html` dans un navigateur (`file://`).

## Arborescence

```
videotheque/
├── index.html            # 6 vidéos aléatoires + 50 vidéos les plus récentes
├── acteurs.html          # Vidéos groupées par acteur + filtres A-Z
├── style.css             # Feuille de style unique
├── catalogue.js          # Configuration, genres et métadonnées CATALOGUE
├── script.js             # Comportements communs et sélections aléatoires
├── LISEZ-MOI.md
├── pages/
│   ├── page1.html        # Page 1 : genre défini dans GENRES_PAR_PAGE
│   ├── ...               # page2.html à page10.html
│   └── page10.html       # Page 10
├── videos/
│   └── 1.mp4 … 24.mp4    # Démonstrations ; votre collection va jusqu'à 1553.mp4
└── images/
    ├── 1.gif … 44.gif    # Démonstrations ; votre collection va jusqu'à 1553.gif
    └── sides/
        └── image (1).jpg … image (8).jpg  # Démos ; collection jusqu'à 3197
```

## Passer à votre collection

1. **Vidéos et posters** : placez vos fichiers dans `videos/` sous les noms
   `1.mp4` à `1553.mp4`, et vos images dans `images/` sous les noms `1.gif` à
   `1553.gif`. Les fonctions `cheminVideo(n)` et `cheminImage(n)` de
   `catalogue.js` génèrent ces chemins.
2. **Métadonnées** : les 24 fiches de démonstration sont conservées. Ajoutez
   ou remplacez les entrées de `CATALOGUE` pour décrire vos vidéos : `fichier`,
   `titre`, `acteurs`, `date`, `duree`, `genres`, `description` et `poster`.
   Le site ne peut pas deviner ces informations à partir des seuls noms de
   fichiers en `file://`.
3. **Genres et pages** : modifiez `GENRES_PAR_PAGE` dans `catalogue.js`. La
   première valeur correspond à `pages/page1.html`, la deuxième à `page2.html`,
   etc. Renseignez `genres: ["Documentaire", "Voyage"]` sur une fiche pour
   l'afficher sur les deux pages correspondantes. La casse et les accents sont
   ignorés lors de la comparaison.
4. **Images de décoration** : placez vos sides dans `images/sides/`. La
   nomenclature par défaut est `image (1).jpg` à `image (3197).jpg`. Si vos
   fichiers sont nommés `images (1).jpg` avec un « s », changez seulement
   `PREFIXE_SIDE` dans `catalogue.js`.
5. **Mode démonstration** : `LIMITER_AUX_FICHIERS_DEMO` vaut `true` pour que le
   ZIP fourni reste fonctionnel avec ses petits assets. Passez-le à `false`
   dans `catalogue.js` pour tirer la bannière parmi vos 1553 GIF et les décors
   latéraux parmi vos 3197 JPG. Ce réglage ne génère pas les fiches vidéos :
   celles-ci restent à renseigner dans `CATALOGUE`.

## Fonctionnement

- **Accueil** : une sélection de 6 vidéos uniques est tirée au hasard parmi
  tout `CATALOGUE` à chaque chargement, puis les 50 dates les plus récentes
  sont affichées.
- **Cartes** : vignette `<video preload="metadata" muted playsinline>` avec
  poster GIF. Survol = aperçu muet ; retrait = pause et retour au début.
  Les genres sont visibles sous les acteurs.
- **Lightbox maison** : clic ou touche Entrée pour lire ; fermeture par la
  croix, Échap ou un clic sur le fond.
- **Pages de genres** : navigation « Précédent / 1 … 10 / Suivant ». Le titre
  et l'infobulle de chaque numéro indiquent le genre correspondant.
- **Page Acteurs** : acteurs triés par nombre de vidéos décroissant et barre
  A-Z avec défilement doux sans rechargement.
- **Décoration** : une image latérale gauche et une droite sont tirées au
  hasard à chaque chargement ; elles sont masquées sur mobile.
