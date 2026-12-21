"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { RiCursorLine } from "@/components/foundations/icons/remix/RiCursorLine";
import { RiMoreFill } from "@/components/foundations/icons/remix/RiMoreFill";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { Card, CardSkeleton } from "@/components/application/cards/card";
import { HorizontalCard } from "@/components/application/cards/card-variants";
import { SceneMedia } from "@/components/application/cards/illustrations";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { Slider } from "@/components/base/slider/slider";
import { Switch } from "@/components/base/switch/switch";
import { SOUP_SIGNS, type Chapter } from "@/components/application/guide/guide-content";
import { cx } from "@/utils/cx";

/**
 * "Try it" blocks. Each one changes one variable of a real card from the lab,
 * so the reader sees the rule break and hold on the same component that ships.
 */

type Tone = "good" | "bad" | "warn";

function TryFrame({
  label,
  controls,
  children,
  readout,
}: {
  label: string;
  controls?: ReactNode;
  children: ReactNode;
  readout?: ReactNode;
}) {
  return (
    <div className="guide-try">
      <div className="guide-try__head">
        <p className="guide-try__label m-0 text-caption-1-semibold">
          <RiCursorLine className="size-4" aria-hidden="true" />
          Try it · {label}
        </p>
        {controls ? <div className="flex flex-wrap items-center gap-3">{controls}</div> : null}
      </div>
      {children}
      {readout ? <div className="guide-readout text-caption-1-regular">{readout}</div> : null}
    </div>
  );
}

function Verdict({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span className="guide-verdict text-caption-1-semibold" data-tone={tone} role="status">
      {children}
    </span>
  );
}

function Segments<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly { id: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <SegmentedControl
      aria-label={label}
      selectedKeys={new Set([value])}
      onSelectionChange={(keys) => {
        const next = [...keys][0];
        if (next !== undefined) onChange(String(next) as T);
      }}
    >
      {options.map((option) => (
        <SegmentedControlItem key={option.id} id={option.id}>
          {option.label}
        </SegmentedControlItem>
      ))}
    </SegmentedControl>
  );
}

/* --- Card soup ----------------------------------------------------------- */

function TrySoup() {
  const [signs, setSigns] = useState<number[]>([]);
  const count = signs.length;
  const tone: Tone = count >= 2 ? "bad" : count === 1 ? "warn" : "good";
  const text =
    count >= 2 ? "A table works better here. Ship both views." : count === 1 ? "Cards still fit. Watch this screen." : "Cards fit this screen.";

  return (
    <TryFrame label="Check your screen" readout={<Verdict tone={tone}>{count} of 4 · {text}</Verdict>}>
      <ul className="m-0 flex list-none flex-col gap-2.5 p-0" role="list">
        {SOUP_SIGNS.map((sign, index) => (
          <li key={sign}>
            <Checkbox
              isSelected={signs.includes(index)}
              onChange={(on) => setSigns((prev) => (on ? [...prev, index] : prev.filter((item) => item !== index)))}
            >
              <span className="text-body-2-regular text-text-secondary">{sign}</span>
            </Checkbox>
          </li>
        ))}
      </ul>
    </TryFrame>
  );
}

/* --- Column math --------------------------------------------------------- */

