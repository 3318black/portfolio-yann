import type { NavLink } from "@/content/types";

/**
 * Valeurs identiques dans toutes les langues.
 *
 * Les garder ici évite de répéter une adresse email ou une URL dans trois
 * fichiers — et donc de n'en corriger que deux le jour où elle change.
 */

export const identityShared = {
  name: "Yann Niangara",
  email: "niangara33@gmail.com",
  /**
   * Vide tant qu'aucun numéro n'est communiqué : le pied de page omet alors la
   * ligne, plutôt que d'afficher un numéro inventé cliquable.
   */
  phone: "",
  /**
   * Portrait rond de l'en-tête et du bandeau du hero.
   *
   * Recadré en carré et centré sur le visage : `object-cover` rogne au centre
   * de l'image, une source verticale se serait donc retrouvée coupée au niveau
   * du torse, sommet du crâne hors cadre.
   */
  avatar: "/yann-niangara.jpg" as string | undefined,
  /**
   * « Portrait secondaire » de la section contact : la remise du diplôme,
   * recadrée de 1280 × 854 à 940 × 854 pour centrer les deux personnes,
   * avec une légère accentuation de netteté.
   *
   * Le cadre change de forme selon l'écran — vertical sur deux colonnes,
   * horizontal sur tablette, presque carré sur mobile. Horizontalement, le
   * rognage reste centré sur les deux visages ; verticalement, il remonte à
   * hauteur des yeux, sans quoi le cadre de la tablette coupait les visages.
   */
  portrait: "/yann-niangara-diplome.jpg" as string | undefined,
  portraitFocus: "50% 25%",
} as const;

/** Repris par le bouton de la section À propos, qui renvoie au parcours. */
export const linkedinProfile =
  "https://www.linkedin.com/in/yann-niangara-9b32a1395/";

/**
 * Le troisième lien de la maquette, « KAGGLE », avait été retiré faute de
 * profil. Il est rétabli depuis que le profil porte de vrais jeux de données
 * et notebooks : un profil vide aurait desservi plus qu'aidé.
 */
export const socials: readonly NavLink[] = [
  { label: "LINKEDIN", href: linkedinProfile },
  { label: "GITHUB", href: "https://github.com/3318black" },
  { label: "KAGGLE", href: "https://www.kaggle.com/yannniangara" },
];

export const githubProfile = "https://github.com/3318black";

export const sectionFlags = {
  /**
   * Désactivé : les témoignages de la maquette sont fictifs et attribués à des
   * personnes nommées qui n'existent pas. Ne repasser ce drapeau à `true`
   * qu'après avoir remplacé le contenu par de vrais retours.
   */
  showTestimonials: false,
  /**
   * Désactivé : les deux articles de veille de la maquette sont inventés et
   * leurs liens factices. Ne repasser à `true` qu'avec de vrais articles. Le
   * lien « veille » de la navigation disparaît avec la section.
   */
  showArticles: false,
} as const;

/**
 * Noms d'outils : ils ne se traduisent pas.
 *
 * Liste confirmée par Yann le 22 décembre 2026, Tableau, Excel et R compris.
 * POWER BI est en outre illustré par le projet d'analyse des ventes retail.
 */
export const stackItems: readonly string[] = [
  "PYTHON",
  "PANDAS",
  "NUMPY",
  "SCIKIT-LEARN",
  "SQL",
  "POSTGRESQL",
  "LOOKER STUDIO",
  "FASTAPI",
  "FLASK",
  "GIT",
  "POWER BI",
  "TABLEAU",
  "EXCEL",
  "R",
];

/**
 * Les ancres restent en français dans les trois langues : les traduire
 * casserait les liens déjà partagés, pour un gain nul en référencement.
 */
export const NAV_ANCHORS = {
  about: "#apropos",
  projects: "#projets",
  skills: "#competences",
  articles: "#veille",
  contact: "#contact",
} as const;
