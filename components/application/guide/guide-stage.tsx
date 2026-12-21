"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { RiArrowLeftSLine } from "@/components/foundations/icons/remix/RiArrowLeftSLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiInboxLine } from "@/components/foundations/icons/remix/RiInboxLine";
import { RiMoreFill } from "@/components/foundations/icons/remix/RiMoreFill";
import { RiPauseLine } from "@/components/foundations/icons/remix/RiPauseLine";
import { RiPlayLine } from "@/components/foundations/icons/remix/RiPlayLine";
import { IconButton } from "@/components/base/buttons/icon-button";
import { CardScene } from "@/components/application/cards/illustrations";
import type { StageScene } from "@/components/application/guide/guide-content";
import { useCycle, useReducedMotion } from "@/components/application/guide/guide-hooks";
import { cx } from "@/utils/cx";

/* ------------------------------------------------------------------------- */
/* Scene script: what the stage says while it plays.                          */
/* ------------------------------------------------------------------------- */

type Script = { title: string; captions: string[]; tags?: string[] };

const SCRIPT: Record<StageScene, Script> = {
  intro: {
    title: "A card at rest",
    captions: ["Rest: hairline border, faint shadow", "Hover: a 1px dip, then a 3px lift", "Press: scale to .97, feedback in 160ms"],
  },
  compare: {
    title: "One project, four containers",
    captions: ["Card: browse and pick one", "Table row: compare by values", "List item: scan and act fast", "Stat card: watch one number"],
  },
  anatomy: {
    title: "Eight zones, pose to pose",
    captions: [
      "❶ Media: top or left edge, height from a ratio",
      "❷ Meta: 12–14px, tertiary text",
      "❸ Title: the only required text",
      "❹ Body: the first zone to cut",
      "❺ Status: one badge per card",
      "❻ Key value: strongest after the title",
      "❼ Actions: one primary at most",
      "❽ Footer: pinned with margin-top: auto",
    ],
  },
  presets: {
    title: "Three presets, cut from eight zones",
    captions: ["Media card: media, title, action", "Content card: meta, title, body, footer", "Data card: title, key value, status"],
  },
  soup: {
    title: "Card soup, then the same data as a table",
    captions: ["12 cards, 3 numbers each: the eye searches", "Same data as a table: one glance down a column"],
  },
  breakpoints: {
    title: "One formula, four breakpoints",
    captions: ["390px phone → 1 × 358px", "768px → 2 × 340px", "1024px → 3 × 304px", "1440px → 4 × 282px"],
    tags: ["container 358", "container 704", "container 960", "container 1200"],
  },
  sizes: {
    title: "Compact, standard, feature",
    captions: ["Compact: 200–280px, 12px padding, 1:1", "Standard: 280–400px, 16px padding, 4:3", "Feature: spans 2 columns, 24px padding, 16:9"],
  },
  horizontal: {
    title: "The horizontal card in three places",
    captions: ["Main column: the text gets about 510px", "320px sidebar, media query only: about 70px of text", "Same sidebar, container query at 480px: stacks"],
  },
  shelf: {
    title: "A shelf that shows it scrolls",
    captions: ["82% wide: the next card peeks in", "Snap: each card stops at the edge", "4–12 secondary items, never the full catalog", "From 768px: the grid's 280px"],
  },
  types: {
    title: "The type decides which zone leads",
    captions: ["Stat: the number leads, the delta keeps its period", "Product: image, name, price, one action", "Task: fixed positions, tight padding, no media"],
  },
  examples: {
    title: "Name the leading zone in one word",
    captions: ["Airbnb → photo", "Stripe → number", "Linear → title", "GitHub Projects → view", "App Store → artwork", "Spotify → cover"],
  },
  actions: {
    title: "248px of room for buttons",
    captions: ["1 action: a full-width button", "2 actions: both fit in 248px", "3 actions: the third wraps, the row breaks", "5 actions: a toolbar with a picture", "1 visible, the rest behind “More”"],
  },
  link: {
    title: "The stretched link",
    captions: ["::after covers the card; the button sits above it", "Two tab stops: the title link, then the button", "Focus ring moves to the card via :has()"],
  },
  states: {
    title: "Eight states, none moves its neighbours",
    captions: ["Default", "Hover: −3px lift and a raised shadow", "Focus: 2px ring with offset", "Selected: border plus a check icon", "Dragging: tilt, shadow, an empty slot", "Loading: a skeleton in the same shape", "Error: say what failed", "Disabled: dim the actions, keep the reason readable"],
  },
  loading: {
    title: "Skeleton, data, empty, zero",
    captions: ["Skeleton: same zones, 1.5s shimmer", "Data arrives: nothing jumps", "Empty: icon, up to 60 characters, one button", "Zero is a value: show 0 and the period"],
  },
  titles: {
    title: "Two lines, always reserved",
    captions: ["Short title: two lines still reserved", "About 50 characters: fills two lines at 282px", "90 characters: clamped with an ellipsis"],
  },
  media: {
    title: "One ratio per grid",
    captions: ["1:1 for products and app icons", "4:3 for places and people", "16:9 for video and covers"],
  },
  a11y: {
    title: "Semantics and targets",
    captions: ["ul role=list → li → article → h3", "Targets: 24×24 minimum, 44×44 on touch"],
  },
  mobile: {
    title: "One column on a phone",
    captions: ["Tall cards: 10 × 360 = 3,600px of scrolling", "Horizontal rows: 88px thumbnails, about 112px each"],
  },
  density: {
    title: "Gap beats inner space",
    captions: ["Comfortable: 16px padding, 24px gap", "Compact: 12px padding, 16px gap", "Gap equal to padding: titles pair with the wrong card"],
  },
  tokens: {
    title: "Flip the card: the tokens behind it",
    captions: ["The card as people see it", "The four token groups it reads"],
  },
  figma: {
    title: "Boolean zones, no detaching",
    captions: ["All zones on", "Show media: off", "Show meta and footer: off", "State=Selected, same name as in code"],
  },
  surfaces: {
    title: "Same anatomy, four surfaces",
    captions: ["Flat: survives any content", "Glass: a local backing under the text", "Neumorphic: edge near 1.1:1", "Clay: 3–4 cards, not 40"],
  },
  snippet: {
    title: "Feature, selectable, disabled",
    captions: ["The snippet's grid, rendered"],
  },
  anti: {
    title: "The card gets sick, then heals",
    captions: [
      "❶ Five buttons on one card",
      "❷ A clipped title with no way out",
      "❸ Mixed image ratios",
      "❹ A card inside a card",
      "❺ Low-contrast text, about 2.2:1",
      "❻ A 16px target",
      "❼ No visible focus",
      "❽ Uneven heights, zigzag buttons",
      "Healed: all eight fixed",
    ],
  },
  ship: {
    title: "Six checks before it ships",
    captions: ["0 of 6", "Longest content", "Missing content", "Narrowest width", "Keyboard", "Screen reader", "States: ready to ship"],
  },
};

