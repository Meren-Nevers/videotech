# Ma Vidéothèque — site statique local

Site 100 % statique (HTML + CSS + JavaScript vanilla, sans dépendance, sans
build et sans serveur). Ouvrez `index.html` dans un navigateur (`file://`).

**Aucune vidéo, image ou métadonnée de démonstration n’est incluse.** Ajoutez
vos propres médias dans les dossiers prévus avant d’utiliser le site.

## Arborescence

```
videotheque/
├── index.html            # 8 vidéos aléatoires + 50 vidéos aux numéros max
├── catalogue.html        # Sommaire cliquable des catégories
├── acteurs.html          # Annuaire photo cliquable + sections + filtres A-Z
├── style.css             # Feuille de style unique
├── catalogue.js          # Configuration et blocs de métadonnées à remplir
├── script.js             # Comportements communs et tris par numéro
├── LISEZ-MOI.md
├── pages/
│   ├── page1.html        # Catégorie 1 définie dans CATEGORIES_PAR_PAGE
│   ├── ...               # page2.html à page10.html
│   └── page10.html       # Catégorie 10
├── videos/               # Vos fichiers 1.mp4, 2.mp4, etc.
└── images/
    ├── 1.gif, 2.gif…     # Posters facultatifs
    └── sides/            # Décors latéraux facultatifs
```

## Préparer votre collection

1. Placez vos vidéos dans `videos/` sous les noms `1.mp4` à `1553.mp4`.
2. Si vous avez moins de 1553 vidéos, réglez `DERNIERE_VIDEO` sur le plus grand
   numéro réellement présent pour éviter les fichiers manquants.
3. Les posters GIF sont facultatifs. Pour en utiliser, placez-les dans
   `images/` avec les mêmes numéros et réglez `DERNIERE_IMAGE` en conséquence.
4. Pour les décors latéraux, placez vos images dans `images/sides/` sous les
   noms `image (1).jpg`, etc., puis réglez `DERNIERE_SIDE`. Si vos fichiers
   portent un « s » (`images (1).jpg`), changez `PREFIXE_SIDE` en `"images ("`.

## Remplir les métadonnées

`METADONNEES_VIDEOS`, dans `catalogue.js`, contient déjà les blocs numérotés de
1 à 1553. Remplissez directement les champs souhaités :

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

- `date` attend `AAAA-MM-JJ` et `duree` le format `MM:SS`.
- `acteurs` et `categories` sont des listes entre crochets.
- **Les champs vides sont ignorés.** Sans titre renseigné, la fiche affiche
  « Vidéo N ».
- **Aucune catégorie n’est attribuée automatiquement.** Tant que `categories`
  est vide, la vidéo n’apparaît pas dans les pages thématiques ; elle reste sur
  l’accueil et dans le tirage aléatoire.
- Le chemin `fichier` est généré automatiquement.

## Vignettes et posters facultatifs

La vignette est la **frame située au milieu de la vidéo**, obtenue après
`loadedmetadata` en se positionnant à `duration / 2`. Un GIF éventuel sert
seulement d’image d’attente. Au survol, l’aperçu muet part du milieu ; à la
sortie, pause et retour à cette frame centrale.

- Pour une vidéo sans GIF, ajoutez `poster: false` dans son bloc.
- Sans aucun GIF, mettez `DERNIERE_IMAGE = 0`. Les vignettes centrales
  fonctionnent toujours ; la bannière et les fonds restent sans image.

## Récence : numéro du fichier, pas métadonnées

**Le numéro du fichier détermine la récence : 1553 est plus récente que 1.**
Les tris de l’accueil et le choix des vignettes du sommaire utilisent
`numeroVideo(video)`, qui lit le nombre dans `videos/N.mp4`. Le champ `date`
est seulement affiché et ne participe à aucun tri.

## Catalogue et catégories

Le lien **Catalogue** ouvre `catalogue.html` : un sommaire de cartes
cliquables. Chaque catégorie renseignée présente son nombre de vidéos et la
vignette de sa vidéo au numéro le plus élevé.

Dans `catalogue.js`, `CATEGORIES_PAR_PAGE` associe les pages aux catégories.
La première valeur correspond à `pages/page1.html`, la deuxième à `page2.html`,
etc. La comparaison ignore la casse et les accents.

Pour ajouter une catégorie en fin de liste, par exemple `Animation` :

1. Ajoutez `"Animation"` à `CATEGORIES_PAR_PAGE` : elle devient la page 11.
2. Copiez `pages/page10.html` vers `pages/page11.html` et remplacez les numéros
   10 par 11 dans le titre, `data-num` et le titre de secours.
3. Renseignez `categories: ["Animation"]` sur les vidéos concernées.

La pagination et le sommaire détectent automatiquement la nouvelle page.

## Ajouter une vidéo — exemple avec la 1554

1. Copiez `videos/1554.mp4`.
2. Dans `catalogue.js`, passez `DERNIERE_VIDEO` à `1554`.
3. Ajoutez un bloc `1554` dans `METADONNEES_VIDEOS` et remplissez-le :

   ```js
   1554: {
     titre: "Ma nouvelle vidéo",
     acteurs: [],
     date: "",
     duree: "",
     categories: ["Documentaire"],
     description: ""
   },
   ```

4. Si vous ajoutez aussi `images/1554.gif`, passez `DERNIERE_IMAGE` à `1554`.
   Sans GIF, laissez cette constante inchangée ou ajoutez `poster: false`.

Aucun HTML n’est à modifier. La vidéo 1554 devient automatiquement la plus
récente et rejoint les catégories choisies. Pour ajouter un side, déposez
`images/sides/image (3198).jpg` et passez `DERNIERE_SIDE` à `3198`.

## Photos des acteurs

Renseignez les vraies photos dans `PHOTOS_ACTEURS` :

```js
const PHOTOS_ACTEURS = {
  "Nom de l’acteur": "images/acteurs/photo.jpg"
};
```

Sans photo renseignée, l’annuaire affiche le nom et le nombre de vidéos, sans
image. Un clic fait défiler la page jusqu’à la section de l’acteur.

## Fonctionnement

- **Accueil** : 8 vidéos uniques aléatoires, puis les 50 numéros les plus élevés.
- **Lightbox** : clic ou Entrée pour lire ; croix, Échap ou clic sur le fond
  pour fermer.
- **Décoration** : sides latéraux de 360 px sur desktop et 260 px sur tablette,
  tirés au hasard ; masqués sur mobile.
