/**
 * Adresse publique du site, base de toutes les URL absolues (canonique,
 * Open Graph, image de partage).
 *
 * Ordre de priorité :
 * 1. `NEXT_PUBLIC_SITE_URL`, si elle est renseignée (domaine personnalisé) ;
 * 2. `VERCEL_PROJECT_PRODUCTION_URL`, fournie par Vercel au build et à
 *    l'exécution, y compris en prévisualisation, sans le préfixe `https://` ;
 * 3. `localhost`, en développement.
 *
 * Sans le point 2, la production publiait `http://localhost:3000` comme
 * adresse canonique et comme `og:url` : Google recevait une canonique fausse
 * et les liens partagés pointaient vers la machine du visiteur.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
