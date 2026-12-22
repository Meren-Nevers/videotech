# Ma Vidéothèque — site statique local

Site 100 % statique (HTML + CSS + JavaScript vanilla, sans dépendance, sans
build et sans serveur). Ouvrez `index.html` dans un navigateur (`file://`).

## Arborescence

```
videotheque/
├── index.html            # 8 vidéos aléatoires + 50 vidéos aux numéros max
├── catalogue.html        # Sommaire cliquable des 10 catégories
├── acteurs.html          # Annuaire photo cliquable + sections + filtres A-Z
├── style.css             # Feuille de style unique
├── catalogue.js          # Catégories, photos acteurs et fiches CATALOGUE
├── script.js             # Comportements communs et tris par numéro
├── LISEZ-MOI.md
├── pages/
│   ├── page1.html        # Catégorie 1 définie dans CATEGORIES_PAR_PAGE
│   ├── ...               # page2.html à page10.html
│   └── page10.html       # Catégorie 10
├── videos/
│   └── 1.mp4 … 24.mp4    # Démos ; collection jusqu'à 1553.mp4
└── images/
    ├── 1.gif … 44.gif    # Posters et illustrations de démonstration
    └── sides/
        └── image (1).jpg … image (8).jpg  # Décors latéraux uniquement
```

## Catalogue et catégories

Le lien **Catalogue** ouvre `catalogue.html` : un sommaire de 10 cartes
cliquables. Chaque carte présente la catégorie, son nombre de vidéos et la
vignette de sa vidéo la plus récente.

Dans `catalogue.js` :

1. Modifiez `CATEGORIES_PAR_PAGE` : la première valeur correspond à
   `pages/page1.html`, la deuxième à `page2.html`, etc.
2. Sur chaque fiche de `CATALOGUE`, renseignez une ou plusieurs catégories :
   `categories: ["Documentaire", "Voyage"].` La vidéo apparaît sur les deux
   pages correspondantes, sans doublon dans une même page.
3. La casse et les accents sont ignorés lors de la comparaison.

## Récence : numéro du fichier, pas métadonnées

**Le numéro du fichier vidéo détermine toujours la récence : 1553 est la plus
récente et 1 la plus ancienne.** Les tris de l'accueil et le choix de la
vignette dans le sommaire utilisent `numeroVideo(video)`, qui lit le nombre
dans `videos/N.mp4`. Le champ `date` est seulement affiché ; il ne participe à
aucun tri.

## Vidéos, posters GIF et sides

- Vidéos : `videos/1.mp4` à `videos/1553.mp4`, avec `cheminVideo(n)`.
- Posters et vignettes : `images/1.gif` à `images/1553.gif`, avec
  `cheminImage(n)`. Les sides ne remplacent pas ces posters.
- Les GIF servent aussi à la bannière, aux fonds de sections et aux portraits
  de démonstration des acteurs.
- Sides : `images/sides/image (1).jpg` à `image (3197).jpg`, réservés aux
  décors latéraux gauche et droit. Si vos fichiers portent un « s »
  (`images (1).jpg`), changez `PREFIXE_SIDE` en `"images ("`.
- `LIMITER_AUX_FICHIERS_DEMO = true` limite le site aux 24 fiches, 44 GIF et
  8 sides du ZIP. Passez-le à `false` pour générer les **1553 fiches vidéo**
  et utiliser vos 1553 GIF et 3197 sides.

## Génération des 1553 fiches et métadonnées

Hors mode démo, `CATALOGUE` contient bien **1553 entrées**, de `videos/1.mp4`
à `videos/1553.mp4`. Les 24 premières conservent leurs métadonnées de
démonstration ; les autres reçoivent un titre « Vidéo N » et une catégorie
provisoire. L'accueil affiche toujours seulement les 50 numéros les plus
élevés, mais toutes les vidéos sont réparties dans les catégories et peuvent
être tirées dans la sélection aléatoire.

Pour renseigner les vraies informations, utilisez `METADONNEES_VIDEOS` dans
`catalogue.js`, indexé par le numéro du fichier :

```js
const METADONNEES_VIDEOS = {
  25: {
    titre: "Mon film",
    acteurs: ["Acteur 1"],
    date: "2025-01-01",
    duree: "12:00",
    categories: ["Documentaire", "Voyage"],
    description: "Description du film."
  },
  1553: {
    titre: "Ma dernière vidéo",
    categories: ["Court-métrage"]
  }
};
```

Ces valeurs remplacent les valeurs automatiques et, pour les 24 premières
vidéos, les métadonnées de démonstration. Les chemins `fichier` et `poster`
sont générés automatiquement sauf si vous les remplacez vous-même.

## Photos et annuaire des acteurs

La table `PHOTOS_ACTEURS` de `catalogue.js` associe chaque nom à son portrait :

```js
const PHOTOS_ACTEURS = {
  "Camille Durand": "images/acteurs/camille.jpg",
  "Karim Benali": "images/acteurs/karim.jpg"
};
```

Remplacez les GIF de démonstration par vos vraies photos. À défaut d'une
entrée, un GIF est utilisé comme solution de repli. Sur `acteurs.html`, un clic
sur l'annuaire fait défiler la page jusqu'à la section de l'acteur.

## Fonctionnement

- **Accueil** : 8 vidéos uniques aléatoires, puis les 50 numéros de fichiers
  les plus élevés.
- **Cartes et vignettes du sommaire** : poster GIF et aperçu muet au survol.
  La lecture démarre au **milieu de la vidéo** (`duration / 2`), après
  chargement des métadonnées si nécessaire. À la sortie du pointeur : pause et
  retour au début.
- **Lightbox** : clic ou Entrée pour lire ; croix, Échap ou clic sur le fond
  pour fermer.
- **Décoration** : sides latéraux de 360 px sur desktop et 260 px sur tablette,
  tirés au hasard à chaque chargement ; masqués sur mobile.