function TryColumns() {
  const [width, setWidth] = useState(960);
  const gap = 24;
  const cols = Math.max(1, Math.floor((width + gap) / (280 + gap)));
  const card = Math.round((width - gap * (cols - 1)) / cols);
  const image = Math.round((card * 3) / 4);
  const weak = cols === 1 && card > 400;

  return (
    <TryFrame
      label="Resize the container"
      readout={
        <>
          <span>
            Columns <b>{cols}</b>
          </span>
          <span>
            Card <b>{card}px</b>
          </span>
          <span>
            4:3 image <b>{image}px</b> tall
          </span>
          {weak ? <Verdict tone="warn">Weak spot: use 16:9 media here</Verdict> : null}
        </>
      }
    >
      <div className="guide-ruler">
        <div className="guide-ruler__track">
          <div className="guide-ruler__container" style={{ width: `${(width / 1200) * 100}%` }}>
            {Array.from({ length: cols }, (_, index) => (
              <span key={`${cols}-${index}`} className="guide-ruler__tile" />
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4">
        <Slider
          label="Container width"
          thumbLabel="Container width"
          value={width}
          onChange={(value) => setWidth(value as number)}
          minValue={240}
          maxValue={1200}
          step={8}
          formatValue={(value) => `${value}px`}
        />
      </div>
    </TryFrame>
  );
}

/* --- Horizontal card ----------------------------------------------------- */

function TryHorizontal() {
  const [width, setWidth] = useState(360);
  const [query, setQuery] = useState(false);
  const stacked = query && width < 480;
  const text = stacked ? width - 32 : width - 32 - 200 - 16;
  const tone: Tone = text < 120 ? "bad" : text < 232 ? "warn" : "good";

  return (
    <TryFrame
      label="Squeeze the card"
      controls={
        <Switch isSelected={query} onChange={setQuery} size="sm">
          <span className="text-caption-1-medium text-text-secondary">Container query at 480px</span>
        </Switch>
      }
      readout={
        <>
          <span>
            Card <b>{width}px</b>
          </span>
          <span>
            Text column <b>{Math.max(text, 0)}px</b>
          </span>
          <Verdict tone={tone}>{stacked ? "Stacked: text gets the full width" : tone === "bad" ? "One word per line" : tone === "warn" ? "Tight" : "Reads well"}</Verdict>
        </>
      }
    >
      <div className="guide-hz overflow-hidden" data-cq={query ? "on" : "off"}>
        <div className="guide-box" style={{ width: `${width + 26}px` }}>
          <div className="card-scope">
            <HorizontalCard
              meta="Article · 6 min"
              title="Why horizontal cards break in narrow sidebars"
              body="The viewport is the same in both places, so a media query cannot tell them apart."
              src="/cards/thumb-desk.svg"
              priority
            />
          </div>
        </div>
      </div>
      <div className="mt-4">
        <Slider
          label="Card width"
          thumbLabel="Card width"
          value={width}
          onChange={(value) => setWidth(value as number)}
          minValue={300}
          maxValue={640}
          step={4}
          formatValue={(value) => `${value}px`}
        />
      </div>
    </TryFrame>
  );
}

/* --- Actions ------------------------------------------------------------- */

const ACTION_LABELS = ["Open project", "Share", "Duplicate", "Archive", "Delete"];

function TryActions() {
  const [count, setCount] = useState(5);
  const [rule, setRule] = useState(false);
  const visible = rule && count > 3 ? 1 : count;
  const tone: Tone = count <= 3 || rule ? "good" : "bad";

  return (
    <TryFrame
      label="Add actions"
      controls={
        <Switch isSelected={rule} onChange={setRule} size="sm">
          <span className="text-caption-1-medium text-text-secondary">Apply the 1 + 2 rule</span>
        </Switch>
      }
      readout={
        <>
          <span>
            Visible targets <b>{visible + (rule && count > 3 ? 1 : 0) + 1}</b>
          </span>
          <Verdict tone={tone}>{tone === "good" ? "Row stays aligned" : "Too many buttons for one card"}</Verdict>
        </>
      }
    >
      <div className="guide-box" style={{ width: "306px" }}>
        <div className="card-scope">
          <Card
            headingLevel={3}
            href="#s-actions"
            media={<SceneMedia scene="desk" />}
            meta="Project · Q4"
            title="Atlas redesign"
            actions={
              <div className="flex flex-wrap gap-2">
                {ACTION_LABELS.slice(0, visible).map((label, index) => (
                  <Button key={label} size="small" variant={index === 0 ? "primary" : "secondary"}>
                    {label}
                  </Button>
                ))}
                {rule && count > 3 ? <IconButton icon={RiMoreFill} size="small" aria-label="More actions" /> : null}
              </div>
            }
          />
        </div>
      </div>
      <div className="mt-4">
        <Slider
          label="Actions on the card"
          thumbLabel="Actions"
          value={count}
          onChange={(value) => setCount(value as number)}
          minValue={1}
          maxValue={5}
        />
      </div>
    </TryFrame>
  );
}

/* --- Stretched link ------------------------------------------------------ */

function TryLink() {
  const [show, setShow] = useState(true);
  return (
    <TryFrame
      label="See the hidden layer"
      controls={
        <Switch isSelected={show} onChange={setShow} size="sm">
          <span className="text-caption-1-medium text-text-secondary">Show the link layer</span>
        </Switch>
      }
      readout={
        <>
          <span>
            Tab stops <b>2</b>: title link, then the button
          </span>
          <span>Focus ring: drawn above the link layer</span>
        </>
      }
    >
      <div className={cx("guide-box", show && "guide-show-layer")} style={{ width: "306px" }}>
        <div className="card-scope">
          <Card
            headingLevel={3}
            href="#s-link"
            media={<SceneMedia scene="handbook" />}
            meta="Handbook"
            title="Card anatomy in eight zones"
            body="The title is the link. Its hit area covers the card."
            actions={
              <Button size="small" variant="secondary">
                Save for later
              </Button>
            }
          />
        </div>
      </div>
    </TryFrame>
  );
}

/* --- States -------------------------------------------------------------- */

const STATES = [
  { id: "default", label: "Default" },
  { id: "hover", label: "Hover" },
  { id: "focus", label: "Focus" },
  { id: "selected", label: "Selected" },
  { id: "dragging", label: "Drag" },
  { id: "loading", label: "Loading" },
  { id: "error", label: "Error" },
  { id: "disabled", label: "Disabled" },
] as const;

type StateId = (typeof STATES)[number]["id"];

const STATE_NOTES: Record<StateId, string> = {
  default: "Surface, 1px border, faint shadow.",
  hover: "Lift with transform; the shadow grows. Neighbours stay put.",
  focus: "2px ring with offset, stronger than hover.",
  selected: "Accent border plus a check. Never colour alone.",
  dragging: "Raised shadow, slight tilt, an empty slot behind.",
  loading: "A skeleton in the card's own shape.",
  error: "Red border and a message that names what failed.",
  disabled: "Media and title fade; the reason stays readable.",
};

function TryStates() {
  const [state, setState] = useState<StateId>("hover");
  return (
    <TryFrame label="Switch the state" readout={<span>{STATE_NOTES[state]}</span>}>
      <div className="mb-4 overflow-x-auto pb-1">
        <Segments label="Card state" value={state} options={STATES} onChange={setState} />
      </div>
      <div className="guide-box" style={{ width: "306px" }}>
        <div className="card-scope">
          {state === "loading" ? (
            <CardSkeleton />
          ) : (
            <Card
              headingLevel={3}
              href="#s-states"
              state={state}
              media={<SceneMedia scene="chair-violet" variant="product" />}
              meta="Lounge chair"
              title="Oslo armchair, violet"
              value="$420"
              errorText={state === "error" ? "Price didn't load. Retry in a moment." : undefined}
              reason={state === "disabled" ? "Out of stock until March." : undefined}
            />
          )}
        </div>
      </div>
    </TryFrame>
  );
}

/* --- Loading ------------------------------------------------------------- */

function TryLoading() {
  const [loading, setLoading] = useState(true);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const reload = () => {
    window.clearTimeout(timer.current);
    setLoading(true);
    timer.current = window.setTimeout(() => setLoading(false), 1500);
  };

  return (
    <TryFrame
      label="Load the data"
      controls={
        <Button size="small" variant="secondary" leadingIcon={RiRefreshLine} onClick={loading ? () => setLoading(false) : reload}>
          {loading ? "Load" : "Reload"}
        </Button>
      }
      readout={<span>Same zones, same height: nothing jumps when the data arrives.</span>}
    >
      <div className="guide-box" style={{ width: "306px" }}>
        <div className="card-scope" aria-busy={loading}>
          {loading ? (
            <CardSkeleton />
          ) : (
            <Card
              headingLevel={3}
              href="#s-loading"
              media={<SceneMedia scene="chart" />}
              meta="Report · Weekly"
              title="Revenue by channel"
              body="Organic grew while paid stayed flat."
              actions={
                <Button size="small" variant="secondary" className="w-full">
                  Open report
                </Button>
              }
            />
          )}
        </div>
      </div>
    </TryFrame>
  );
}

/* --- Titles -------------------------------------------------------------- */

const LONG_TITLE =
  "Quarterly review of the onboarding flow for the enterprise workspace, including every edge case we found in the pilot";

function TryTitles() {
  const [length, setLength] = useState(70);
  const [lines, setLines] = useState(true);
  const title = LONG_TITLE.slice(0, length).trimEnd();
  const clipped = length > 50;

  return (
    <TryFrame
      label="Lengthen the title"
      controls={
        <Switch isSelected={lines} onChange={setLines} size="sm">
          <span className="text-caption-1-medium text-text-secondary">Show line boxes</span>
        </Switch>
      }
      readout={
        <>
          <span>
            Characters <b>{title.length}</b>
          </span>
          <Verdict tone={clipped ? "warn" : "good"}>{clipped ? "Clamped: full text on the detail page" : "Fits in two lines"}</Verdict>
        </>
      }
    >
      <div className={cx("guide-box", lines && "guide-title-ruler")} style={{ width: "308px" }}>
        <div className="card-scope">
          <Card headingLevel={3} href="#s-titles" meta="Report" title={<span title={title}>{title}</span>} body="Body text keeps the same baseline as its neighbours." />
        </div>
      </div>
      <div className="mt-4">
        <Slider
          label="Title length"
          thumbLabel="Title length"
          value={length}
          onChange={(value) => setLength(value as number)}
          minValue={8}
          maxValue={LONG_TITLE.length}
          formatValue={(value) => `${value} ch`}
        />
      </div>
    </TryFrame>
  );
}

/* --- Media ratios -------------------------------------------------------- */

const RATIOS = [
  { id: "1 / 1", label: "1:1" },
  { id: "4 / 3", label: "4:3" },
  { id: "16 / 9", label: "16:9" },
  { id: "mixed", label: "Mixed" },
] as const;

type RatioId = (typeof RATIOS)[number]["id"];
const MIXED = ["1 / 1", "16 / 9", "4 / 3"];
const MEDIA_SCENES = ["chair-violet", "desk", "chart"] as const;

function TryMedia() {
  const [ratio, setRatio] = useState<RatioId>("mixed");
  return (
    <TryFrame
      label="Pick one ratio"
      controls={<Segments label="Media ratio" value={ratio} options={RATIOS} onChange={setRatio} />}
      readout={
        <Verdict tone={ratio === "mixed" ? "bad" : "good"}>
          {ratio === "mixed" ? "Titles start at three different heights" : "Titles share one baseline"}
        </Verdict>
      }
    >
      <div className="card-scope">
        <ul className="card-grid" role="list" style={{ "--card-min": "9rem", "--card-gap": "0.75rem" } as CSSProperties} data-measure="grid">
          {MEDIA_SCENES.map((scene, index) => (
            <li key={scene} style={{ "--card-media-ratio": ratio === "mixed" ? MIXED[index] : ratio } as CSSProperties}>
              <Card headingLevel={3} size="compact" media={<SceneMedia scene={scene} />} title={["Armchair", "Desk", "Report"][index]} />
            </li>
          ))}
        </ul>
      </div>
    </TryFrame>
  );
}

/* --- Density ------------------------------------------------------------- */

const DENSITY = [
  { id: "comfortable", label: "Comfortable" },
  { id: "compact", label: "Compact" },
] as const;

function TryDensity() {
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [broken, setBroken] = useState(false);
  const pad = density === "compact" ? 12 : 16;
  const gap = broken ? pad : density === "compact" ? 16 : 24;

  return (
    <TryFrame
      label="Change density"
      controls={
        <>
          <Segments label="Density" value={density} options={DENSITY} onChange={setDensity} />
          <Switch isSelected={broken} onChange={setBroken} size="sm">
            <span className="text-caption-1-medium text-text-secondary">Gap = padding</span>
          </Switch>
        </>
      }
      readout={
        <>
          <span>
            Padding <b>{pad}px</b>
          </span>
          <span>
            Gap <b>{gap}px</b>
          </span>
          <Verdict tone={gap > pad ? "good" : "bad"}>{gap > pad ? "Groups read as separate cards" : "Titles pair with the wrong card"}</Verdict>
        </>
      }
    >
      <div className="card-scope" data-density={density}>
        <ul className="card-grid" role="list" data-measure="grid" style={{ "--card-min": "9rem", ...(broken ? { "--card-gap": `${pad}px` } : null) } as CSSProperties}>
          {MEDIA_SCENES.map((scene, index) => (
            <li key={scene}>
              <Card headingLevel={3} size={density === "compact" ? "compact" : "standard"} media={<SceneMedia scene={scene} />} meta="Q4" title={["Armchair", "Desk", "Report"][index]} />
            </li>
          ))}
        </ul>
      </div>
    </TryFrame>
  );
}

/* --- Tokens: nested radius ----------------------------------------------- */

function TryTokens() {
  const [pad, setPad] = useState(16);
  const [rule, setRule] = useState(false);
  const inner = 12;
  const outer = rule ? inner + pad : inner;

  return (
    <TryFrame
      label="Nest a radius"
      controls={
        <Switch isSelected={rule} onChange={setRule} size="sm">
          <span className="text-caption-1-medium text-text-secondary">outer = inner + padding</span>
        </Switch>
      }
      readout={
        <>
          <span>
            Inner <b>{inner}px</b>
          </span>
          <span>
            Padding <b>{pad}px</b>
          </span>
          <span>
            Outer <b>{outer}px</b>
          </span>
          <Verdict tone={rule ? "good" : "bad"}>{rule ? "Parallel curves" : "Pinched corner"}</Verdict>
        </>
      }
    >
      <div className="mx-auto max-w-72">
        <div
          className="guide-radius-demo"
          style={{ "--pad": `${pad}px`, "--outer": `${outer}px`, "--inner": `${inner}px` } as CSSProperties}
        >
          <div />
        </div>
      </div>
      <div className="mt-4">
        <Slider
          label="Padding"
          thumbLabel="Padding"
          value={pad}
          onChange={(value) => setPad(value as number)}
          minValue={4}
          maxValue={32}
          step={4}
          formatValue={(value) => `${value}px`}
        />
      </div>
    </TryFrame>
  );
}

/* --- Surfaces ------------------------------------------------------------ */

const SURFACES = [
  { id: "flat", label: "Flat" },
  { id: "glass", label: "Glass" },
  { id: "neumorphic", label: "Neumorphic" },
  { id: "clay", label: "Clay" },
] as const;

type SurfaceId = (typeof SURFACES)[number]["id"];

const SURFACE_COST: Record<SurfaceId, [Tone, string]> = {
  flat: ["good", "Survives any content. The default."],
  glass: ["warn", "Measure contrast over the busiest backdrop."],
  neumorphic: ["bad", "Edge near 1.1:1. Decorative tiles only."],
  clay: ["warn", "Three or four on onboarding, never forty."],
};

function TrySurfaces() {
  const [surface, setSurface] = useState<SurfaceId>("glass");
  const [tone, note] = SURFACE_COST[surface];
  return (
    <TryFrame
      label="Change the surface"
      controls={<Segments label="Surface" value={surface} options={SURFACES} onChange={setSurface} />}
      readout={<Verdict tone={tone}>{note}</Verdict>}
    >
      <div className={cx("guide-box", surface === "glass" && "lab-glass-bg")} style={{ width: "306px" }}>
        <div className="card-scope">
          <Card headingLevel={3} surface={surface} meta="Surface" title="A card that changes only its skin" body="Layout, zones and states stay the same." />
        </div>
      </div>
    </TryFrame>
  );
}

const TRY: Record<NonNullable<Chapter["tryIt"]>, () => ReactNode> = {
  soup: TrySoup,
  columns: TryColumns,
  horizontal: TryHorizontal,
  actions: TryActions,
  link: TryLink,
  states: TryStates,
  loading: TryLoading,
  titles: TryTitles,
  media: TryMedia,
  density: TryDensity,
  tokens: TryTokens,
  surfaces: TrySurfaces,
};

export function GuideTry({ kind }: { kind: NonNullable<Chapter["tryIt"]> }) {
  const Block = TRY[kind];
  return <Block />;
}
