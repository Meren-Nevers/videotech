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

## Remplir les métadonnées préremplies

Hors mode démo, `CATALOGUE` contient **1553 entrées**. Dans `catalogue.js`,
`METADONNEES_VIDEOS` contient déjà les blocs numérotés de **1 à 1553**. Il ne
reste qu'à remplir les champs souhaités directement dans ces blocs :

```js
25: {
  titre: "Mon film",
  acteurs: ["Acteur 1", "Actrice 2"],
  date: "2025-01-01",
  duree: "12:00",
  categories: ["Documentaire", "Voyage"],
  description: "Description du film."
},
```

- **Aucune catégorie n’est attribuée automatiquement.** Tant que `categories`
  est vide, la vidéo n’apparaît pas dans le sommaire ni dans les pages de
  catégories. Elle reste visible sur l’accueil et dans le tirage aléatoire.
  Renseignez `categories: ["Documentaire"]` pour la classer manuellement.
- `date` attend le format `AAAA-MM-JJ` et `duree` le format `MM:SS`.
- `acteurs` et `categories` sont des listes entre crochets.
- **Les champs vides sont ignorés** : les valeurs automatiques ou de
  démonstration sont alors conservées. Vous pouvez ne remplir que le titre,
  par exemple.
- Le chemin `fichier` est généré automatiquement. Le poster GIF est facultatif.
- L'accueil affiche toujours les 50 numéros les plus élevés. Les vidéos sans
  catégorie restent hors des pages thématiques, mais peuvent être tirées dans
  la sélection aléatoire.

## Ajouter une vidéo — exemple avec la 1554

1. Passez `LIMITER_AUX_FICHIERS_DEMO` à `false` dans `catalogue.js`.
2. Copiez le fichier dans `videos/1554.mp4`. Le GIF est facultatif.
3. Dans `catalogue.js`, incrémenter seulement la constante vidéo :

   ```js
   const DERNIERE_VIDEO = 1554;
   ```

   Si vous ajoutez aussi `images/1554.gif`, incrémentez également
   `DERNIERE_IMAGE` à `1554`. Sans GIF, laissez `DERNIERE_IMAGE` à `1553` :
   le poster de la 1554 sera automatiquement désactivé.

4. Ajoutez le bloc suivant après le bloc `1553` dans `METADONNEES_VIDEOS`,
   puis remplissez-le :

   ```js
   1554: {
     titre: "",
     acteurs: [],
     date: "",
     duree: "",
     categories: [],
     description: ""
   },
   ```

5. Renseignez `titre`, et `categories` seulement si vous voulez classer la
   vidéo. Aucun fichier HTML n'est à modifier : la 1554 devient automatiquement
   la plus récente. Sans catégorie, elle reste hors des pages thématiques.

Pour ajouter aussi un décor latéral, déposez `images/sides/image (3198).jpg`
et passez `DERNIERE_SIDE` à `3198`.

## Si vous n’avez pas d’image GIF

**Le GIF n’est pas obligatoire** : la vignette est maintenant la frame centrale
de la vidéo. Plusieurs cas sont prévus sans demander d’image manquante :

- **Pour une vidéo précise sans GIF**, ajoutez `poster: false` dans son bloc de
  `METADONNEES_VIDEOS` :

  ```js
  25: {
    titre: "Mon film",
    categories: ["Documentaire"],
    poster: false
  },
  ```

- **Pour ajouter la 1554 sans GIF**, incrémentez seulement `DERNIERE_VIDEO`.
  Tant que `DERNIERE_IMAGE` reste à `1553`, aucun `images/1554.gif` n’est demandé.

- **Si vous n’avez aucun GIF**, mettez :

  ```js
  const DERNIERE_IMAGE = 0;
  ```

  Les vignettes centrales fonctionnent toujours. La bannière et les fonds de
  sections restent simplement sans image, et l’annuaire affiche les noms sans
  portraits de démonstration. Vous pouvez toujours renseigner de vraies photos
  dans `PHOTOS_ACTEURS`.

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
- **Cartes et vignettes du sommaire** : la vignette est la **frame située au
  milieu de la vidéo**, obtenue après `loadedmetadata` en se positionnant à
  `duration / 2`. Le poster GIF, facultatif, sert uniquement d'image d'attente. Au survol,
  l'aperçu muet part également du milieu ; à la sortie, pause et retour à cette
  frame centrale.
- **Lightbox** : clic ou Entrée pour lire ; croix, Échap ou clic sur le fond
  pour fermer.
- **Décoration** : sides latéraux de 360 px sur desktop et 260 px sur tablette,
  tirés au hasard à chaque chargement ; masqués sur mobile.
