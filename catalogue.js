/* ==========================================================================
   catalogue.js — DONNÉES DE LA VIDÉOTHÈQUE
   Chargé par toutes les pages, avant script.js.

   >>> >>> >>> ZONE À PERSONNALISER : VOS VRAIES MÉTADONNÉES ICI <<< <<< <<<
   --------------------------------------------------------------------------
   Remplacez les 24 entrées de démonstration ci-dessous par vos propres
   vidéos : une entrée par fichier vidéo présent dans le dossier videos/.

   Champs de chaque entrée :
     fichier     : chemin du fichier vidéo, relatif à la racine du site
                   (ex. "videos/mon-film.mp4")
     titre       : titre affiché sur la carte et dans la lightbox
     acteurs     : liste des acteurs (les noms récurrents alimentent
                   automatiquement la page Acteurs)
     date        : date au format ISO "AAAA-MM-JJ" (sert au tri de l'accueil)
     duree       : durée affichée, format "MM:SS" ou "H:MM:SS"
     page        : page de catalogue (1 à 10). Si TOUTES les entrées ont un
                   champ "page" valide, il est utilisé tel quel ; sinon le
                   découpage uniforme dans l'ordre du catalogue est calculé
                   automatiquement par script.js (champ alors ignoré).
     description : court texte affiché dans la lightbox
     poster      : (optionnel) image affichée avant la lecture, ex.
                   "images/img1.png" — utile si la frame vidéo est noire.
   --------------------------------------------------------------------------
   L'accueil (50 vidéos les plus récentes), les pages 1 à 10 et la page
   Acteurs sont TOUS générés à partir de ce tableau : inutile de toucher
   au HTML pour ajouter ou retirer une vidéo.
   ========================================================================== */

