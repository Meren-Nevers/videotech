# Ma Vidéothèque — site statique local

Site 100 % statique (HTML + CSS + JavaScript vanilla, sans dépendance, sans
build et sans serveur). Ouvrez `index.html` dans un navigateur (`file://`).

## Arborescence

```
videotheque/
├── index.html            # 8 vidéos aléatoires + 50 vidéos récentes
├── acteurs.html          # Annuaire photo cliquable + sections + filtres A-Z
├── style.css             # Feuille de style unique
├── catalogue.js          # Catégories, photos acteurs et fiches CATALOGUE
├── script.js             # Comportements communs et sélections aléatoires
├── LISEZ-MOI.md
├── pages/
│   ├── page1.html        # Catégorie 1 définie dans CATEGORIES_PAR_PAGE
│   ├── ...               # page2.html à page10.html
│   └── page10.html       # Catégorie 10
├── videos/
│   └── 1.mp4 … 24.mp4    # Démos ; votre collection va jusqu'à 1553.mp4
└── images/
    └── sides/
        └── image (1).jpg … image (8).jpg  # Démos ; collection jusqu'à 3197
```

## Classer les vidéos par contenu

1. Dans `catalogue.js`, modifiez `CATEGORIES_PAR_PAGE` : la première valeur
   correspond à `pages/page1.html`, la deuxième à `page2.html`, etc.
2. Sur chaque fiche de `CATALOGUE`, renseignez une ou plusieurs catégories :
   `categories: ["Documentaire", "Voyage"].` La vidéo apparaît alors sur les
   deux pages correspondantes, sans doublon dans une même page.
3. La casse et les accents sont ignorés lors de la comparaison. Les autres
   métadonnées sont `fichier`, `titre`, `acteurs`, `date`, `duree`,
   `description` et `poster`.

## Vidéos, posters et images sides

- Placez vos vidéos dans `videos/` sous les noms `1.mp4` à `1553.mp4`.
  `cheminVideo(n)` génère ces chemins.
- Les anciens posters GIF ne sont plus utilisés. `cheminPoster(n)` choisit une
  image dans `images/sides/` : en collection complète, les posters utilisent
  les sides 1 à 1553 ; en démo, ils tournent sur les 8 images fournies.
- Les mêmes sides servent à la bannière, aux fonds de sections et aux décors
  latéraux. Les fichiers originaux de `images/sides/` sont conservés.
- La nomenclature par défaut est `image (1).jpg` à `image (3197).jpg`. Si vos
  fichiers portent un « s » (`images (1).jpg`), changez `PREFIXE_SIDE`.
- `LIMITER_AUX_FICHIERS_DEMO = true` utilise les 8 sides du ZIP. Passez-le à
  `false` pour utiliser vos 3197 images. Cela ne crée pas les fiches vidéos :
  les 24 démos sont conservées et les autres métadonnées restent à ajouter.

## Photos et annuaire des acteurs

Dans `catalogue.js`, la table `PHOTOS_ACTEURS` associe chaque nom à une photo :

```js
const PHOTOS_ACTEURS = {
  "Camille Durand": "images/acteurs/camille.jpg",
  "Karim Benali": "images/acteurs/karim.jpg"
};
```

Remplacez les chemins de démonstration par vos portraits. À défaut d'une
entrée dans cette table, une image side est utilisée comme solution de repli.
Sur `acteurs.html`, l'annuaire affiche photo, nom et nombre de vidéos ; un clic
fait défiler la page jusqu'à la section de l'acteur, sans rechargement.

## Fonctionnement

- **Accueil** : 8 vidéos uniques tirées au hasard parmi tout `CATALOGUE`, puis
  les 50 dates les plus récentes.
- **Cartes** : vignette vidéo avec poster side, aperçu muet au survol et pause
  avec retour au début au retrait. Les catégories sont visibles sous les acteurs.
- **Lightbox** : clic ou Entrée pour lire ; croix, Échap ou clic sur le fond
  pour fermer.
- **Catégories** : navigation « Précédent / 1 … 10 / Suivant » ; le titre et
  les infobulles indiquent la catégorie de chaque page.
- **Décoration** : côtés gauche et droit de 180 px sur desktop (130 px sur
  tablette), avec une image side aléatoire à chaque chargement ; masqués sur
  mobile.