/* ------------------------------------------------------------------------- */
/* The actor: a mini card built from eight zones.                             */
/* ------------------------------------------------------------------------- */

type Zone = "media" | "meta" | "title" | "body" | "status" | "value" | "actions" | "footer";

const ALL: Zone[] = ["media", "meta", "title", "body", "status", "value", "actions", "footer"];
const ZONE_NUM: Record<Zone, string> = {
  media: "❶ media",
  meta: "❷ meta",
  title: "❸ title",
  body: "❹ body",
  status: "❺ status",
  value: "❻ value",
  actions: "❼ actions",
  footer: "❽ footer",
};

type MiniState = "default" | "hover" | "focus" | "selected" | "dragging" | "error" | "disabled";
type Actions = 0 | 1 | 2 | 3 | 5 | "menu";

type MiniProps = {
  show?: Zone[];
  gone?: Zone[];
  focus?: Zone;
  state?: MiniState;
  actions?: Actions;
  ratio?: string;
  title?: string;
  meta?: string;
  body?: string;
  value?: string;
  status?: string;
  footer?: ReactNode;
  scene?: "desk" | "chart" | "handbook" | "chair-violet";
  surface?: "glass" | "neumorphic" | "clay";
  sick?: number;
  layer?: boolean;
  tabs?: boolean;
  small?: boolean;
  style?: CSSProperties;
  className?: string;
};

function Mark() {
  return <span className="gm-mark" aria-hidden="true" />;
}

