# TASKS — état d'avancement

Ce qui est terminé, ce qui reste. Pour le détail des décisions et des pièges
rencontrés, voir [STEPS.md](STEPS.md).

**État général :** le site est fonctionnel et déployable. Ce qui reste relève
du contenu réel, des visuels et d'une vérification navigateur — pas du code.

---

## ✅ Terminé

### Mise en place

- [x] Analyse de la maquette `Portfolio Dark Neon.dc.html` via DesignSync
- [x] Plan validé avant toute écriture de code (§5 du CLAUDE.md)
- [x] Next 16 · React 19 · TypeScript strict · Tailwind v4 (CSS-first)
- [x] ESLint (flat config natif de `eslint-config-next` 16) · Prettier
- [x] Tokens du design en `@theme` — palette, typographie, rayons, halo néon
- [x] Polices auto-hébergées via `next/font`, aucune requête tierce

### Composants `ui/` — 16 fichiers

- [x] `button` `badge` `card` `section` `section-heading`
- [x] `input` `textarea` `select` `field`
- [x] `accordion` `avatar` `nav-pill` `stat`
- [x] `media-placeholder` `reveal` `animated-heading`

### Sections — les 11 de la maquette

- [x] Header · Hero · Compétences · À propos · Projets · Stack
- [x] Témoignages · FAQ · Veille · Contact · Footer
- [x] Drapeaux `showTestimonials` / `showArticles` repris des props du design

### Animations

- [x] Lenis synchronisé au ticker GSAP (`autoRaf: false`)
- [x] Révélations au scroll, titre hero mot à mot, parallaxe des cartes projets
- [x] Compteurs de statistiques, stagger des pills, accordéons animés
- [x] Suivi de la section active dans le menu
- [x] Navbar détachée au scroll, centrée en haut, avec animation d'entrée **et** de sortie
- [x] `prefers-reduced-motion` respecté partout

### Formulaire de contact

- [x] Schéma Zod unique partagé client/serveur
- [x] `react-hook-form`, erreurs par champ, `aria-invalid` / `aria-describedby`
- [x] Route API Resend, leurre anti-spam, limitation de débit, `replyTo`
- [x] Gabarit d'email HTML aux couleurs du design
- [x] 6 comportements de la route testés au `curl`

### Qualité

- [x] `build` · `lint` · `typecheck` verts
- [x] 9 `aria-labelledby` vérifiés, lien d'évitement, navigation clavier
- [x] Contenu intégralement lisible sans JavaScript
- [x] Correction : menu inatteignable sous 360 px
- [x] Correction : incohérence de l'indicateur d'accordéon
- [x] Correction : erreur d'hydratation sur `<html>`
- [x] `README.md` · `STEPS.md` · `TASKS.md`
- [x] `.claude/settings.*` retirés du suivi git et ignorés — ils accumulaient
      des autorisations d'outils à chaque session et polluaient tous les diffs

### Internationalisation

- [x] Trois langues rédigées et adaptées : français, anglais, espagnol
- [x] Une URL par langue (`/fr`, `/en`, `/es`), générées statiquement
- [x] Détection automatique via `Accept-Language`, tri par facteur `q`,
      correspondance sur le préfixe (`fr-CA` → `fr`), repli sur le français
- [x] Sélecteur `FR · EN · ES` dans l'en-tête, trois ancres réelles
- [x] `hreflang` et `canonical` par langue
- [x] Formulaire localisé, avec des clés de sujet stables côté serveur
- [x] Complétude garantie à la compilation par le type `SiteContent`

---

## 🔴 À faire — bloquant avant mise en ligne

### Remplacer le contenu factice

Tout est dans [content/](content/), aucun composant à toucher.
Ce qui reste est signalé par un commentaire `maquette` dans le fichier.

