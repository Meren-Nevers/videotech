/* ==========================================================================
   script.js — Comportements communs de la vidéothèque
   Cartes vidéo, aperçus muets au survol, lightbox maison, décoration
   aléatoire des côtés, pagination et page Acteurs.
   JavaScript vanilla, aucune dépendance, compatible file://.
   ========================================================================== */
"use strict";

/* --------------------------------------------------------------------------
   CONFIGURATION À PERSONNALISER
   -------------------------------------------------------------------------- */

// Les GIF illustrent les vidéos et les pages ; les sides décorent les bords.
const SIDES = [];
const nombreSides = LIMITER_AUX_FICHIERS_DEMO ? NB_SIDES_DEMO : DERNIERE_SIDE;
for (let i = 1; i <= nombreSides; i++) {
  SIDES.push(cheminSide(i));
}

const IMAGES_DECOR = [];
const nombreImagesDecor = LIMITER_AUX_FICHIERS_DEMO
  ? Math.min(NB_IMAGES_DEMO, DERNIERE_IMAGE)
  : DERNIERE_IMAGE;
for (let i = 1; i <= nombreImagesDecor; i++) {
  IMAGES_DECOR.push(cheminImage(i));
}

const NB_PAGES = CATEGORIES_PAR_PAGE.length;
const LIMITE_ACCUEIL = 50; // Nombre maximum de vidéos dans les nouveautés
const NB_ALEATOIRES = 8;   // Nombre de vidéos dans la sélection d'accueil

/* --------------------------------------------------------------------------
   Petits utilitaires
   -------------------------------------------------------------------------- */

/* Tire un élément au hasard dans un tableau. */
function hasard(tableau) {
  return tableau[Math.floor(Math.random() * tableau.length)];
}

/* Renvoie un échantillon sans doublon, dans un ordre aléatoire. */
function selectionAleatoire(videos, nombre) {
  const copie = [...videos];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie.slice(0, Math.max(0, nombre));
}

/* Formate une date ISO (AAAA-MM-JJ) en date française lisible. */
/* Le numéro du fichier détermine la récence : 1553 > 1. Les métadonnées
   de date ne participent à aucun tri. */
function numeroVideo(video) {
  const correspondance = /(?:^|\/)(\d+)\.mp4$/i.exec(video.fichier || "");
  return correspondance ? Number(correspondance[1]) : 0;
}

function videosLesPlusRecentes(videos, limite) {
  return [...videos]
    .sort((a, b) => numeroVideo(b) - numeroVideo(a))
    .slice(0, Math.max(0, limite));
}

function formaterDate(iso) {
  if (!iso) return "Date non renseignée";
  const d = new Date(iso + "T00:00:00");
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
}

/* Transforme un nom en identifiant utilisable dans une ancre HTML. */
function slugifier(texte) {
  return texte
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // accents combinants (É -> E)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/* --------------------------------------------------------------------------
   Logique de rangement du catalogue (pure, testable sans navigateur)
   -------------------------------------------------------------------------- */

/* Répartit les vidéos selon CATEGORIES_PAR_PAGE. Une vidéo multi-catégories
   apparaît une fois sur chaque page correspondant à l'une de ses catégories. */
function repartitionParPage(videos) {
  return CATEGORIES_PAR_PAGE.map((categorie) => {
    const categorieRecherche = slugifier(categorie);
    return videos.filter((video) =>
      (video.categories || []).some((g) => slugifier(g) === categorieRecherche)
    );
  });
}

/* Regroupe les vidéos par acteur.
   Renvoie une liste { acteur, videos } triée par nombre de vidéos
   décroissant, puis par ordre alphabétique en cas d'égalité. */
function grouperParActeur(videos) {
  const groupes = new Map();
  videos.forEach((v) => {
    (v.acteurs || []).forEach((acteur) => {
      if (!groupes.has(acteur)) groupes.set(acteur, []);
      groupes.get(acteur).push(v);
    });
  });
  return [...groupes.entries()]
    .map(([acteur, videosDeActeur]) => ({ acteur, videos: videosDeActeur }))
    .sort(
      (a, b) =>
        b.videos.length - a.videos.length || a.acteur.localeCompare(b.acteur, "fr")
    );
}

/* --------------------------------------------------------------------------
   Lightbox maison (aucune librairie)
   -------------------------------------------------------------------------- */

let lightbox = null;

/* Construit la lightbox une seule fois, puis la réutilise. */
function construireLightbox() {
  const boite = document.createElement("div");
  boite.className = "lightbox";
  boite.hidden = true;
  boite.innerHTML =
    '<button type="button" class="lightbox-fermer" aria-label="Fermer">×</button>' +
    '<figure class="lightbox-contenu">' +
    "<video controls playsinline preload=\"metadata\"></video>" +
    "<figcaption>" +
    '<h2 class="lightbox-titre"></h2>' +
    '<p class="lightbox-meta"></p>' +
    '<p class="lightbox-description"></p>' +
    "</figcaption>" +
    "</figure>";
  document.body.appendChild(boite);

  // Clic sur le fond (et non sur la vidéo) = fermeture.
  boite.addEventListener("click", (e) => {
    if (e.target === boite) fermerLightbox();
  });
  boite.querySelector(".lightbox-fermer").addEventListener("click", fermerLightbox);
  // Touche Échap = fermeture.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !boite.hidden) fermerLightbox();
  });
  return boite;
}

