import {
  NAV_ANCHORS,
  githubProfile,
  linkedinProfile,
  identityShared,
  sectionFlags,
  socials,
  stackItems,
} from "@/content/shared";
import type { SiteContent } from "@/content/types";

/**
 * Contenu français — version de référence.
 *
 * Identité, positionnement, compétences, stack, FAQ et contact décrivent le
 * profil réel, comme les cinq projets et les statistiques. Restent issus de
 * la maquette, donc **non vérifiés** : les deux articles de veille et les
 * témoignages, tous deux désactivés (voir `sectionFlags`). Ils sont signalés
 * par un commentaire « maquette » et suivis dans TASKS.md.
 */
export const fr: SiteContent = {
  identity: {
    ...identityShared,
    role: "Data Analyst · Statistiques & Machine Learning",
    availability: "Ouvert aux opportunités",
  },

  socials,
  sections: sectionFlags,

  nav: [
    { label: "à propos", href: NAV_ANCHORS.about },
    { label: "projets", href: NAV_ANCHORS.projects },
    { label: "compétences", href: NAV_ANCHORS.skills },
    { label: "veille", href: NAV_ANCHORS.articles },
  ],

  ui: {
    skipToContent: "Aller au contenu",
    mainNavLabel: "Navigation principale",
    localeSwitcherLabel: "Choisir la langue",
    headerContact: "contact",
    notFound: {
      code: "ERREUR 404",
      title: "CETTE PAGE N'EXISTE PAS",
      body: "Le lien est peut-être obsolète. Tout le portfolio tient sur une seule page.",
      cta: "RETOUR À L'ACCUEIL",
    },
  },

  hero: {
    title:
      "Vos Données Contiennent Déjà Les Réponses. Mon Métier Est De Les Rendre Lisibles.",
    subtitle:
      "Data analyst diplômé en data science. Je remets en état les jeux de données les plus imparfaits, j'en tire des analyses statistiques et prédictives fiables, et j'en restitue une lecture claire sous Power BI ou Looker Studio.",
    cta: { label: "projets sélectionnés", href: NAV_ANCHORS.projects },
    strip: {
      text: "Découvrez mon parcours — licence en informatique, développement d'applications, master en data science — et les projets qui ont construit ma manière de travailler.",
      cta: { label: "à propos de moi", href: NAV_ANCHORS.about },
    },
  },

  skills: {
    title: ["CE QUE JE PEUX", "FAIRE POUR VOUS"],
    intro:
      "Tout part d'un jeu de données fiable. Je documente chaque décision de nettoyage, puis j'explique ce que l'analyse démontre — et ce qu'elle ne démontre pas.",
    items: [
      {
        title: "1. NETTOYAGE & PRÉPARATION DES DONNÉES",
        body: "Le cœur de mon travail. Python, Pandas, NumPy : audit de la qualité avant toute chose, traitement des valeurs manquantes et aberrantes, normalisation des formats, déduplication, jointures de sources multiples. Chaque correction est justifiée et tracée, et le traitement est reproductible d'un bout à l'autre.",
      },
      {
        title: "2. ANALYSE STATISTIQUE & EXPLORATION (EDA)",
        body: "Lecture critique des distributions, corrélations, tests d'hypothèses, segmentation. Je documente ce que les données peuvent — et ne peuvent pas — démontrer, et je distingue toujours une corrélation d'une causalité.",
      },
      {
        title: "3. MACHINE LEARNING",
        body: "Régression, classification, validation croisée et évaluation des modèles avec scikit-learn. Je m'attache autant à mesurer la performance qu'à expliquer ce que le modèle a réellement appris, et sur quelles variables il s'appuie.",
      },
      {
        title: "4. VISUALISATION & RESTITUTION",
        body: "Power BI et Looker Studio pour les tableaux de bord partagés, Matplotlib et Seaborn pour l'analyse. Des graphiques choisis pour la question posée et commentés, pour qu'une équipe non technique sache quoi en faire.",
      },
      {
        title: "5. SQL & BASES DE DONNÉES",
        body: "PostgreSQL : requêtes analytiques, CTE, fonctions de fenêtrage, conception de schéma et modélisation pour l'analyse.",
      },
      {
        title: "6. AUTOMATISATION",
        body: "Scripts et traitements planifiés pour supprimer les étapes manuelles récurrentes : collecte, contrôle de qualité, rafraîchissement des livrables.",
      },
      {
        title: "7. DÉVELOPPEMENT D'API",
        body: "FastAPI et Flask, hérités de ma licence en informatique : exposer un jeu de données ou un modèle derrière une interface stable et documentée, quand un fichier ou un tableau de bord ne suffit pas.",
      },
    ],
  },

  about: {
    title: "À PROPOS DE MOI",
    body: "Je m'appelle Yann Niangara, data analyst. Une licence en informatique, du développement d'applications, puis un master en data science : ce parcours technique me sert surtout à fiabiliser la donnée avant de l'analyser. C'est là que je passe le plus de temps, parce qu'une analyse ne vaut jamais mieux que le jeu de données qui la porte. Ensuite viennent les statistiques, le machine learning, et le travail de restitution — expliquer un résultat aussi clairement que l'obtenir. Je suis ouvert au CDI, aux missions freelance comme à l'alternance.",
    cta: { label: "MON PARCOURS", href: linkedinProfile },
    /** Chiffres confirmés par Yann le 22 décembre 2026 : les projets sont ceux du site. */
    stats: [
      { value: 5, label: "Projets data réalisés" },
      { value: 24, label: "Mois de formation en data" },
      { value: 4, label: "Certifications obtenues" },
    ],
  },

  projects: {
    title: "PROJETS PHARES",
    intro:
      "Cinq projets menés de la donnée brute à l'outil qui s'en sert, avec le détail des outils employés.",
    cta: { label: "VOIR TOUS LES PROJETS", href: githubProfile },
    items: [
      {
        badge: "MACHINE LEARNING",
        title: "PRÉDICTION DE CHURN · KKBOX",
        description:
          "Application en ligne d'aide à la rétention pour un service de streaming. Chaque lundi, elle classe les abonnés selon leur risque de partir et indique, pour chacun, quoi lui dire au téléphone. Sur 50 appels par semaine, le modèle trouve en moyenne 14 vrais départs, contre 4 pour un tri par revenu — mesuré sur 76 semaines passées qu'il n'avait jamais vues. Python, XGBoost, scikit-learn, Streamlit.",
        mediaLabel: "application en ligne · résultats",
        image: "/projects/churn-application.png",
        tint: "neutral",
        href: "https://appapppy-gm32tcl7sk2qhllhvg9vdv.streamlit.app/",
      },
      {
        badge: "POWER BI",
        title: "ANALYSE DES VENTES RETAIL",
        description:
          "418 000 lignes de ticket sur 18 mois et 16 magasins, nettoyées sous SQL Server puis modélisées en étoile. Six pages Power BI et 65 mesures DAX : saisonnalité corrigée du double comptage, marges par catégorie, magasins comparés au mètre carré. Trois recommandations d'assortiment chiffrées en découlent, chacune avec ses limites. Données synthétiques. SQL Server, Power Query, DAX.",
        mediaLabel: "power bi · page synthèse",
        image: "/projects/ventes-retail-synthese.png",
        tint: "green",
        href: "https://github.com/3318black/VentesRetail",
      },
      {
        badge: "PYTHON · MACHINE LEARNING",
        title: "TARIFICATION HÔTELIÈRE",
        description:
          "Moteur de revenue management hôtelier : segmentation des nuits, prévision de la demande par Gradient Boosting (3,2 chambres d'erreur moyenne sur une période de test jamais vue) et prix recommandé qui maximise la marge sous contraintes de capacité, de bornes et de variation journalière. Les limites sont affichées plutôt que masquées : élasticité biaisée par les prix passés, bandes de prix plutôt qu'un chiffre unique. API protégée par jeton, 58 tests. Données synthétiques ; projet en cours, la plateforme de données autour du moteur en est à la phase 1 sur 10. Python, scikit-learn, FastAPI.",
        mediaLabel: "rapport du moteur · prix par segment",
        image: "/projects/tarification-hoteliere-rapport.png",
        tint: "blue",
        href: "https://github.com/3318black/hotel-pricing-platform",
      },
      {
        badge: "DATA ENGINEERING",
        title: "OBSERVATOIRE DES OFFRES D'EMPLOI DATA",
        description:
          "Chaîne complète, de la collecte d'offres d'emploi au tableau de bord : collecteur avec repli, réponses brutes conservées, ETL Pandas (villes, salaires, compétences), base PostgreSQL, API Flask avec authentification JWT et rôles, interface Next.js. Trois modèles scikit-learn prédisent le salaire, la catégorie et la séniorité d'une offre. L'API InfoJobs n'ayant pas répondu, les 540 offres sont des données de démonstration : c'est la chaîne technique qui est à juger. Python, Flask, PostgreSQL, Next.js.",
        mediaLabel: "tableau de bord · offres et compétences",
        image: "/projects/observatoire-emploi-dashboard.png",
        tint: "amber",
        href: "https://github.com/3318black/job-market-analyzer",
      },
      {
        badge: "BACKEND PYTHON",
        title: "GESTION HOSPITALIÈRE",
        description:
          "Application web de gestion d'un établissement de santé : services, médecins, patients, chambres, admissions, consultations, médicaments et prescriptions, avec trois rapports d'activité. Les règles d'intégrité sont tenues par l'application : aucune fiche encore référencée ne peut être supprimée, aucune sortie ne peut précéder l'admission, aucun numéro de chambre n'est dupliqué. Les 30 pages sont parcourues par des tests automatisés. Python, Flask, SQLAlchemy, WTForms, SQL Server.",
        mediaLabel: "application · tableau de bord",
        image: "/projects/gestion-hospitaliere-dashboard.png",
        tint: "panel",
        href: "https://github.com/3318black/gestion-hospitaliere",
      },
    ],
  },

  stack: { title: "STACK TECHNIQUE", items: stackItems },

  testimonials: {
    title: "CE QU'ON DIT DE MON TRAVAIL",
    intro: "Retours d'enseignants et de camarades de projet collectif.",
    /** maquette — CONTENU FICTIF, section désactivée */
    items: [
      {
        kind: "quote",
        quote:
          "« Yann pose les bonnes questions avant de toucher aux données. Son dashboard sur les ventes a été repris tel quel par le groupe projet. »",
        author: "Claire Fontaine — enseignante en statistiques",
      },
      {
        kind: "metric",
        value: "96 %",
        caption:
          "de précision sur le modèle de churn, validé en cross-validation",
        emphasis: "neon",
      },
      {
        kind: "quote",
        quote:
          "« Rigoureux sur la qualité des données et clair dans ses restitutions. Il rend l'analyse compréhensible par des profils non techniques. »",
        author: "Marc Delaunay — tuteur, projet data collectif",
      },
      {
        kind: "quote",
        quote:
          "« Il a repris tout notre jeu de données, corrigé les doublons que personne n'avait vus et refait la structure du rapport en deux jours. »",
        author: "Sarah Amrani — binôme de projet",
      },
      {
        kind: "quote",
        quote:
          "« Autonome sur SQL et Power BI, et surtout capable d'expliquer ce que le chiffre veut dire. »",
        author: "Luc Berrada — responsable de la formation",
      },
      {
        kind: "metric",
        value: "- 32 %",
        caption:
          "de temps de reporting après automatisation du tableau de bord RH",
        emphasis: "dark",
      },
    ],
  },

  faq: {
    title: ["QUESTIONS", "FRÉQUENTES"],
    intro:
      "Ce qu'on me demande le plus souvent en entretien. Une autre question ? Le formulaire est juste en dessous.",
    items: [
      {
        title: "QUELLES TECHNOLOGIES MAÎTRISEZ-VOUS ?",
        body: "Python (Pandas, NumPy, scikit-learn) et SQL au quotidien, PostgreSQL pour les bases, Power BI (DAX, Power Query) et Looker Studio pour les tableaux de bord partagés. FastAPI et Flask quand un traitement doit être exposé, Git pour le versionnement.",
      },
      {
        title: "QUEL TYPE DE POSTE RECHERCHEZ-VOUS ?",
        body: "Je suis ouvert au CDI comme aux missions freelance, et l'alternance reste envisageable. Le format compte moins que le sujet : les projets où la donnée débouche sur une décision ou un outil réellement utilisé.",
      },
      {
        title: "COMMENT TRAVAILLEZ-VOUS SUR UN PROJET DATA ?",
        body: "Cadrage de la question métier, puis un audit de qualité systématique : tant que le jeu de données n'est pas fiable, l'analyse ne veut rien dire. Viennent ensuite l'exploration, la modélisation si elle se justifie, et la restitution — rapport, tableau de bord Power BI ou Looker Studio, ou API selon l'usage. Chaque décision de nettoyage est documentée et reproductible.",
      },
      {
        title: "AVEZ-VOUS DÉJÀ TRAVAILLÉ EN ÉQUIPE ?",
        body: "Oui, sur plusieurs projets collectifs : répartition des tâches sur Git, revues de code croisées et restitution devant un jury.",
      },
      {
        title: "TRAVAILLEZ-VOUS À DISTANCE ?",
        body: "Hybride ou présentiel en Île-de-France, distanciel possible ponctuellement.",
      },
      {
        title: "COMMENT DÉMARRER UNE COLLABORATION ?",
        body: "Un message via le formulaire, puis un échange de 20 minutes pour comprendre vos données et vos priorités.",
      },
    ],
  },

  articles: {
    title: "VEILLE DATA",
    intro:
      "Ce que je lis, teste et retiens sur les outils et les méthodes d'analyse.",
    /**
     * maquette — articles inventés, liens factices. Les remplacer, ou masquer
     * la section entière via `sectionFlags.showArticles`.
     */
    items: [
      {
        category: "MÉTHODE",
        date: "12 JUIN 2026",
        title: "NETTOYER UN JEU DE DONNÉES EN 5 ÉTAPES REPRODUCTIBLES",
        excerpt:
          "La checklist que j'applique avant toute analyse, du typage des colonnes à la traçabilité des corrections.",
        href: githubProfile,
      },
      {
        category: "OUTILS",
        date: "28 MAI 2026",
        title: "POWER BI OU TABLEAU : COMMENT JE CHOISIS",
        excerpt:
          "Comparaison sur un même jeu de données retail : modélisation, rapidité de prototypage et partage en équipe.",
        href: githubProfile,
      },
    ],
  },

  contact: {
    title: "TRAVAILLONS ENSEMBLE",
    intro:
      "Un poste, une mission freelance ou une alternance : dites-moi ce dont vous avez besoin, je réponds sous 24 h.",
    submitLabel: "ENVOYER",
    submittingLabel: "ENVOI…",
    subjectLabels: {
      job: "Poste (CDI/CDD)",
      apprenticeship: "Alternance",
      freelance: "Mission freelance",
      other: "Autre",
    },
    fields: {
      name: "NOM",
      email: "EMAIL",
      subject: "SUJET",
      message: "MESSAGE",
    },
    placeholders: {
      name: "Votre nom",
      email: "vous@entreprise.com",
      message: "Parlez-moi de vos données…",
    },
    success: "Message envoyé. Je réponds sous 24 h.",
    errorGeneric:
      "L'envoi a échoué. Réessayez, ou écrivez-moi directement par email.",
    errorRateLimit:
      "Trop de messages envoyés. Réessayez dans quelques minutes.",
    validation: {
      nameMin: "Votre nom doit contenir au moins 2 caractères.",
      nameMax: "Votre nom ne peut pas dépasser 80 caractères.",
      emailInvalid: "Adresse email invalide.",
      emailMax: "Cette adresse est trop longue.",
      subjectInvalid: "Choisissez un sujet dans la liste.",
      messageMin:
        "Décrivez votre besoin en quelques mots (20 caractères minimum).",
      messageMax: "Merci de rester sous 2000 caractères.",
    },
  },

  footer: { copyright: "© 2026 YANN NIANGARA — PORTFOLIO DATA ANALYST" },
};
