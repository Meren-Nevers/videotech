/* ==========================================================================
   catalogue.js — DONNÉES ET CONFIGURATION DE LA VIDÉOTHÈQUE
   Chargé par toutes les pages, avant script.js.

   >>> >>> >>> ZONE À PERSONNALISER : VOS VRAIES MÉTADONNÉES ICI <<< <<< <<<
   --------------------------------------------------------------------------
   Vidéos  : videos/1.mp4 à videos/1553.mp4.
   Posters : images/1.gif à images/1553.gif.
   Sides   : images/sides/image (1).jpg à image (3197).jpg, réservés aux
             décors latéraux. Si vos fichiers portent un « s », changez
             PREFIXE_SIDE en "images (".

   La récence est déterminée par le NUMÉRO du fichier vidéo, jamais par le
   champ "date" : 1553 est la plus récente et 1 la plus ancienne. Le champ
   "date" reste uniquement une information affichée sur les cartes.

   LIMITER_AUX_FICHIERS_DEMO = true limite le site aux 24 fiches, 44 GIF et
   8 sides du ZIP. Passez-le à false pour générer les 1553 fiches vidéo et
   utiliser vos 1553 GIF et 3197 sides. Renseignez les vrais titres, acteurs
   et catégories dans METADONNEES_VIDEOS, indexé par le numéro du fichier.

   CATEGORIES_PAR_PAGE définit le contenu des 10 pages. Une fiche peut avoir
   plusieurs "categories" et apparaître sur plusieurs pages. La comparaison
   ignore la casse et les accents.

   PHOTOS_ACTEURS associe chaque acteur à son portrait. Remplacez les images
   de démonstration par vos vraies photos dans images/acteurs/ par exemple.
   --------------------------------------------------------------------------
   Champs d'une fiche : fichier, titre, acteurs, date, duree, categories,
   description et poster. Utiliser cheminVideo(n), cheminImage(n) et
   cheminSide(n) évite les erreurs de nomenclature.
   ========================================================================== */

const DERNIERE_VIDEO = 1553;
const DERNIERE_IMAGE = 1553;
const DERNIERE_SIDE = 3197;
const NB_IMAGES_DEMO = 44;
const NB_SIDES_DEMO = 8;
const PREFIXE_SIDE = "image (";
const LIMITER_AUX_FICHIERS_DEMO = true;

const CATEGORIES_PAR_PAGE = [
  "Documentaire",
  "Court-métrage",
  "Reportage",
  "Voyage",
  "Nature",
  "Sport",
  "Musique",
  "Cuisine",
  "Portrait",
  "Drame"
];

function cheminVideo(numero) {
  return "videos/" + numero + ".mp4";
}

function cheminImage(numero) {
  return "images/" + numero + ".gif";
}

function cheminSide(numero) {
  return "images/sides/" + PREFIXE_SIDE + numero + ").jpg";
}

const PHOTOS_ACTEURS = {
  "Camille Durand": cheminImage(1),
  "Karim Benali": cheminImage(2),
  "Élise Moreau": cheminImage(3),
  "Théo Lambert": cheminImage(4),
  "Nora Petit": cheminImage(5),
  "Hugo Lefèvre": cheminImage(6),
  "Inès Rousseau": cheminImage(7),
  "Louis Fontaine": cheminImage(8)
};