/* Ouvre la lightbox sur une vidéo du catalogue. */
function ouvrirLightbox(video) {
  if (!lightbox) lightbox = construireLightbox();
  const lecteur = lightbox.querySelector("video");
  lecteur.src = video.fichier;
  if (video.poster) lecteur.poster = video.poster;
  lightbox.querySelector(".lightbox-titre").textContent = video.titre;
  lightbox.querySelector(".lightbox-meta").textContent =
    formaterDate(video.date) +
    " · " +
    video.duree +
    " · " +
    (video.acteurs || []).join(", ");
  lightbox.querySelector(".lightbox-description").textContent = video.description || "";
  lightbox.hidden = false;
  document.body.classList.add("sans-defilement");
  // La lecture automatique peut être refusée par le navigateur : sans gravité.
  lecteur.play().catch(() => {});
}

/* Ferme la lightbox et libère la ressource vidéo. */
function fermerLightbox() {
  if (!lightbox || lightbox.hidden) return;
  const lecteur = lightbox.querySelector("video");
  lecteur.pause();
  lecteur.removeAttribute("src");
  lecteur.load();
  lightbox.hidden = true;
  document.body.classList.remove("sans-defilement");
}

/* --------------------------------------------------------------------------
   Cartes vidéo (commun à toutes les pages)
   -------------------------------------------------------------------------- */

function positionnerAuMilieu(lecteur) {
  if (!Number.isFinite(lecteur.duration) || lecteur.duration <= 0) return;
  try {
    lecteur.currentTime = lecteur.duration / 2;
  } catch {}
}

/* Affiche la frame centrale comme vignette. Le poster GIF reste visible
   pendant le chargement des métadonnées et le positionnement dans la vidéo. */
function installerVignetteMilieu(lecteur) {
  const positionner = () => {
    lecteur.pause();
    positionnerAuMilieu(lecteur);
  };
  if (lecteur.readyState >= 1) {
    positionner();
  } else {
    lecteur.addEventListener("loadedmetadata", positionner, { once: true });
  }
}

/* Démarre l'aperçu muet au milieu de la vidéo. Si les métadonnées ne sont
   pas encore chargées, on attend loadedmetadata ; un départ prématuré du
   pointeur annule cette attente. */
function installerApercuSurvol(carte, lecteur) {
  let enAttenteMetadata = null;

  const demarrerAuMilieu = () => {
    enAttenteMetadata = null;
    positionnerAuMilieu(lecteur);
    lecteur.play().catch(() => {});
  };

  carte.addEventListener("mouseenter", () => {
    if (lecteur.readyState >= 1) {
      demarrerAuMilieu();
    } else {
      enAttenteMetadata = demarrerAuMilieu;
      lecteur.addEventListener("loadedmetadata", enAttenteMetadata, { once: true });
    }
  });

  carte.addEventListener("mouseleave", () => {
    if (enAttenteMetadata) {
      lecteur.removeEventListener("loadedmetadata", enAttenteMetadata);
      enAttenteMetadata = null;
    }
    lecteur.pause();
    positionnerAuMilieu(lecteur);
  });
}