function ActionsRow({ actions, sick }: { actions: Actions; sick?: number }) {
  if (actions === 0) return null;
  const labels = ["Open file", "Share", "Download", "Rename", "Delete"];
  const n = actions === "menu" ? 1 : actions;
  return (
    <>
      {labels.slice(0, n).map((label, index) => (
        <span
          key={label}
          className={cx("gm__btn", index === 0 && "gm__btn--primary", n === 1 && actions !== "menu" && "flex-1")}
        >
          {label}
        </span>
      ))}
      {actions === "menu" ? (
        <span className="gm__btn gm__btn--icon" aria-label="More actions">
          <RiMoreFill className="size-3.5" aria-hidden="true" />
        </span>
      ) : null}
      {sick === 0 ? <Mark /> : null}
    </>
  );
}

export function MiniCard({
  show = ALL,
  gone = [],
  focus,
  state = "default",
  actions = 2,
  ratio,
  title = "Atlas redesign",
  meta = "Design · 2 days ago",
  body = "System migration, 42 screens.",
  value = "$4,200",
  status = "In review",
  footer,
  scene = "desk",
  surface,
  sick,
  layer,
  tabs,
  small,
  style,
  className,
}: MiniProps) {
  const zone = (name: Zone, content: ReactNode) => (
    <div
      className="gm-zone"
      data-zone={name}
      data-show={show.includes(name)}
      data-gone={gone.includes(name) || undefined}
      data-focus={focus === name || undefined}
    >
      {content}
      {focus === name ? <span className="gm-zone__label">{ZONE_NUM[name]}</span> : null}
    </div>
  );

  const lowContrast = sick === 4 ? { color: "color-mix(in oklab, var(--color-text-tertiary) 45%, var(--color-background-primary-default))" } : undefined;

  return (
    <div
      className={cx("gm", small && "gm--sm", className)}
      data-state={state}
      data-lift={state === "hover" || undefined}
      data-staging={focus ? "true" : undefined}
      data-surface={surface}
      data-sick={sick !== undefined && sick < 8 ? "true" : undefined}
      style={{ ...(ratio ? ({ "--gm-ratio": ratio } as CSSProperties) : null), ...style }}
    >
      {zone(
        "media",
        <div className="gm__media" style={sick === 2 ? ({ "--gm-ratio": "21 / 9" } as CSSProperties) : undefined}>
          <CardScene scene={scene} />
          {sick === 2 ? <Mark /> : null}
        </div>,
      )}
      {zone("meta", <p className="gm__meta m-0" style={lowContrast}>{meta}</p>)}
      {zone(
        "title",
        <p
          className="gm__title m-0"
          style={sick === 1 ? { display: "block", height: "1lh", minHeight: 0, whiteSpace: "nowrap", overflow: "hidden" } : undefined}
        >
          {tabs ? <TabBadge n={1} /> : null}
          {title}
          {sick === 1 ? <Mark /> : null}
          {sick === 6 ? <Mark /> : null}
        </p>,
      )}
      {zone(
        "body",
        <>
          <p className="gm__body m-0" style={lowContrast}>
            {body}
          </p>
          {sick === 3 ? (
            <div className="relative mt-2 rounded-xl border border-border-button-default p-2">
              <p className="gm__body m-0">Nested card, second border</p>
              <Mark />
            </div>
          ) : null}
          {sick === 4 ? <Mark /> : null}
        </>,
      )}
      {zone(
        "status",
        <div className="gm__status">
          <span className="gm__chip">{status}</span>
        </div>,
      )}
      {zone("value", <p className="gm__value m-0">{value}</p>)}
      {state === "error" ? <p className="gm__error m-0">Price didn&apos;t load · Retry</p> : null}
      {state === "disabled" ? <p className="gm__reason m-0">Archived by the owner. Restore it from settings.</p> : null}
      {zone(
        "actions",
        <div className="gm__actions relative" style={layer ? { zIndex: 6 } : undefined}>
          {tabs ? <TabBadge n={2} /> : null}
          <ActionsRow actions={sick === 0 ? 5 : actions} sick={sick} />
        </div>,
      )}
      {zone(
        "footer",
        <div className="gm__footer">
          {footer ?? (
            <>
              <span className="gm__avatars" aria-hidden="true">
                <span />
                <span />
              </span>
              <span className="relative inline-flex items-center gap-1">
                Updated today
                <span
                  className={cx("gm-heart", sick === 5 && "gm-heart--tiny")}
                  aria-hidden="true"
                >
                  <RiHeartLine className={sick === 5 ? "size-3" : "size-3.5"} />
                  {sick === 5 ? <Mark /> : null}
                </span>
              </span>
            </>
          )}
        </div>,
      )}
      {state === "selected" ? (
        <span className="gm__check" aria-hidden="true">
          <RiCheckLine className="size-3.5" />
        </span>
      ) : null}
      {layer ? <span className="gm-layer" aria-hidden="true" /> : null}
    </div>
  );
}

