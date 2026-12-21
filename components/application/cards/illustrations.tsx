"use client";

import { cx } from "@/utils/cx";

/**
 * Hand-drawn line-art scenes in the article's illustration style: heavy 2px
 * strokes, one flat tint per scene, no gradients, no photos.
 *
 * Written as components rather than copied assets for two reasons: the repo
 * stays licence-clean, and each scene takes its tint from a semantic token so
 * the whole set flips with dark mode.
 */

type Scene = "chair-violet" | "chair-pink" | "chair-blue" | "desk" | "handbook" | "chart";

const TINTS: Record<Scene, string> = {
  "chair-violet": "var(--color-accent-100)",
  "chair-pink": "var(--color-status-rose-background)",
  "chair-blue": "var(--color-status-blue-background)",
  desk: "var(--color-status-lime-background)",
  handbook: "var(--color-status-yellow-background)",
  chart: "var(--color-status-cyan-background)",
};

const STROKE = "var(--color-text-primary)";

function Chair({ tintId, tint }: { tintId: string; tint: string }) {
  return (
    <>
      <defs>
        <linearGradient id={tintId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tint} />
          <stop offset="100%" stopColor={tint} stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#${tintId})`} />
      {/* backrest */}
      <path
        d="M74 58c0-9 5-14 14-14h24c9 0 14 5 14 14v34c0 8-5 12-13 12H87c-8 0-13-4-13-12z"
        fill="var(--color-background-primary-default)"
        stroke={STROKE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M88 62h24" stroke={STROKE} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
      {/* seat */}
      <path
        d="M72 96h56c5 0 8 3 8 8v8c0 5-3 8-8 8H72c-5 0-8-3-8-8v-8c0-5 3-8 8-8z"
        fill="var(--color-background-primary-default)"
        stroke={STROKE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* arms */}
      <path d="M64 92v-8c0-3 2-5 5-5h8" stroke={STROKE} strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M136 92v-8c0-3-2-5-5-5h-8" stroke={STROKE} strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* column */}
      <path d="M100 120v18" stroke={STROKE} strokeWidth="4" strokeLinecap="round" />
      {/* star base */}
      <path
        d="M100 140l-22 14M100 140l22 14M100 140l-8 18M100 140l8 18"
        stroke={STROKE}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="78" cy="156" r="4" fill={STROKE} />
      <circle cx="122" cy="156" r="4" fill={STROKE} />
      <circle cx="92" cy="160" r="4" fill={STROKE} />
      <circle cx="108" cy="160" r="4" fill={STROKE} />
    </>
  );
}

function Desk({ tint }: { tint: string }) {
  return (
    <>
      <rect width="200" height="200" fill={tint} />
      {/* laptop */}
      <path
        d="M62 60h72v56H62z"
        fill="var(--color-background-primary-default)"
        stroke={STROKE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M54 116h88l8 16H46z"
        fill="var(--color-background-secondary-default)"
        stroke={STROKE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M92 124h16" stroke={STROKE} strokeWidth="2" strokeLinecap="round" opacity="0.4" />
      {/* mug */}
      <path
        d="M40 128h20v22H40z"
        fill="var(--color-background-primary-default)"
        stroke={STROKE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M60 134h6v10h-6" stroke={STROKE} strokeWidth="3" fill="none" strokeLinejoin="round" />
      {/* notebook */}
      <path
        d="M136 132l22-6v24l-22 6z"
        fill="var(--color-background-primary-default)"
        stroke={STROKE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* desk line */}
      <path d="M20 158h160" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
    </>
  );
}

function Handbook({ tint }: { tint: string }) {
  return (
    <>
      <rect width="200" height="200" fill={tint} />
      <path
        d="M52 52h82c6 0 10 4 10 10v84c0 6-4 10-10 10H52z"
        fill="var(--color-background-primary-default)"
        stroke={STROKE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M52 52v104" stroke={STROKE} strokeWidth="3" />
      <path d="M70 76h56M70 92h56M70 108h38" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
      <path
        d="M144 96l22-14v42l-22 14z"
        fill="var(--color-accent-200)"
        stroke={STROKE}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </>
  );
}

function Chart({ tint }: { tint: string }) {
  return (
    <>
      <rect width="200" height="200" fill={tint} />
      <path d="M40 152h124M40 152V48" stroke={STROKE} strokeWidth="3" strokeLinecap="round" />
      <path
        d="M56 132l26-22 26 8 30-44"
        stroke={STROKE}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="56" cy="132" r="5" fill={STROKE} />
      <circle cx="82" cy="110" r="5" fill={STROKE} />
      <circle cx="108" cy="118" r="5" fill={STROKE} />
      <circle cx="138" cy="74" r="5" fill={STROKE} />
    </>
  );
}

export function CardScene({
  scene,
  className,
}: {
  scene: Scene;
  className?: string;
}) {
  const tint = TINTS[scene];
  const tintId = `tint-${scene}`;

  return (
    <svg
      viewBox="0 0 200 200"
      /* The media well is 4:3, the scene is square. Without `slice` the square
       * is centred and the well's own surface shows as two grey bars on either
       * side — the tint must be the thing that reaches the edge. */
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
      className={cx("block size-full", className)}
      aria-hidden="true"
    >
      {scene === "desk" ? <Desk tint={tint} /> : null}
      {scene === "handbook" ? <Handbook tint={tint} /> : null}
      {scene === "chart" ? <Chart tint={tint} /> : null}
      {scene.startsWith("chair") ? <Chair tintId={tintId} tint={tint} /> : null}
    </svg>
  );
}

/** Media wrapper that fills the card's media box with a scene and clips the corners. */
export function SceneMedia({
  scene,
  variant = "cover",
  className,
}: {
  scene: Scene;
  variant?: "cover" | "product";
  className?: string;
}) {
  return (
    <div
      className={cx(
        "card__media overflow-hidden",
        variant === "product" && "card__media--product !p-0",
        "!bg-background-secondary-default",
        className,
      )}
    >
      <CardScene scene={scene} className="size-full" />
    </div>
  );
}