const CATALOGUE = [
  {
    fichier: "videos/video-01.mp4",
    titre: "Les Derniers Jours d'été",
    acteurs: ["Camille Durand", "Élise Moreau"],
    date: "2023-01-15",
    duree: "12:34",
    page: 1,
    description: "Un dernier été en province, entre souvenirs et départs.",
    poster: "images/img1.png"
  },
  {
    fichier: "videos/video-02.mp4",
    titre: "Horizon boréal",
    acteurs: ["Karim Benali", "Nora Petit"],
    date: "2023-02-03",
    duree: "08:21",
    page: 1,
    description: "Carnet de route d'une semaine au-dessus du cercle polaire.",
    poster: "images/img2.png"
  },
  {
    fichier: "videos/video-03.mp4",
    titre: "L'Atelier d'argile",
    acteurs: ["Élise Moreau", "Hugo Lefèvre"],
    date: "2023-03-12",
    duree: "15:47",
    page: 1,
    description: "Rencontre avec une céramiste dans son atelier lyonnais.",
    poster: "images/img3.png"
  },
  {
    fichier: "videos/video-04.mp4",
    titre: "Course de nuit",
    acteurs: ["Théo Lambert", "Louis Fontaine"],
    date: "2023-04-02",
    duree: "10:05",
    page: 2,
    description: "Un trail nocturne à travers la forêt de Fontainebleau.",
    poster: "images/img4.png"
  },
  {
    fichier: "videos/video-05.mp4",
    titre: "Échos du métro",
    acteurs: ["Camille Durand", "Karim Benali"],
    date: "2023-05-21",
    duree: "06:58",
    page: 2,
    description: "Musiciens et passagers : tranches de vie souterraines.",
    poster: "images/img5.png"
  },
  {
    fichier: "videos/video-06.mp4",
    titre: "La Dernière Récolte",
    acteurs: ["Nora Petit", "Inès Rousseau"],
    date: "2023-06-18",
    duree: "18:32",
    page: 3,
    description: "Les vendanges vues par ceux qui les font.",
    poster: "images/img6.png"
  },
  {
    fichier: "videos/video-07.mp4",
    titre: "Le Pont suspendu",
    acteurs: ["Théo Lambert"],
    date: "2023-07-09",
    duree: "09:44",
    page: 3,
    description: "Reportage au-dessus des gorges, sur un chantier hors norme.",
    poster: "images/img7.png"
  },
  {
    fichier: "videos/video-08.mp4",
    titre: "Sous les tilleuls",
    acteurs: ["Camille Durand", "Hugo Lefèvre"],
    date: "2023-08-27",
    duree: "14:12",
    page: 3,
    description: "Un après-midi de guinguette au bord de la Marne.",
    poster: "images/img8.png"
  },
  {
    fichier: "videos/video-09.mp4",
    titre: "Cuisine de saison",
    acteurs: ["Karim Benali", "Inès Rousseau"],
    date: "2023-09-16",
    duree: "11:26",
    page: 4,
    description: "Trois chefs, un marché, des recettes de saison.",
    poster: "images/img9.png"
  },
  {
    fichier: "videos/video-10.mp4",
    titre: "Mémoires d'asphalte",
    acteurs: ["Élise Moreau", "Louis Fontaine"],
    date: "2023-10-08",
    duree: "16:03",
    page: 4,
    description: "Hommage aux cinémas de quartier qui ont disparu.",
    poster: "images/img10.png"
  },
  {
    fichier: "videos/video-11.mp4",
    titre: "Vogue la galère",
    acteurs: ["Théo Lambert"],
    date: "2023-11-19",
    duree: "07:37",
    page: 5,
    description: "Initiation à l'aviron sur la Seine, au lever du jour.",
    poster: "images/img11.png"
  },
  {
    fichier: "videos/video-12.mp4",
    titre: "Nuit blanche à Lyon",
    acteurs: ["Camille Durand", "Inès Rousseau"],
    date: "2023-12-02",
    duree: "21:15",
    page: 5,
    description: "De la Croix-Rousse aux quais, une nuit à hauteur d'hommes.",
    poster: "images/img12.png"
  },
  {
    fichier: "videos/video-13.mp4",
    titre: "Le Fromager de nos montagnes",
    acteurs: ["Nora Petit"],
    date: "2024-01-14",
    duree: "13:40",
    page: 6,
    description: "Portrait d'un affineur dans les Alpes.",
    poster: "images/img13.png"
  },
  {
    fichier: "videos/video-14.mp4",
    titre: "Freestyle urbano",
    acteurs: ["Karim Benali", "Hugo Lefèvre"],
    date: "2024-02-25",
    duree: "05:52",
    page: 6,
    description: "Session de street workout sur les toits de Marseille.",
    poster: "images/img14.png"
  },
  {
    fichier: "videos/video-15.mp4",
    titre: "Les Chemins de traverse",
    acteurs: ["Élise Moreau", "Louis Fontaine"],
    date: "2024-03-17",
    duree: "12:08",
    page: 6,
    description: "Randonnée et rencontres sur les sentiers du Morvan.",
    poster: "images/img15.png"
  },
  {
    fichier: "videos/video-16.mp4",
    titre: "Béton armé",
    acteurs: ["Théo Lambert"],
    date: "2024-04-22",
    duree: "09:59",
    page: 7,
    description: "Le street art au pied des tours : enquête en images.",
    poster: "images/img16.png"
  },
  {
    fichier: "videos/video-17.mp4",
    titre: "Constellations",
    acteurs: ["Camille Durand", "Inès Rousseau"],
    date: "2024-05-30",
    duree: "17:45",
    page: 7,
    description: "Une nuit d'observation avec des astronomes amateurs.",
    poster: "images/img17.png"
  },
  {
    fichier: "videos/video-18.mp4",
    titre: "Farine et braise",
    acteurs: ["Nora Petit"],
    date: "2024-06-21",
    duree: "08:03",
    page: 8,
    description: "Dans les coulisses d'une boulangerie artisanale.",
    poster: "images/img18.png"
  },
  {
    fichier: "videos/video-19.mp4",
    titre: "Cap sur l'île",
    acteurs: ["Karim Benali"],
    date: "2024-07-14",
    duree: "11:11",
    page: 8,
    description: "Traversée à la voile vers les îles Chausey.",
    poster: "images/img19.png"
  },
  {
    fichier: "videos/video-20.mp4",
    titre: "La Chorale des cités",
    acteurs: ["Élise Moreau", "Hugo Lefèvre"],
    date: "2024-08-25",
    duree: "14:55",
    page: 8,
    description: "Répétition générale avant le grand concert.",
    poster: "images/img20.png"
  },
  {
    fichier: "videos/video-21.mp4",
    titre: "Sentier des crêtes",
    acteurs: ["Théo Lambert"],
    date: "2024-09-29",
    duree: "10:47",
    page: 9,
    description: "Trois jours de marche dans le Jura.",
    poster: "images/img21.png"
  },
  {
    fichier: "videos/video-22.mp4",
    titre: "Studio 24",
    acteurs: ["Camille Durand", "Karim Benali"],
    date: "2024-11-02",
    duree: "19:22",
    page: 9,
    description: "Une nuit d'enregistrement avec un groupe émergent.",
    poster: "images/img22.png"
  },
  {
    fichier: "videos/video-23.mp4",
    titre: "L'Horloger du faubourg",
    acteurs: ["Hugo Lefèvre"],
    date: "2025-01-18",
    duree: "16:36",
    page: 10,
    description: "Portrait d'un artisan horloger et de ses pendules.",
    poster: "images/img23.png"
  },
  {
    fichier: "videos/video-24.mp4",
    titre: "Premiers bourgeons",
    acteurs: ["Inès Rousseau"],
    date: "2025-03-02",
    duree: "13:08",
    page: 10,
    description: "Le réveil du jardin filmé en time-lapse pendant un mois.",
    poster: "images/img24.png"
  }
  // >>> Ajoutez vos propres entrées ici, en respectant la même structure. <<<
];