const CATALOGUE_DEMO = [
  {
    fichier: cheminVideo(1),
    titre: "Les Derniers Jours d'été",
    acteurs: ["Camille Durand", "Élise Moreau"],
    date: "2023-01-15",
    duree: "12:34",
    categories: ["Court-métrage", "Drame"],
    description: "Un dernier été en province, entre souvenirs et départs.",
    poster: cheminImage(1)
  },
  {
    fichier: cheminVideo(2),
    titre: "Horizon boréal",
    acteurs: ["Karim Benali", "Nora Petit"],
    date: "2023-02-03",
    duree: "08:21",
    categories: ["Voyage", "Documentaire", "Nature"],
    description: "Carnet de route d'une semaine au-dessus du cercle polaire.",
    poster: cheminImage(2)
  },
  {
    fichier: cheminVideo(3),
    titre: "L'Atelier d'argile",
    acteurs: ["Élise Moreau", "Hugo Lefèvre"],
    date: "2023-03-12",
    duree: "15:47",
    categories: ["Portrait", "Court-métrage"],
    description: "Rencontre avec une céramiste dans son atelier lyonnais.",
    poster: cheminImage(3)
  },
  {
    fichier: cheminVideo(4),
    titre: "Course de nuit",
    acteurs: ["Théo Lambert", "Louis Fontaine"],
    date: "2023-04-02",
    duree: "10:05",
    categories: ["Sport", "Reportage", "Nature"],
    description: "Un trail nocturne à travers la forêt de Fontainebleau.",
    poster: cheminImage(4)
  },
  {
    fichier: cheminVideo(5),
    titre: "Échos du métro",
    acteurs: ["Camille Durand", "Karim Benali"],
    date: "2023-05-21",
    duree: "06:58",
    categories: ["Musique", "Documentaire"],
    description: "Musiciens et passagers : tranches de vie souterraines.",
    poster: cheminImage(5)
  },
  {
    fichier: cheminVideo(6),
    titre: "La Dernière Récolte",
    acteurs: ["Nora Petit", "Inès Rousseau"],
    date: "2023-06-18",
    duree: "18:32",
    categories: ["Documentaire", "Cuisine", "Portrait"],
    description: "Les vendanges vues par ceux qui les font.",
    poster: cheminImage(6)
  },
  {
    fichier: cheminVideo(7),
    titre: "Le Pont suspendu",
    acteurs: ["Théo Lambert"],
    date: "2023-07-09",
    duree: "09:44",
    categories: ["Reportage", "Documentaire"],
    description: "Reportage au-dessus des gorges, sur un chantier hors norme.",
    poster: cheminImage(7)
  },
  {
    fichier: cheminVideo(8),
    titre: "Sous les tilleuls",
    acteurs: ["Camille Durand", "Hugo Lefèvre"],
    date: "2023-08-27",
    duree: "14:12",
    categories: ["Musique", "Court-métrage"],
    description: "Un après-midi de guinguette au bord de la Marne.",
    poster: cheminImage(8)
  },
  {
    fichier: cheminVideo(9),
    titre: "Cuisine de saison",
    acteurs: ["Karim Benali", "Inès Rousseau"],
    date: "2023-09-16",
    duree: "11:26",
    categories: ["Cuisine", "Documentaire", "Portrait"],
    description: "Trois chefs, un marché, des recettes de saison.",
    poster: cheminImage(9)
  },
  {
    fichier: cheminVideo(10),
    titre: "Mémoires d'asphalte",
    acteurs: ["Élise Moreau", "Louis Fontaine"],
    date: "2023-10-08",
    duree: "16:03",
    categories: ["Documentaire", "Portrait", "Drame"],
    description: "Hommage aux cinémas de quartier qui ont disparu.",
    poster: cheminImage(10)
  },
  {
    fichier: cheminVideo(11),
    titre: "Vogue la galère",
    acteurs: ["Théo Lambert"],
    date: "2023-11-19",
    duree: "07:37",
    categories: ["Sport", "Reportage", "Nature"],
    description: "Initiation à l'aviron sur la Seine, au lever du jour.",
    poster: cheminImage(11)
  },
  {
    fichier: cheminVideo(12),
    titre: "Nuit blanche à Lyon",
    acteurs: ["Camille Durand", "Inès Rousseau"],
    date: "2023-12-02",
    duree: "21:15",
    categories: ["Court-métrage", "Musique", "Drame"],
    description: "De la Croix-Rousse aux quais, une nuit à hauteur d'hommes.",
    poster: cheminImage(12)
  },
  {
    fichier: cheminVideo(13),
    titre: "Le Fromager de nos montagnes",
    acteurs: ["Nora Petit"],
    date: "2024-01-14",
    duree: "13:40",
    categories: ["Portrait", "Documentaire", "Cuisine"],
    description: "Portrait d'un affineur dans les Alpes.",
    poster: cheminImage(13)
  },
  {
    fichier: cheminVideo(14),
    titre: "Freestyle urbano",
    acteurs: ["Karim Benali", "Hugo Lefèvre"],
    date: "2024-02-25",
    duree: "05:52",
    categories: ["Sport", "Reportage"],
    description: "Session de street workout sur les toits de Marseille.",
    poster: cheminImage(14)
  },
  {
    fichier: cheminVideo(15),
    titre: "Les Chemins de traverse",
    acteurs: ["Élise Moreau", "Louis Fontaine"],
    date: "2024-03-17",
    duree: "12:08",
    categories: ["Voyage", "Nature", "Documentaire"],
    description: "Randonnée et rencontres sur les sentiers du Morvan.",
    poster: cheminImage(15)
  },
  {
    fichier: cheminVideo(16),
    titre: "Béton armé",
    acteurs: ["Théo Lambert"],
    date: "2024-04-22",
    duree: "09:59",
    categories: ["Reportage", "Court-métrage"],
    description: "Le street art au pied des tours : enquête en images.",
    poster: cheminImage(16)
  },
  {
    fichier: cheminVideo(17),
    titre: "Constellations",
    acteurs: ["Camille Durand", "Inès Rousseau"],
    date: "2024-05-30",
    duree: "17:45",
    categories: ["Nature", "Documentaire"],
    description: "Une nuit d'observation avec des astronomes amateurs.",
    poster: cheminImage(17)
  },
  {
    fichier: cheminVideo(18),
    titre: "Farine et braise",
    acteurs: ["Nora Petit"],
    date: "2024-06-21",
    duree: "08:03",
    categories: ["Cuisine", "Portrait", "Reportage"],
    description: "Dans les coulisses d'une boulangerie artisanale.",
    poster: cheminImage(18)
  },
  {
    fichier: cheminVideo(19),
    titre: "Cap sur l'île",
    acteurs: ["Karim Benali"],
    date: "2024-07-14",
    duree: "11:11",
    categories: ["Voyage", "Sport", "Nature"],
    description: "Traversée à la voile vers les îles Chausey.",
    poster: cheminImage(19)
  },
  {
    fichier: cheminVideo(20),
    titre: "La Chorale des cités",
    acteurs: ["Élise Moreau", "Hugo Lefèvre"],
    date: "2024-08-25",
    duree: "14:55",
    categories: ["Musique", "Reportage", "Court-métrage"],
    description: "Répétition générale avant le grand concert.",
    poster: cheminImage(20)
  },
  {
    fichier: cheminVideo(21),
    titre: "Sentier des crêtes",
    acteurs: ["Théo Lambert"],
    date: "2024-09-29",
    duree: "10:47",
    categories: ["Voyage", "Sport", "Nature"],
    description: "Trois jours de marche dans le Jura.",
    poster: cheminImage(21)
  },
  {
    fichier: cheminVideo(22),
    titre: "Studio 24",
    acteurs: ["Camille Durand", "Karim Benali"],
    date: "2024-11-02",
    duree: "19:22",
    categories: ["Musique", "Reportage", "Portrait"],
    description: "Une nuit d'enregistrement avec un groupe émergent.",
    poster: cheminImage(22)
  },
  {
    fichier: cheminVideo(23),
    titre: "L'Horloger du faubourg",
    acteurs: ["Hugo Lefèvre"],
    date: "2025-01-18",
    duree: "16:36",
    categories: ["Portrait", "Documentaire", "Drame"],
    description: "Portrait d'un artisan horloger et de ses pendules.",
    poster: cheminImage(23)
  },
  {
    fichier: cheminVideo(24),
    titre: "Premiers bourgeons",
    acteurs: ["Inès Rousseau"],
    date: "2025-03-02",
    duree: "13:08",
    categories: ["Nature", "Documentaire", "Court-métrage"],
    description: "Le réveil du jardin filmé en time-lapse pendant un mois.",
    poster: cheminImage(24)
  }
  // Fin des fiches de démonstration.
];


