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

// Images décoratives affichées sur les bords de la page, tirées au hasard
// à chaque chargement (un côté gauche et un côté droit).
// >>> COMPLÉTEZ CETTE LISTE avec vos vrais fichiers du dossier images/sides/ <<<
// >>> (supprimez les entrées qui ne correspondent à aucun fichier chez vous) <<<
const SIDES = [
  "images/sides/side1.png",
  "images/sides/side2.png",
  "images/sides/side3.png",
  "images/sides/side4.png",
  "images/sides/side5.png",
  "images/sides/side6.png",
  "images/sides/side7.png",
  "images/sides/side8.png"
];

// Images d'illustration : bannière d'accueil (aléatoire) et fonds des
// sections de la page Acteurs (une image différente par section).
const IMAGES_DECOR = [];
for (let i = 1; i <= 44; i++) {
  IMAGES_DECOR.push("images/img" + i + ".png");
}

const NB_PAGES = 10;       // Nombre de pages de catalogue
const LIMITE_ACCUEIL = 50; // Nombre maximum de vidéos sur l'accueil

/* --------------------------------------------------------------------------
   Petits utilitaires
   -------------------------------------------------------------------------- */

/* Tire un élément au hasard dans un tableau. */
function hasard(tableau) {
  return tableau[Math.floor(Math.random() * tableau.length)];
}

/* Formate une date ISO (AAAA-MM-JJ) en date française lisible. */
function formaterDate(iso) {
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

/* Répartit les vidéos sur NB_PAGES pages.
   Si TOUTES les entrées ont un champ `page` valide (1..NB_PAGES), il est
   utilisé ; sinon on découpe uniformément dans l'ordre du catalogue. */
function repartitionParPage(videos) {
  const pages = Array.from({ length: NB_PAGES }, () => []);
  if (!videos.length) return pages;

  const manuel = videos.every(
    (v) => Number.isInteger(v.page) && v.page >= 1 && v.page <= NB_PAGES
  );

  videos.forEach((v, i) => {
    const index = manuel
      ? v.page - 1
      : Math.min(NB_PAGES - 1, Math.floor((i * NB_PAGES) / videos.length));
    pages[index].push(v);
  });
  return pages;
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
  lecteur.preload = "metadata"; // la frame affichée sert de vignette
  lecteur.src = video.fichier;
  if (video.poster) lecteur.poster = video.poster;

  const badge = document.createElement("span");
  badge.className = "badge-duree";
  badge.textContent = video.duree;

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
  carte.append(vignette, infos);

  // Aperçu « extrait au survol » : lecture muette à l'entrée du pointeur,
  // pause + retour au début à la sortie.
  carte.addEventListener("mouseenter", () => {
    lecteur.play().catch(() => {});
  });
  carte.addEventListener("mouseleave", () => {
    lecteur.pause();
    lecteur.currentTime = 0;
  });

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
   Page d'accueil : bannière aléatoire + 50 vidéos les plus récentes
   -------------------------------------------------------------------------- */

function initialiserAccueil() {
  const banniere = document.getElementById("banniere");
  if (banniere && IMAGES_DECOR.length) {
    banniere.style.backgroundImage = "url('" + hasard(IMAGES_DECOR) + "')";
  }
  // Tri par date décroissante (les dates ISO se comparent comme des chaînes),
  // puis on ne garde que les LIMITE_ACCUEIL plus récentes.
  const recentes = [...CATALOGUE]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, LIMITE_ACCUEIL);
  afficherGrille(document.getElementById("grille-accueil"), recentes);
}

/* --------------------------------------------------------------------------
   Pages de catalogue : tranche de vidéos + navigation de pagination
   -------------------------------------------------------------------------- */

function initialiserPageCatalogue() {
  const numero = parseInt(document.body.dataset.num, 10) || 1;
  const pages = repartitionParPage(CATALOGUE);
  const videos = pages[numero - 1] || [];

  const titre = document.getElementById("titre-page");
  if (titre) titre.textContent = "Catalogue — page " + numero;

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
    nav.appendChild(
      element(String(p), "pages/page" + p + ".html", { actif: p === numero })
    );
  }
  nav.appendChild(
    element("Suivant →", "pages/page" + (numero + 1) + ".html", {
      desactive: numero >= NB_PAGES
    })
  );
}

/* --------------------------------------------------------------------------
   Page Acteurs : une section par acteur + barre de filtres A-Z
   -------------------------------------------------------------------------- */

function initialiserActeurs() {
  const conteneur = document.getElementById("liste-acteurs");
  if (!conteneur) return;

  const groupes = grouperParActeur(CATALOGUE);
  conteneur.textContent = "";

  groupes.forEach((g, i) => {
    const section = document.createElement("section");
    section.className = "acteur-section";
    section.id = "acteur-" + slugifier(g.acteur);
    // Une image de fond différente par section (décor très discret en CSS).
    const imageFond = IMAGES_DECOR[(i * 5 + 12) % IMAGES_DECOR.length];
    section.style.setProperty("--img-fond", "url('" + imageFond + "')");

    const titre = document.createElement("h2");
    titre.textContent = g.acteur;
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

  construireFiltres(groupes);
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
  else if (page === "catalogue") initialiserPageCatalogue();
  else if (page === "acteurs") initialiserActeurs();
});