function TabBadge({ n }: { n: number }) {
  return (
    <span className="gm-tab" aria-hidden="true">
      {n}
    </span>
  );
}

function MiniSkeleton() {
  return (
    <div className="gm" aria-hidden="true">
      <div className="gm-skel" style={{ aspectRatio: "4 / 3" }} />
      <div className="gm-skel mt-3" style={{ height: "0.625rem", width: "45%" }} />
      <div className="gm-skel mt-2" style={{ height: "1.25rem", width: "80%" }} />
      <div className="gm-skel mt-2" style={{ height: "0.625rem", width: "100%" }} />
      <div className="gm-skel mt-3" style={{ height: "1.75rem", width: "5rem" }} />
    </div>
  );
}

function Tile({ ratio = "4 / 3", lines = 2, style, className, children }: { ratio?: string; lines?: number; style?: CSSProperties; className?: string; children?: ReactNode }) {
  return (
    <div className={cx("gs-tile", className)} style={style}>
      {ratio !== "none" ? <div className="gs-tile__media" style={{ aspectRatio: ratio }} /> : null}
      {Array.from({ length: lines }, (_, index) => (
        <div key={index} className="gs-tile__line" style={{ width: index === 0 ? "80%" : "50%" }} />
      ))}
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------------- */
/* Frames: stacked in one grid cell, cross-faded.                             */
/* ------------------------------------------------------------------------- */

function Frames({ index, children }: { index: number; children: ReactNode[] }) {
  return (
    <div className="gs-frames">
      {children.map((child, i) => (
        <div key={i} data-on={i === index} aria-hidden={i !== index || undefined} className="grid w-full place-items-center">
          {child}
        </div>
      ))}
    </div>
  );
}

const BREAKPOINTS = [
  { container: 358, columns: 1 },
  { container: 704, columns: 2 },
  { container: 960, columns: 3 },
  { container: 1200, columns: 4 },
];

const SOUP_ROWS = [
  ["Oslo lounge chair", "$420", "4.6", "12"],
  ["Bergen side chair", "$310", "4.4", "3"],
  ["Malmö stool", "$140", "4.8", "40"],
  ["Turku armchair", "$560", "4.1", "0"],
  ["Aarhus bench", "$280", "4.3", "8"],
  ["Lund rocker", "$390", "4.7", "5"],
];

const EXAMPLES: { zone: Zone; ratio?: string; show?: Zone[] }[] = [
  { zone: "media", ratio: "4 / 3", show: ["media", "title", "meta", "value"] },
  { zone: "value", show: ["meta", "title", "value", "status"] },
  { zone: "title", show: ["meta", "title", "status", "footer"] },
  { zone: "status", show: ["title", "status", "footer"] },
  { zone: "media", ratio: "16 / 9", show: ["media", "meta", "title"] },
  { zone: "media", ratio: "1 / 1", show: ["media", "title", "meta"] },
];

function HCard({ mode }: { mode: "wide" | "broken" | "stacked" }) {
  const width = mode === "wide" ? "100%" : "11rem";
  return (
    <div className="gm" style={{ width, padding: "0.625rem" }}>
      <div
        className="grid gap-2"
        style={{ gridTemplateColumns: mode === "stacked" ? "1fr" : mode === "wide" ? "40% 1fr" : "7rem 1fr" }}
      >
        <div className="gm__media" style={{ aspectRatio: mode === "stacked" ? "16 / 9" : "4 / 3" }}>
          <CardScene scene="handbook" />
        </div>
        <div className="relative min-w-0">
          <p className="gm__meta m-0 !mt-0">Guide · 8 min</p>
          <p className="gm__title m-0" style={{ minHeight: 0, WebkitLineClamp: mode === "broken" ? 6 : 2, wordBreak: "normal" }}>
            Ship checklist for cards
          </p>
          {mode === "broken" ? <Mark /> : null}
        </div>
      </div>
    </div>
  );
}

function Checklist({ done }: { done: number }) {
  const items = ["Longest content", "Missing content", "Narrowest width", "Keyboard", "Screen reader", "States"];
  return (
    <div className="gm" style={{ width: "15rem" }}>
      <p className="gm__meta m-0 !mt-0">Ship checklist · {done}/6</p>
      <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0">
        {items.map((item, index) => (
          <li key={item} className="flex items-center gap-2 gm__body !mt-0">
            <span className={cx("gm-box", index < done && "gm-box--on")} aria-hidden="true">
              {index < done ? <RiCheckLine className="size-3" /> : null}
            </span>
            {item}
          </li>
        ))}
      </ul>
      {done === 6 ? <p className="gm__chip mt-3 self-start">Ready to ship</p> : null}
    </div>
  );
}

function renderScene(scene: StageScene, i: number): ReactNode {
  switch (scene) {
    case "intro":
      return <MiniCard state={i === 1 ? "hover" : "default"} style={i === 2 ? { transform: "scale(0.97)" } : undefined} />;

    case "compare":
      return (
        <Frames index={i}>
          {[
            <MiniCard key="c" show={["media", "meta", "title", "actions"]} actions={1} />,
            <div key="t" className="gm w-full !p-0">
              <div className="gs-row !text-text-tertiary"><span>Project</span><span>Budget</span><span>Screens</span><span>Due</span></div>
              {[["Atlas", "$4.2k", "42", "Dec 8"], ["Orbit", "$9.8k", "12", "Jan 3"], ["Nova", "$1.1k", "6", "Dec 1"]].map((row) => (
                <div key={row[0]} className="gs-row">{row.map((cell) => <span key={cell}>{cell}</span>)}</div>
              ))}
            </div>,
            <div key="l" className="gm w-full gap-2">
              {["Atlas redesign", "Orbit onboarding", "Nova archive", "Pulse dashboard"].map((name) => (
                <div key={name} className="flex items-center gap-2">
                  <span className="gs-tile__media size-8 shrink-0 !aspect-square" />
                  <span className="gm__body !mt-0 flex-1 truncate !text-text-primary">{name}</span>
                  <span className="gm__meta !mt-0">2d</span>
                </div>
              ))}
            </div>,
            <MiniCard key="s" show={["title", "value", "status"]} title="Monthly revenue" value="$48.2k" status="+12% vs last month" />,
          ]}
        </Frames>
      );

    case "anatomy":
      return <MiniCard show={ALL.slice(0, i + 1)} focus={ALL[i]} />;

    case "presets":
      return (
        <Frames index={i}>
          {[
            <MiniCard key="m" gone={["meta", "body", "status", "value", "footer"]} actions={1} />,
            <MiniCard key="c" gone={["media", "status", "value", "actions"]} />,
            <MiniCard key="d" gone={["media", "meta", "body", "actions", "footer"]} title="Open invoices" value="$18,940" status="3 overdue" />,
          ]}
        </Frames>
      );

    case "soup":
      return (
        <Frames index={i}>
          {[
            <div key="g" className="gs-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
              {Array.from({ length: 12 }, (_, k) => (
                <Tile key={k} lines={3} />
              ))}
            </div>,
            <div key="t" className="gm w-full !p-0">
              <div className="gs-row !text-text-tertiary"><span>Name</span><span>Price ↑</span><span>Rating</span><span>Stock</span></div>
              {[...SOUP_ROWS].sort((a, b) => Number(a[1].slice(1)) - Number(b[1].slice(1))).map((row) => (
                <div key={row[0]} className="gs-row">{row.map((cell) => <span key={cell}>{cell}</span>)}</div>
              ))}
            </div>,
          ]}
        </Frames>
      );

    case "breakpoints":
      return (
        <Frames index={i}>
          {BREAKPOINTS.map((bp) => (
            <div key={bp.columns} className="flex w-full flex-col gap-3">
              <div className="gs-bar" style={{ "--w": bp.container / 1200 } as CSSProperties}>
                <span />
              </div>
              <div className="gs-grid" style={{ gridTemplateColumns: `repeat(${bp.columns}, 1fr)`, width: `${Math.max((bp.container / 1200) * 100, 40)}%` }}>
                {Array.from({ length: bp.columns * 2 }, (_, k) => (
                  <Tile key={k} />
                ))}
              </div>
            </div>
          ))}
        </Frames>
      );

    case "sizes":
      return (
        <Frames index={i}>
          {[
            <div key="c" className="gs-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
              {Array.from({ length: 6 }, (_, k) => <Tile key={k} ratio="1 / 1" style={{ padding: "0.25rem" }} />)}
            </div>,
            <div key="s" className="gs-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              {Array.from({ length: 4 }, (_, k) => <Tile key={k} />)}
            </div>,
            <div key="f" className="gs-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
              <Tile ratio="16 / 9" style={{ gridColumn: "span 2", padding: "0.625rem" }} />
              <Tile />
              <Tile />
            </div>,
          ]}
        </Frames>
      );

    case "horizontal":
      return (
        <Frames index={i}>
          {[<HCard key="w" mode="wide" />, <HCard key="b" mode="broken" />, <HCard key="s" mode="stacked" />]}
        </Frames>
      );

    case "shelf":
      return (
        <div className="gs-shelf">
          <div className="gs-shelf__rail" style={{ transform: `translateX(calc(${-Math.min(i, 2)} * (78% + 0.75rem)))` }}>
            {Array.from({ length: 6 }, (_, k) => (
              <Tile key={k} ratio="1 / 1" lines={2} style={i === 3 ? { opacity: 0.9 } : undefined} />
            ))}
          </div>
        </div>
      );

    case "types":
      return (
        <Frames index={i}>
          {[
            <MiniCard key="s" show={["title", "value", "status"]} title="Monthly revenue" value="$48.2k" status="▲ +12% vs last month" />,
            <MiniCard key="p" show={["media", "title", "value", "actions"]} ratio="1 / 1" scene="chair-violet" title="Oslo lounge chair" value="$420" actions={1} />,
            <MiniCard
              key="t"
              small
              style={{ width: "15rem" }}
              show={["meta", "title", "footer"]}
              meta="CAR-104"
              title="Container query for the feature card"
              footer={<><span className="gm__chip">Blocked</span><span>Dec 8</span><span className="gm__avatars"><span /></span></>}
            />,
          ]}
        </Frames>
      );

    case "examples": {
      const example = EXAMPLES[i] ?? EXAMPLES[0];
      return <MiniCard key={i} show={example.show} gone={ALL.filter((z) => !example.show?.includes(z))} focus={example.zone} ratio={example.ratio} />;
    }

    case "actions":
      return <MiniCard show={["meta", "title", "body", "actions"]} gone={["media", "status", "value", "footer"]} actions={([1, 2, 3, 5, "menu"] as Actions[])[i]} />;

    case "link":
      return <MiniCard gone={["status", "value", "body"]} actions={1} layer={i === 0} tabs={i === 1} state={i === 2 ? "focus" : "default"} />;

    case "states": {
      const states: (MiniState | "loading")[] = ["default", "hover", "focus", "selected", "dragging", "loading", "error", "disabled"];
      const s = states[i];
      if (s === "loading") return <MiniSkeleton />;
      if (s === "dragging")
        return (
          <div className="relative">
            <div className="gm-slot absolute inset-0" aria-hidden="true" />
            <MiniCard state="dragging" gone={["status", "value"]} />
          </div>
        );
      return <MiniCard state={s} gone={["status", "value"]} />;
    }

    case "loading":
      return (
        <Frames index={i}>
          {[
            <MiniSkeleton key="k" />,
            <MiniCard key="d" gone={["status", "value", "footer"]} actions={1} />,
            <div key="e" className="gm items-center text-center" style={{ minHeight: "14rem", justifyContent: "center" }}>
              <RiInboxLine className="size-6 text-foreground-icon-tertiary" aria-hidden="true" />
              <p className="gm__title m-0 !min-h-0">No tasks yet</p>
              <p className="gm__body m-0">Tasks you add to Atlas appear here.</p>
              <span className="gm__btn gm__btn--primary mt-3">Add a task</span>
            </div>,
            <MiniCard key="z" show={["title", "value", "status"]} gone={["media", "meta", "body", "actions", "footer"]} title="Tasks closed" value="0" status="this week" />,
          ]}
        </Frames>
      );

    case "titles": {
      const titles = ["Atlas", "Atlas redesign: migrate 42 screens to the system", "Atlas redesign: migrate 42 screens, three products and the marketing site to the new system"];
      return <MiniCard className="guide-title-ruler" gone={["status", "value"]} title={titles[i]} />;
    }

    case "media":
      return <MiniCard gone={["status", "value", "body"]} ratio={["1 / 1", "4 / 3", "16 / 9"][i]} actions={1} />;

    case "a11y":
      return (
        <Frames index={i}>
          {[
            <div key="s" className="gs-tree">
              <span>ul role=&quot;list&quot; · 12 items</span>
              <div>
                <span>li</span>
                <div>
                  <span>article</span>
                  <div>
                    <span>h3 → a.card__link</span>
                  </div>
                </div>
              </div>
            </div>,
            <div key="t" className="flex items-end gap-6">
              {[{ size: "1.5rem", label: "24×24" }, { size: "2.75rem", label: "44×44" }].map((target) => (
                <div key={target.label} className="flex flex-col items-center gap-2">
                  <span className="gs-target" style={{ width: target.size, height: target.size }}>
                    <RiHeartLine className="size-4" aria-hidden="true" />
                  </span>
                  <span className="gm__meta !mt-0">{target.label}</span>
                </div>
              ))}
            </div>,
          ]}
        </Frames>
      );

    case "mobile":
      return (
        <div className="gs-phone">
          <Frames index={i}>
            {[
              <div key="v" className="gs-phone__screen w-full">
                {[0, 1].map((k) => <Tile key={k} lines={3} />)}
              </div>,
              <div key="h" className="gs-phone__screen w-full">
                {Array.from({ length: 6 }, (_, k) => (
                  <div key={k} className="gs-tile !flex-row items-center">
                    <div className="gs-tile__media size-8 shrink-0 !aspect-square" />
                    <div className="flex flex-1 flex-col gap-1">
                      <div className="gs-tile__line" style={{ width: "85%" }} />
                      <div className="gs-tile__line" style={{ width: "50%" }} />
                    </div>
                  </div>
                ))}
              </div>,
            ]}
          </Frames>
        </div>
      );

    case "density": {
      const sets = [
        { gap: "0.75rem", pad: "0.5rem" },
        { gap: "0.5rem", pad: "0.375rem" },
        { gap: "0.25rem", pad: "0.5rem" },
      ];
      return (
        <Frames index={i}>
          {sets.map((set, k) => (
            <div key={k} className="gs-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)", gap: set.gap }}>
              {Array.from({ length: 6 }, (_, n) => (
                <Tile key={n} style={{ padding: set.pad, ...(k === 2 ? { borderColor: "transparent" } : null) }} />
              ))}
            </div>
          ))}
        </Frames>
      );
    }

    case "tokens":
      return (
        <div className="gs-flip" data-flipped={i === 1}>
          <div className="gs-flip__inner">
            <div className="gs-flip__face gs-flip__face--front" aria-hidden={i === 1 || undefined}>
              <MiniCard gone={["status", "value"]} />
            </div>
            <div className="gs-flip__face gs-flip__face--back" aria-hidden={i === 0 || undefined}>
              <div className="gm h-full" style={{ justifyContent: "center" }}>
                <p className="gm__meta m-0 !mt-0">card-scope</p>
                {[
                  ["--card-radius", "24px"],
                  ["--card-pad", "16px"],
                  ["--card-gap", "24px"],
                  ["--card-border", "1px hairline"],
                  ["shadow · resting", "0 1px 1px"],
                  ["shadow · raised", "shadow-lg"],
                  ["media radius", "max(8, 24−16)"],
                ].map(([name, value]) => (
                  <div key={name} className="gs-token">
                    <span className="text-text-secondary">{name}</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "figma": {
      const gones: Zone[][] = [["status", "value"], ["status", "value", "media"], ["status", "value", "media", "meta", "footer"], ["status", "value"]];
      const props = [
        ["Show media", !gones[i].includes("media")],
        ["Show meta", !gones[i].includes("meta")],
        ["Show footer", !gones[i].includes("footer")],
      ] as const;
      return (
        <div className="flex flex-col items-center gap-3">
          <MiniCard gone={gones[i]} state={i === 3 ? "selected" : "default"} />
          <div className="gs-props">
            {props.map(([label, on]) => (
              <span key={label} data-on={on}>
                {label}
              </span>
            ))}
            <span data-on="true">State={i === 3 ? "Selected" : "Default"}</span>
          </div>
        </div>
      );
    }

    case "surfaces": {
      const surface = ([undefined, "glass", "neumorphic", "clay"] as const)[i];
      return (
        <div className={cx("rounded-3xl p-4", surface === "glass" ? "lab-glass-bg" : "")}>
          <MiniCard surface={surface} gone={["status", "value"]} />
        </div>
      );
    }

    case "snippet":
      return (
        <div className="gs-grid" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
          <Tile ratio="16 / 9" style={{ gridColumn: "span 2", padding: "0.625rem" }} />
          <Tile className="relative !border-accent-500">
            <span className="gm__check !top-2 !end-2 !size-4" aria-hidden="true">
              <RiCheckLine className="size-3" />
            </span>
          </Tile>
          <Tile style={{ opacity: 0.45 }} />
        </div>
      );

    case "anti": {
      if (i === 2 || i === 7)
        return (
          <div className="gs-grid items-start" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            {[0, 1, 2].map((k) => (
              <Tile
                key={k}
                ratio={i === 2 ? ["1 / 1", "16 / 9", "3 / 4"][k] : "4 / 3"}
                lines={i === 7 ? [1, 4, 2][k] : 2}
                className="relative"
              >
                {i === 7 ? <span className="gm__btn gm__btn--primary !h-5 !px-1.5 !text-[0.5625rem]">Open</span> : null}
                <Mark />
              </Tile>
            ))}
          </div>
        );
      return <MiniCard sick={i} gone={["status", "value"]} actions={1} state={i === 8 ? "focus" : "default"} />;
    }

    case "ship":
      return <Checklist done={i} />;
  }
}

/* ------------------------------------------------------------------------- */
/* The stage                                                                  */
/* ------------------------------------------------------------------------- */

export function GuideStage({
  scene,
  active = true,
  inline = false,
  slowmo = false,
}: {
  scene: StageScene;
  /** Plays only while its chapter owns the reading line. */
  active?: boolean;
  /** Phone layout: a fixed-height stage inside the chapter. */
  inline?: boolean;
  slowmo?: boolean;
}) {
  const script = SCRIPT[scene];
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const count = script.captions.length;
  const ms = (reduced ? 3600 : 2600) * (slowmo ? 2 : 1);
  const [index, jump] = useCycle(count, ms, active && !paused, scene);

  return (
    <figure className={cx("gs m-0", inline && "gs--inline")} aria-label={`Demo: ${script.title}`}>
      <div className="gs__canvas">
        {script.tags?.[index] ? <span className="gs__tag text-caption-1-medium">{script.tags[index]}</span> : null}
        <div key={scene} className="gs__scene">
          {renderScene(scene, index)}
        </div>
      </div>
      <figcaption className="gs__caption">
        <p className="gs__caption-text m-0 text-body-2-medium">
          <span className="text-text-primary">{script.title}.</span> {script.captions[index]}
        </p>
        {count > 1 ? (
          <div className="flex w-full items-center justify-between gap-2">
            <div className="flex items-center">
              <button type="button" className="gs__step" aria-label="Previous step" onClick={() => jump(index - 1)}>
                <RiArrowLeftSLine className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
              <div className="gs__dots">
                {script.captions.map((caption, n) => (
                  <button
                    key={caption}
                    type="button"
                    className="gs__dot"
                    aria-label={`Step ${n + 1} of ${count}: ${caption}`}
                    aria-current={n === index ? "step" : undefined}
                    onClick={() => jump(n)}
                  >
                    <span data-on={n === index} />
                  </button>
                ))}
              </div>
              <button type="button" className="gs__step" aria-label="Next step" onClick={() => jump(index + 1)}>
                <RiArrowRightSLine className="size-4 rtl:-scale-x-100" aria-hidden="true" />
              </button>
            </div>
            <IconButton
              size="small"
              icon={paused ? RiPlayLine : RiPauseLine}
              aria-label={paused ? "Play the demo" : "Pause the demo"}
              onClick={() => setPaused((value) => !value)}
            />
          </div>
        ) : null}
      </figcaption>
    </figure>
  );
}
