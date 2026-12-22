import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { LOCALES, getContent, isLocale } from "@/content/index";
import { identityShared, stackItems } from "@/content/shared";
import { siteUrl } from "@/lib/site-url";

/**
 * Image de partage (LinkedIn, messageries, réseaux sociaux), une par langue.
 *
 * Générée au build, comme les pages : aucun coût à l'exécution. Les polices
 * sont celles du site, lues depuis `assets/fonts` — `next/font` ne les expose
 * pas sous forme de fichiers. Tout le texte vient de `content/`.
 */
/** Le nom ne se traduit pas : un seul texte alternatif pour les trois langues. */
export const alt = identityShared.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0d0d0d";
const NEON = "#c8f542";
const FG = "#f4f4f2";
const MUTED = "#a5a5a0";
const LINE = "#2e2e2e";

/** Les trois langues sont générées au build, comme les pages. */
export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

// Chemins littéraux : un chemin calculé obligerait le build à embarquer tout
// le projet dans la fonction, faute de savoir quels fichiers seront lus.
const fonts = Promise.all([
  readFile(join(process.cwd(), "assets/fonts/SpaceGrotesk-Bold.woff")),
  readFile(join(process.cwd(), "assets/fonts/Manrope-Medium.woff")),
  readFile(join(process.cwd(), "assets/fonts/IBMPlexMono-Medium.woff")),
]);
// Même photo que `identityShared.avatar` : à changer ensemble.
const photo = readFile(join(process.cwd(), "public/yann-niangara.jpg"));

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const { identity } = getContent(isLocale(lang) ? lang : "fr");

  const [[display, body, mono], picture] = await Promise.all([fonts, photo]);
  // ImageResponse ne lit pas le disque : la photo passe en data URI.
  const photoSrc = identity.avatar
    ? `data:image/jpeg;base64,${picture.toString("base64")}`
    : null;
  const host = new URL(siteUrl).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 88px",
          background: INK,
          backgroundImage: `radial-gradient(circle at 18% 50%, rgba(200,245,66,0.16), transparent 42%)`,
          color: FG,
          fontFamily: "Manrope",
        }}
      >
        {photoSrc ? (
          // eslint-disable-next-line @next/next/no-img-element -- ImageResponse n'accepte que <img>
          <img
            src={photoSrc}
            width={300}
            height={300}
            alt=""
            style={{
              borderRadius: 9999,
              border: `6px solid ${NEON}`,
              objectFit: "cover",
            }}
          />
        ) : null}

        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              alignSelf: "flex-start",
              padding: "10px 22px",
              border: `2px solid ${NEON}`,
              borderRadius: 9999,
              color: NEON,
              fontSize: 26,
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 9999,
                border: `3px solid ${NEON}`,
              }}
            />
            {identity.availability}
          </div>

          <div
            style={{
              marginTop: 28,
              fontFamily: "Space Grotesk",
              fontSize: 84,
              lineHeight: 1,
              letterSpacing: "-0.02em",
            }}
          >
            {identity.name}
          </div>

          <div style={{ marginTop: 18, fontSize: 30, color: MUTED, lineHeight: 1.3 }}>
            {identity.role}
          </div>

          <div
            style={{
              marginTop: 40,
              paddingTop: 26,
              borderTop: `2px solid ${LINE}`,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              fontFamily: "IBM Plex Mono",
              fontSize: 22,
              color: MUTED,
            }}
          >
            <span>{stackItems.slice(0, 5).join(" · ")}</span>
            <span style={{ color: NEON }}>{host}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: display, weight: 700, style: "normal" },
        { name: "Manrope", data: body, weight: 500, style: "normal" },
        { name: "IBM Plex Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
