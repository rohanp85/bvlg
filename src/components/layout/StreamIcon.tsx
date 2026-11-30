import type { CSSProperties } from "react";
import type { Stream, StreamSlug } from "@/content/streams";
import styles from "./StreamIcon.module.css";

/**
 * Round stream icon (Figma component "Stream Icon / …"). Artwork offsets are copied from the
 * component instances so the crop matches the design at any size (they are percentages).
 */
const ART: Record<
  StreamSlug,
  { src: string; inset: string; bg?: string; imgStyle?: CSSProperties }
> = {
  // Pixel offsets in this inset are authored at 120px and scaled by size in StreamIcon below.
  "scriptures-texts": { src: "/figma/stream-art-shastra.png", inset: "calc(18.51% - {a}px) calc(10% - {b}px)" },
  "orbiting-bharat": {
    src: "/figma/stream-art-bharat.png",
    inset: "8% 6.7% 12% 6.7%",
    bg: "/figma/stream-bg-bharat.svg",
  },
  education: { src: "/figma/stream-art-shiksha.png", inset: "24% 7% 9.91% 7%" },
  "health-ayurveda": {
    src: "/figma/stream-art-swasthya.png",
    inset: "3.75% 8.55% -5.75% 8.55%",
    imgStyle: { position: "absolute", height: "121.32%", width: "111.03%", left: "-11.03%", top: "-21.3%", maxWidth: "none" },
  },
  "virtue-civilisation": { src: "/figma/stream-art-dharma.png", inset: "6% 21.87% 4% 21.87%" },
  "skills-craft": {
    src: "/figma/stream-art-kala.png",
    inset: "-18.32% -47.2% -145.9% -39.1%",
    bg: "/figma/stream-bg-kala.svg",
  },
};

export function StreamIcon({ stream, size }: { stream: Stream; size: number }) {
  const art = ART[stream.slug];
  const k = size / 120;
  const inset = art.inset.replace("{a}", (0.94 * k).toFixed(2)).replace("{b}", (1.2 * k).toFixed(2));
  return (
    <span
      className={styles.icon}
      style={{
        width: size,
        height: size,
        background: stream.iconBg,
        border: stream.iconBorder ? `${(1.5 * k).toFixed(2)}px solid ${stream.iconBorder}` : undefined,
      }}
      aria-hidden="true"
    >
      {art.bg && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.bg} src={art.bg} alt="" width={size} height={size} />
      )}
      <span className={styles.art} style={{ inset }}>
        {art.imgStyle ? (
          <span className={styles.crop}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={art.src} alt="" style={art.imgStyle} />
          </span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className={styles.cover} src={art.src} alt="" />
        )}
      </span>
    </span>
  );
}