/* Crée la carte HTML d'une vidéo : vignette animée au survol + infos. */
function creerCarte(video) {
  const carte = document.createElement("article");
  carte.className = "carte";
  carte.tabIndex = 0;

  const vignette = document.createElement("div");
  vignette.className = "vignette";

  const lecteur = document.createElement("video");
  lecteur.muted = true;       // indispensable pour la lecture auto au survol
  lecteur.playsInline = true;
  lecteur.preload = "metadata"; // le poster GIF attend la frame centrale
  lecteur.src = video.fichier;
  if (video.poster) lecteur.poster = video.poster;
  installerVignetteMilieu(lecteur);

  const badge = document.createElement("span");
  badge.className = "badge-duree";
  badge.textContent = video.duree || "—";

  vignette.append(lecteur, badge);

  const infos = document.createElement("div");
  infos.className = "carte-infos";

  const titre = document.createElement("h3");
  titre.textContent = video.titre;

  const meta = document.createElement("p");
  meta.className = "carte-meta";
  meta.textContent = formaterDate(video.date) + " · " + video.duree;

  const acteurs = document.createElement("p");
  acteurs.className = "carte-acteurs";
  acteurs.textContent = (video.acteurs || []).join(", ");

  infos.append(titre, meta, acteurs);
  if (video.categories && video.categories.length) {
    const categories = document.createElement("p");
    categories.className = "carte-categories";
    categories.textContent = video.categories.join(" · ");
    infos.appendChild(categories);
  }
  carte.append(vignette, infos);

  // Aperçu depuis le milieu, puis pause et retour à la frame centrale.
  installerApercuSurvol(carte, lecteur);

  // Clic (ou touche Entrée / Espace) = lecture dans la lightbox.
  carte.addEventListener("click", () => ouvrirLightbox(video));
  carte.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      ouvrirLightbox(video);
    }
  });

  return carte;
}

/* Remplit un conteneur avec une grille de cartes. */
function afficherGrille(conteneur, videos) {
  if (!conteneur) return;
  conteneur.textContent = "";
  if (!videos.length) {
    const vide = document.createElement("p");
    vide.className = "message-vide";
    vide.textContent = "Aucune vidéo dans cette section pour le moment.";
    conteneur.appendChild(vide);
    return;
  }
  const grille = document.createElement("div");
  grille.className = "grille";
  videos.forEach((v) => grille.appendChild(creerCarte(v)));
  conteneur.appendChild(grille);
}

/* --------------------------------------------------------------------------
   Décoration aléatoire des côtés (change à chaque rafraîchissement)
   -------------------------------------------------------------------------- */

function decorerCotes() {
  if (!SIDES.length) return;
  ["gauche", "droite"].forEach((cote) => {
    const img = document.createElement("img");
    img.src = hasard(SIDES);
    img.alt = "";
    img.setAttribute("aria-hidden", "true");
    img.className = "decor-cote decor-" + cote;
    document.body.appendChild(img);
  });
}

/* --------------------------------------------------------------------------
   Page d'accueil : bannière, 8 vidéos aléatoires + 50 vidéos récentes
   -------------------------------------------------------------------------- */

function initialiserAccueil() {
  const banniere = document.getElementById("banniere");
  if (banniere && IMAGES_DECOR.length) {
    banniere.style.backgroundImage = "url('" + hasard(IMAGES_DECOR) + "')";
  }
  afficherGrille(
    document.getElementById("grille-aleatoires"),
    selectionAleatoire(CATALOGUE, NB_ALEATOIRES)
  );

  // Tri par numéro de fichier décroissant, sans utiliser les métadonnées.
  const recentes = videosLesPlusRecentes(CATALOGUE, LIMITE_ACCUEIL);
  afficherGrille(document.getElementById("grille-accueil"), recentes);
}

/* --------------------------------------------------------------------------
   Sommaire Catalogue : une carte cliquable par catégorie, avec la vignette
   de sa vidéo au numéro le plus élevé.
   -------------------------------------------------------------------------- */

