import type { MetadataRoute } from "next";
import { LOCALES } from "@/content/index";
import { siteUrl } from "@/lib/site-url";

/**
 * Plan du site : une entrée par langue, chacune déclarant ses deux variantes.
 *
 * Les variantes reprennent celles des balises `hreflang` posées par
 * `app/[lang]/layout.tsx` : un moteur qui trouve des informations
 * contradictoires entre la page et le plan du site ignore les deux.
 *
 * Pas de `lastModified` : la seule date disponible serait celle du build, qui
 * change à chaque déploiement même quand le contenu ne bouge pas. Une date
 * fausse fait plus de tort qu'une date absente.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LOCALES.map((locale) => [locale, `${siteUrl}/${locale}`]),
  );

  return LOCALES.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    alternates: { languages },
  }));
}