/* Métadonnées réelles indexées par le numéro du fichier. Les valeurs fusionnent
   avec la fiche automatique, puis remplacent les valeurs de démonstration.
   Exemple : 25: { titre: "Mon film", categories: ["Documentaire", "Voyage"] }. */
const METADONNEES_VIDEOS = {
  // 25: {
  //   titre: "Mon film",
  //   acteurs: ["Acteur 1"],
  //   date: "2025-01-01",
  //   duree: "12:00",
  //   categories: ["Documentaire"],
  //   description: "Description du film."
  // }
};

const CATALOGUE = Array.from(
  { length: LIMITER_AUX_FICHIERS_DEMO ? CATALOGUE_DEMO.length : DERNIERE_VIDEO },
  (_, index) => {
    const numero = index + 1;
    const ficheAutomatique = {
      fichier: cheminVideo(numero),
      titre: "Vidéo " + numero,
      acteurs: [],
      date: "",
      duree: "—",
      categories: [CATEGORIES_PAR_PAGE[(numero - 1) % CATEGORIES_PAR_PAGE.length]],
      description: "Métadonnées à renseigner dans METADONNEES_VIDEOS.",
      poster: cheminImage(numero)
    };
    return {
      ...ficheAutomatique,
      ...(CATALOGUE_DEMO[index] || {}),
      ...(METADONNEES_VIDEOS[numero] || {})
    };
  }
);
