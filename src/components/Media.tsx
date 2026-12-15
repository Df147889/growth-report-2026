"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { getMedia } from "@/content/media";
import { IconImage, IconPlay } from "./Icons";

/**
 * إطار وسائط موحّد: يقرأ المسار والنص البديل ونقطة التركيز وطريقة الملء من سجل الوسائط.
 * - src فارغ => عنصر نائب بهوية المركز (صورة أو فيديو).
 * - kind: "video" => فيديو صامت متكرر، ويتوقف إلى صورة ثابتة عند تفضيل تقليل الحركة.
 * - temporary => شارة «صورة مؤقتة» حتى لا تُفهم الصورة على أنها توثيق للمنجز.
 */
export function Media({
  id,
  priority = false,
  sizes = "100vw",
  className,
  style,
  showTempBadge = true,
  tone = "light",
}: {
  id: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  style?: React.CSSProperties;
  showTempBadge?: boolean;
  tone?: "light" | "dark";
}) {
  const m = getMedia(id);
  const reduce = useReducedMotion();
  const cls = `media ${m.fit === "contain" ? "media--contain" : ""} ${className ?? ""}`;
  const pos = { objectFit: m.fit, objectPosition: m.focus ?? "50% 50%" } as const;
  const isVideo = m.kind === "video";
  const fallback = isVideo && !m.src ? m.poster : null;

  let body: React.ReactNode;
  if (isVideo && m.src && !reduce) {
    body = (
      <video
        className="media__video"
        src={m.src}
        poster={m.poster ?? undefined}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={m.alt}
        style={pos}
      />
    );
  } else if ((!isVideo && m.src) || (isVideo && (m.poster || fallback))) {
    const src = (isVideo ? m.poster : m.src) as string;
    body =
      m.fit === "contain" && !isVideo ? (
        // صورة وثيقة/شهادة: خلفية مضبّبة من الصورة نفسها تملأ الإطار، والوثيقة كاملة فوقها بظل
        <>
          <Image src={src} alt="" aria-hidden fill sizes="200px" className="media__backdrop" style={{ objectFit: "cover" }} />
          <div className="media__doc">
            <Image src={src} alt={m.alt} fill priority={priority} sizes={sizes} style={pos} />
          </div>
        </>
      ) : (
        <Image src={src} alt={m.alt} fill priority={priority} sizes={sizes} style={pos} />
      );
  } else {
    body = (
      <div className={`placeholder placeholder--${tone}`} role="img" aria-label={m.alt}>
        <span className="placeholder__label" aria-hidden="true">
          {isVideo ? <IconPlay /> : <IconImage />}
        </span>
      </div>
    );
  }

  return (
    <div className={cls} style={style} data-media-id={m.id}>
      {body}
    </div>
  );
}
