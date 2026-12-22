import type { CSSProperties, ReactNode } from "react";

/**
 * The home hero's isometric card, separating into its eight zones.
 *
 * Plain SVG and CSS keyframes (styles/hero-scene.css): it stays a server
 * component, and every fill is a semantic token, so dark mode is automatic.
 * Zone names and numbers follow the "Card anatomy in eight zones" chapter.
 */
type Zone = "media" | "meta" | "title" | "body" | "status" | "value" | "actions" | "footer";
type Box = readonly [x: number, y: number, w: number, h: number];

const CARD_W = 200;
const CARD_H = 304;
const C30 = 0.866;

/** Isometric floor plane: the card lies flat and its thickness runs straight down. */
const iso = (y = 0) => `matrix(${C30} 0.5 ${-C30} 0.5 0 ${y})`;

const BOXES: Record<Zone, Box> = {
  media: [14, 14, 172, 94],
  meta: [14, 116, 172, 16],
  title: [14, 138, 172, 24],
  body: [14, 168, 172, 28],
  status: [24, 24, 62, 20],
  value: [14, 202, 172, 26],
  actions: [14, 234, 172, 30],
  footer: [14, 270, 172, 20],
};

const ZONES: { id: Zone; name: string }[] = [
  { id: "media", name: "Media" },
  { id: "meta", name: "Meta" },
  { id: "title", name: "Title" },
  { id: "body", name: "Body" },
  { id: "status", name: "Status" },
  { id: "value", name: "Key value" },
  { id: "actions", name: "Actions" },
  { id: "footer", name: "Footer" },
];

const vars = (values: Record<`--${string}`, string | number>) => values as CSSProperties;

/** A rounded plate with thickness: stacked copies make the side, one face tops it. */
function Slab({
  box: [x, y, w, h],
  radius,
  thickness,
  className = "hs-face",
  children,
}: {
  box: Box;
  radius: number;
  thickness: number;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <>
      {Array.from({ length: thickness }, (_, index) => {
        const k = thickness - index;
        return (
          <rect
            key={k}
            className="hs-side"
            transform={iso(k)}
            x={x}
            y={y}
            width={w}
            height={h}
            rx={radius}
          />
        );
      })}
      <g transform={iso()}>
        <rect className={className} x={x} y={y} width={w} height={h} rx={radius} />
        <g transform={`translate(${x} ${y})`}>{children}</g>
      </g>
    </>
  );
}

/** What is printed on each zone, in the zone's own coordinates. */
function ZoneArt({ zone }: { zone: Zone }) {
  switch (zone) {
    case "media":
      return (
        <>
          <circle className="hs-sun" cx="132" cy="30" r="12" />
          <path className="hs-hill-back" d="M1 78 46 40a8 8 0 0 1 10 0l54 53H9a8 8 0 0 1-8-8Z" />
          <path className="hs-hill" d="m62 93 48-41a8 8 0 0 1 10 0l51 38a8 8 0 0 1-8 3Z" />
        </>
      );
    case "meta":
      return (
        <>
          <rect className="hs-ink-3" x="8" y="6" width="38" height="4" rx="2" />
          <rect className="hs-ink-4" x="52" y="6" width="54" height="4" rx="2" />
        </>
      );
    case "title":
      return (
        <text className="hs-print hs-print--title" x="8" y="17">
          Atlas redesign
        </text>
      );
    case "body":
      return (
        <>
          <rect className="hs-ink-4" x="8" y="7" width="148" height="4" rx="2" />
          <rect className="hs-ink-4" x="8" y="17" width="96" height="4" rx="2" />
        </>
      );
    case "status":
      return (
        <text className="hs-print hs-print--status" x="31" y="14" textAnchor="middle">
          In review
        </text>
      );
    case "value":
      return (
        <text className="hs-print hs-print--value" x="8" y="19">
          $4,200
        </text>
      );
    case "actions":
      return (
        <>
          <rect className="hs-primary" x="5" y="5" width="78" height="20" rx="6" />
          <text className="hs-print hs-print--on-accent" x="44" y="18.5" textAnchor="middle">
            Open file
          </text>
          <rect className="hs-secondary" x="89" y="5" width="78" height="20" rx="6" />
          <text className="hs-print hs-print--action" x="128" y="18.5" textAnchor="middle">
            Share
          </text>
        </>
      );
    case "footer":
      return (
        <>
          <circle className="hs-hill" cx="15" cy="10" r="5.5" />
          <circle className="hs-hill-back" cx="23" cy="10" r="5.5" />
          <rect className="hs-ink-4" x="124" y="8" width="40" height="4" rx="2" />
        </>
      );
  }
}

const faceOf = (zone: Zone) =>
  zone === "media" ? "hs-face hs-face--media" : zone === "status" ? "hs-face hs-face--status" : "hs-face";

function ZoneSlab({ zone }: { zone: Zone }) {
  return (
    <Slab box={BOXES[zone]} radius={zone === "media" ? 10 : 6} thickness={4} className={faceOf(zone)}>
      <ZoneArt zone={zone} />
    </Slab>
  );
}

const LABEL_X = 178;
/** Screen height of each label once the card is open: one even column. */
const LABEL_Y: Record<Zone, number> = {
  status: -118,
  media: 14,
  meta: 46,
  title: 74,
  body: 102,
  value: 130,
  actions: 158,
  footer: 186,
};
const STACK: Zone[] = ["media", "meta", "title", "body", "value", "actions", "footer", "status"];

export function HeroScene() {
  return (
    <svg className="hs" viewBox="-272 -145 552 420" role="img" aria-label="A card separating into its eight zones">
      <g transform={iso(24)}>
        <rect className="hs-shadow" x="4" y="4" width={CARD_W} height={CARD_H} rx="24" />
      </g>
      <Slab box={[0, 0, CARD_W, CARD_H]} radius={20} thickness={8} />
      <g transform={iso()}>
        {STACK.filter((zone) => zone !== "status").map((zone) => {
          const [x, y, w, h] = BOXES[zone];
          return <rect key={zone} className="hs-slot" x={x} y={y} width={w} height={h} rx={zone === "media" ? 10 : 6} />;
        })}
      </g>
      {STACK.map((zone, index) => {
        const [x, y, w, h] = BOXES[zone];
        const left = zone === "status";
        const edgeX = left ? x : x + w;
        const px = C30 * (edgeX - (y + h / 2));
        const py = 0.5 * (edgeX + y + h / 2);
        const number = ZONES.findIndex((item) => item.id === zone) + 1;
        const end = left ? px - 40 : LABEL_X;
        return (
          <g key={zone} className="hs-zone" style={vars({ "--lift": py - LABEL_Y[zone], "--i": index })}>
            <g transform={`translate(0 ${left ? -8 : -4})`}>
              <ZoneSlab zone={zone} />
            </g>
            <g className="hs-callout">
              <line className="hs-leader" x1={left ? px - 4 : px + 4} x2={end} y1={py - 4} y2={py - 4} />
              <text className="hs-label" x={left ? end - 6 : end + 6} y={py} textAnchor={left ? "end" : "start"}>
                <tspan className="hs-label__n">{number}</tspan>
                <tspan dx="6">{ZONES[number - 1].name}</tspan>
              </text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
