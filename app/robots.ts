import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

/**
 * Tout le site est public, sauf la route du formulaire de contact : elle
 * n'accepte que des POST, un robot n'y trouverait qu'une erreur 405.
 *
 * Les déploiements de prévisualisation n'ont pas besoin d'être exclus ici :
 * Vercel leur ajoute lui-même un en-tête `X-Robots-Tag: noindex`.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