function creerCarteCategorie(categorie, numero, videos) {
  const lien = document.createElement("a");
  lien.className = "carte categorie-carte";
  lien.href = "pages/page" + numero + ".html";
  lien.setAttribute("aria-label", "Ouvrir la catégorie " + categorie);

  const vignette = document.createElement("div");
  vignette.className = "vignette";
  const recente = videosLesPlusRecentes(videos, 1)[0];

  if (recente) {
    const lecteur = document.createElement("video");
    lecteur.muted = true;
    lecteur.playsInline = true;
    lecteur.preload = "metadata";
    lecteur.src = recente.fichier;
    if (recente.poster) lecteur.poster = recente.poster;
    installerVignetteMilieu(lecteur);

    const badge = document.createElement("span");
    badge.className = "badge-duree";
    badge.textContent = recente.duree || "—";
    vignette.append(lecteur, badge);
    installerApercuSurvol(lien, lecteur);
  } else {
    const vide = document.createElement("p");
    vide.className = "message-vide";
    vide.textContent = "Aucune vidéo";
    vignette.appendChild(vide);
  }

  const infos = document.createElement("div");
  infos.className = "carte-infos";
  const titre = document.createElement("h2");
  titre.className = "categorie-titre";
  titre.textContent = categorie;
  const compteur = document.createElement("p");
  compteur.className = "carte-meta";
  compteur.textContent = videos.length + (videos.length > 1 ? " vidéos" : " vidéo");
  const derniere = document.createElement("p");
  derniere.className = "categorie-derniere";
  derniere.textContent = recente ? "Plus récente : " + recente.titre : "Aucune vidéo pour le moment";
  infos.append(titre, compteur, derniere);

  lien.append(vignette, infos);
  return lien;
}

function initialiserCategories() {
  const conteneur = document.getElementById("grille-categories");
  if (!conteneur) return;
  conteneur.textContent = "";
  repartitionParPage(CATALOGUE).forEach((videos, i) => {
    conteneur.appendChild(creerCarteCategorie(CATEGORIES_PAR_PAGE[i], i + 1, videos));
  });
}

/* --------------------------------------------------------------------------
   Pages de catégories : sélection de vidéos + navigation de pagination
   -------------------------------------------------------------------------- */

function initialiserPageCatalogue() {
  const numero = parseInt(document.body.dataset.num, 10) || 1;
  const pages = repartitionParPage(CATALOGUE);
  const videos = pages[numero - 1] || [];

  const categorie = CATEGORIES_PAR_PAGE[numero - 1] || "Catégorie inconnue";
  const titre = document.getElementById("titre-page");
  if (titre) titre.textContent = categorie + " — page " + numero + " sur " + NB_PAGES;
  document.title = "Ma Vidéothèque — " + categorie;

  afficherGrille(document.getElementById("grille-page"), videos);
  construirePagination(numero);
}

/* Construit la navigation « Précédent / 1 2 ... 10 / Suivant ». */
function construirePagination(numero) {
  const nav = document.getElementById("pagination");
  if (!nav) return;
  nav.textContent = "";

  // Un lien, ou un simple span pour la page active et les liens désactivés.
  const element = (label, cible, options) => {
    const actifOuDesactive = options.actif || options.desactive;
    const el = document.createElement(actifOuDesactive ? "span" : "a");
    el.textContent = label;
    el.className =
      "page-lien" +
      (options.actif ? " actif" : "") +
      (options.desactive ? " desactive" : "");
    if (!actifOuDesactive) el.href = cible;
    if (options.actif) el.setAttribute("aria-current", "page");
    return el;
  };

  nav.appendChild(
    element("← Précédent", "pages/page" + (numero - 1) + ".html", {
      desactive: numero <= 1
    })
  );
  for (let p = 1; p <= NB_PAGES; p++) {
    const lien = element(String(p), "pages/page" + p + ".html", {
      actif: p === numero
    });
    lien.title = "Page " + p + " : " + CATEGORIES_PAR_PAGE[p - 1];
    lien.setAttribute("aria-label", lien.title);
    nav.appendChild(lien);
  }
  nav.appendChild(
    element("Suivant →", "pages/page" + (numero + 1) + ".html", {
      desactive: numero >= NB_PAGES
    })
  );
}

/* --------------------------------------------------------------------------
   Page Acteurs : annuaire photo, sections et filtres A-Z
   -------------------------------------------------------------------------- */

function urlPhotoActeur(acteur, index) {
  if (PHOTOS_ACTEURS[acteur]) return PHOTOS_ACTEURS[acteur];
  return IMAGES_DECOR.length ? IMAGES_DECOR[index % IMAGES_DECOR.length] : "";
}

function creerPhotoActeur(acteur, index, classe) {
  const url = urlPhotoActeur(acteur, index);
  if (!url) return null;
  const photo = document.createElement("img");
  photo.className = classe;
  photo.src = url;
  photo.alt = "Photo de " + acteur;
  return photo;
}