- [x] ~~Témoignages fictifs~~ — section masquée (`showTestimonials: false`)
- [x] ~~Email, téléphone, liens sociaux~~ — vrais liens en place, numéro retiré
- [x] ~~Statut d'étudiant, recherche de stage~~ — positionnement réécrit
- [x] ~~Projet churn fictif~~ — remplacé par
      [nsy-churn](https://github.com/3318black/nsy-churn), en tête de liste,
      chiffres repris de la mesure de référence du dépôt (14 septembre 2026).
      La carte entière pointe vers l'application Streamlit en ligne.
- [x] ~~Projet retail fictif~~ — remplacé par le vrai projet Power BI
      (418 000 lignes, 6 pages, 65 mesures DAX), données synthétiques
      signalées sur la carte. Capture de la page Synthèse en fond, sous un
      voile sombre. La carte entière pointe vers le dépôt public
      [VentesRetail](https://github.com/3318black/VentesRetail).
- [x] ~~Les 2 autres projets fictifs~~ (dashboard RH, mobilité urbaine) —
      remplacés par trois vrais projets, chacun lié à son dépôt public
      (22 décembre 2026) :
      [hotel-pricing-platform](https://github.com/3318black/hotel-pricing-platform)
      (présenté comme en cours, phase 1 sur 10, données synthétiques),
      [job-market-analyzer](https://github.com/3318black/job-market-analyzer)
      (données de démonstration signalées) et
      [gestion-hospitaliere](https://github.com/3318black/gestion-hospitaliere).
      Le site compte donc cinq projets ; l'intro de la section le dit.
- [x] ~~Les 2 articles de veille inventés~~ — section masquée
      (`sectionFlags.showArticles = false`, 22 décembre 2026) ; le lien
      « veille » de la navigation disparaît avec elle. La réactiver avec de
      vrais articles.
- [x] ~~Statistiques 12 / 24 / 4 non vérifiées~~ — confirmées par Yann le
      22 décembre 2026 : 5 projets (ceux du site, au lieu de 12), 24 mois de
      formation, 4 certifications.
- [x] ~~Tableau, Excel, R non confirmés~~ — confirmés par Yann le
      22 décembre 2026 ; ils restent dans la stack.
- [x] ~~« Île-de-France » non confirmé~~ — confirmé par Yann le
      22 décembre 2026.
- [ ] Numéro de téléphone, si tu souhaites en afficher un : renseigner
      `identity.phone`, le pied de page l'affichera automatiquement.
- [ ] Lien Kaggle, si tu as un profil : le réinsérer dans `socials`.

### Configurer Resend en production

- [x] Compte et clé API créés le 23 décembre 2026. Pas de domaine vérifié :
      l'expéditeur de test `onboarding@resend.dev` suffit, car il livre à
      l'adresse du compte et le formulaire n'écrit qu'à Yann
- [x] `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` renseignées
      sur Vercel (Production et Preview, type Secret). `NEXT_PUBLIC_SITE_URL`
      est inutile : l'adresse vient de `VERCEL_PROJECT_PRODUCTION_URL`
- [x] `@react-email/render` ajouté (PR #13) : sans lui, chaque envoi échouait
- [x] Message envoyé depuis le site en ligne : reçu, et « Répondre » vise bien
      l'expéditeur

> Si `CONTACT_TO_EMAIL` change pour une adresse autre que celle du compte
> Resend, il faudra vérifier un domaine d'envoi et changer `CONTACT_FROM_EMAIL`.

### Vérifier dans un vrai navigateur

**Observé le 23 décembre 2026** dans un navigateur, sur le site en ligne.

- [x] Révélations au défilement : les 48 blocs animés apparaissent, à toutes les largeurs
- [x] Navbar détachée : se détache et revient. Le lien actif restait allumé
      hors des sections du menu, corrigé (PR #15)
- [x] Rendu à 360 / 768 / 1024 / 1440 px : aucun débordement horizontal
- [x] `prefers-reduced-motion` activé → contenu visible d'emblée, aucun mouvement
- [x] FAQ : les six questions s'ouvrent ; aucun lien ni ancre cassé
- [x] Fluidité du scroll Lenis et parallaxe, mesurées image par image à la
      molette : 60 images/s sans saccade. La parallaxe avait une image de retard
      (abonnement Lenis → ScrollTrigger jamais posé), corrigé (PR #20)
- [ ] Comparaison côte à côte avec la maquette source

---

## 🟠 À faire — recommandé

- [x] ~~Photo de profil~~ — `public/yann-niangara.jpg`, recadrée en carré et
      centrée sur le visage. Affichée dans l'en-tête et le bandeau du hero.
- [x] ~~Portrait de la section contact~~ — photo de la remise du master,
      `public/yann-niangara-diplome.jpg`, recadrée pour centrer les deux
      personnes et légèrement accentuée. Servie en qualité 90
      (`images.qualities` dans `next.config.ts`). Point focal `50% 25%`
      (`identity.portraitFocus`) : un rognage centré coupait les visages dans
      le cadre horizontal de la tablette. À confirmer à l'œil à 360, 768 et
      1440 px.
- [ ] **Autres images.** Déposer dans `public/`, puis renseigner le chemin dans
      le fichier de langue. `MediaPlaceholder` bascule seul sur `next/image`.
      Les cinq cartes projets sont illustrées (22 décembre 2026) : captures des
      applications lancées en local sur des données de démonstration, figure
      tracée depuis les résultats du moteur hôtelier, écran d'accueil de
      l'application nsy-churn en ligne. Restent : 2 illustrations d'articles.
      Une carte projet illustrée reçoit automatiquement un voile sombre.
- [x] ~~Carte de partage Open Graph~~ — `app/[lang]/opengraph-image.tsx`,
      une image 1200 × 630 par langue générée au build (photo, nom, rôle,
      outils, adresse du site), polices du site lues dans `assets/fonts`.
- [x] ~~Adresse canonique fausse en production~~ — `og:url` et le lien
      canonique valaient `http://localhost:3000` faute de
      `NEXT_PUBLIC_SITE_URL`. `lib/site-url.ts` se rabat désormais sur
      `VERCEL_PROJECT_PRODUCTION_URL`, fournie par Vercel.
- [x] ~~`favicon.ico` absent~~ — `app/favicon.ico` (16, 32, 48 px),
      `app/icon.svg` et `app/apple-icon.png` : un « Y » néon sur fond encre.
- [x] **`sitemap.ts` et `robots.ts`** — les trois langues avec leurs variantes `hreflang` ; `/api/` exclu
- [ ] `NEXT_PUBLIC_SITE_URL` : inutile tant que le site reste sur son domaine
      Vercel ; à renseigner seulement pour un domaine personnalisé.

---

## 🟡 Dette technique connue

- [ ] **La page 404 n'est pas stylée pour les adresses inconnues.** La mise en
      page racine vit sous `app/[lang]/`, donc une adresse ne correspondant à
      aucune route retombe sur le document d'erreur global de Next, sans mise
      en page ni feuille de style. La corriger imposerait une mise en page
      racine lisant la langue dans les en-têtes, donc rendue dynamiquement —
      et ferait perdre la génération statique de `/fr`, `/en` et `/es`.
      Arbitrage volontaire, détaillé dans `app/[lang]/not-found.tsx`.
- [ ] **`lib/lenis.ts` n'existe pas.** Les options Lenis sont posées
      directement dans `smooth-scroll-provider.tsx`. Acceptable tant qu'il n'y
      a qu'un seul point d'usage ; à extraire si un second apparaît.
- [ ] **Limitation de débit en mémoire.** Suffisante sur une instance unique.
      Vercel pouvant démarrer plusieurs instances, la protection s'affaiblit
      d'autant. Basculer sur `@upstash/ratelimit` si le formulaire est spammé.
      Voir le commentaire dans [lib/rate-limit.ts](lib/rate-limit.ts).
- [ ] **Aucun test automatisé.** Les vérifications ont été manuelles. Un test
      de la route `/api/contact` et un rendu des sections seraient le premier
      filet utile.
- [ ] **`gh` n'est pas installé** sur la machine : les pull requests doivent
      être ouvertes à la main depuis l'URL renvoyée par `git push`.
      `winget install GitHub.cli` puis `gh auth login` lèverait la contrainte.

---

## 💡 Pistes, non engagées

- [ ] Pages de détail `/projets/[slug]` — écartées au plan pour rester fidèle à
      la maquette, qui est une page unique. Demanderait de créer un style non
      fourni par le design.
- [x] ~~Version anglaise du site~~ — faite, avec l'espagnol (`content/en.ts`, `es.ts`)
- [ ] Mode clair — hors périmètre : le design est exclusivement sombre