function initialiserActeurs() {
  const conteneur = document.getElementById("liste-acteurs");
  if (!conteneur) return;

  const groupes = grouperParActeur(CATALOGUE);
  conteneur.textContent = "";

  groupes.forEach((g, i) => {
    const section = document.createElement("section");
    section.className = "acteur-section";
    section.id = "acteur-" + slugifier(g.acteur);
    if (IMAGES_DECOR.length) {
      const imageFond = IMAGES_DECOR[(i * 5 + 12) % IMAGES_DECOR.length];
      section.style.setProperty("--img-fond", "url('" + imageFond + "')");
    }

    const titre = document.createElement("h2");
    const photo = creerPhotoActeur(g.acteur, i, "acteur-photo");
    if (photo) titre.appendChild(photo);
    titre.appendChild(document.createTextNode(g.acteur));

    const compteur = document.createElement("span");
    compteur.className = "compteur";
    compteur.textContent =
      g.videos.length + (g.videos.length > 1 ? " vidéos" : " vidéo");
    titre.appendChild(compteur);

    const grille = document.createElement("div");
    section.append(titre, grille);
    conteneur.appendChild(section);
    afficherGrille(grille, g.videos);
  });

  construireAnnuaireActeurs(groupes);
  construireFiltres(groupes);
}

/* Annuaire cliquable : photo, nom et nombre de vidéos ; défilement doux
   vers la section de l'acteur sans rechargement. */
function construireAnnuaireActeurs(groupes) {
  const annuaire = document.getElementById("annuaire-acteurs");
  if (!annuaire) return;
  annuaire.textContent = "";

  groupes.forEach((g, i) => {
    const id = "acteur-" + slugifier(g.acteur);
    const lien = document.createElement("a");
    lien.className = "annuaire-acteur";
    lien.href = "#" + id;
    lien.setAttribute("aria-label", "Voir les vidéos de " + g.acteur);

    const photo = creerPhotoActeur(g.acteur, i, "annuaire-photo");
    if (photo) {
      photo.alt = "";
      lien.appendChild(photo);
    }

    const nom = document.createElement("span");
    nom.className = "annuaire-nom";
    nom.textContent = g.acteur;

    const compteur = document.createElement("span");
    compteur.className = "annuaire-compteur";
    compteur.textContent = g.videos.length + (g.videos.length > 1 ? " vidéos" : " vidéo");

    lien.append(nom, compteur);
    lien.addEventListener("click", (e) => {
      e.preventDefault();
      annuaire.querySelectorAll(".annuaire-acteur").forEach((a) => a.classList.remove("actif"));
      lien.classList.add("actif");
      const cible = document.getElementById(id);
      if (cible) cible.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    annuaire.appendChild(lien);
  });
}

/* Barre A-Z : un bouton par lettre présente, défilement doux vers la
   première section d'acteur correspondante, sans rechargement de page. */
function construireFiltres(groupes) {
  const barre = document.getElementById("filtres-lettres");
  if (!barre) return;
  barre.textContent = "";

  const lettres = new Map(); // lettre -> identifiant de la 1re section
  groupes.forEach((g) => {
    // normalize("NFD") ramène les accents à leur lettre de base (É -> E).
    const lettre = g.acteur.normalize("NFD")[0].toUpperCase();
    if (!lettres.has(lettre)) lettres.set(lettre, "acteur-" + slugifier(g.acteur));
  });

  [...lettres.keys()]
    .sort((a, b) => a.localeCompare(b, "fr"))
    .forEach((lettre) => {
      const bouton = document.createElement("button");
      bouton.type = "button";
      bouton.textContent = lettre;
      bouton.className = "lettre";
      bouton.addEventListener("click", () => {
        barre.querySelectorAll(".lettre").forEach((b) => b.classList.remove("actif"));
        bouton.classList.add("actif");
        const cible = document.getElementById(lettres.get(lettre));
        if (cible) cible.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      barre.appendChild(bouton);
    });
}

/* --------------------------------------------------------------------------
   Point d'entrée commun à toutes les pages.
   Le type de page est porté par <body data-page="..."> (et data-num pour
   les pages de catalogue).
   -------------------------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  decorerCotes();
  const page = document.body.dataset.page;
  if (page === "accueil") initialiserAccueil();
  else if (page === "categories") initialiserCategories();
  else if (page === "catalogue") initialiserPageCatalogue();
  else if (page === "acteurs") initialiserActeurs();
});
