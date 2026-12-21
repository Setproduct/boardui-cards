"use client";

import { useState } from "react";
import { RiArrowLeftLine } from "@/components/foundations/icons/remix/RiArrowLeftLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiCpuLine } from "@/components/foundations/icons/remix/RiCpuLine";
import { RiQuestionLine } from "@/components/foundations/icons/remix/RiQuestionLine";
import { RiShipLine } from "@/components/foundations/icons/remix/RiShipLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Delta,
  FOCUS,
  FxCard,
  Kicker,
  Media,
  Meta,
  Seg,
  Shot,
  Spark,
  vars,
} from "@/components/application/news/nw-kit";

/* 21 · Fact-check. The claim, then the verdict stamp lands at 2.4x and
   settles (exaggeration). Flip to see the sources. */
export function FactCheck() {
  const [flipped, setFlipped] = useState(false);
  return (
    <FxCard label="Fact-check" className="aspect-[4/5] min-h-[26rem]" lift={false}>
      <div className="fx-flip h-full" data-flipped={flipped}>
        <div className="fx-flip-inner">
          {/* `inert` while turned away: `backface-visibility` hides the paint but
              leaves the buttons in the tab order and in the accessibility tree,
              so a keyboard user could tab into the reverse side of an unflipped
              card and press a control they cannot see. */}
          <div className="fx-flip-face flex flex-col bg-background-primary-default p-6" inert={flipped}>
            <Kicker tone="text-status-rose-text">Fact-check · Debate night</Kicker>
            <p className="mt-6 text-caption-1-medium text-text-tertiary">The claim</p>
            <blockquote className="mt-1 text-title-2-medium text-text-primary text-balance">
              “Crime has doubled since this government took office.”
            </blockquote>
            <p className="mt-2 text-caption-1-medium text-text-tertiary">— Opposition leader, 2 Dec</p>
            <div className="relative my-auto grid place-items-center py-6">
              <span className="fx-stamp rounded-xl border-4 border-text-error-primary px-5 py-2 text-display-4-bold uppercase tracking-wider text-text-error-primary">
                False
              </span>
            </div>
            <p className="text-body-regular text-text-secondary">Recorded crime rose 6% over four years. Violent crime fell 3%.</p>
            <Button variant="secondary" className="mt-4" trailingIcon={RiArrowRightLine} onClick={() => setFlipped(true)}>See the sources</Button>
          </div>
          <div className="fx-flip-face fx-flip-back flex flex-col bg-background-secondary-default p-6" inert={!flipped}>
            <div className="flex items-center justify-between">
              <Kicker>Sources · 3</Kicker>
              <IconButton icon={RiCloseLine} size="small" aria-label="Back to the verdict" onClick={() => setFlipped(false)} />
            </div>
            <ol className="mt-4 grid gap-3">
              {[
                ["National Statistics Office", "Crime survey, year to June 2026"],
                ["Home Office", "Police recorded crime tables"],
                ["Institute for Fiscal Studies", "Briefing note, Nov 2026"],
              ].map(([a, b], i) => (
                <li key={a} className="flex gap-3 rounded-xl bg-background-primary-default p-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-background-tertiary-default text-caption-1-bold text-text-secondary">{i + 1}</span>
                  <span>
                    <span className="block text-body-semibold text-text-primary">{a}</span>
                    <span className="block text-caption-1-medium text-text-tertiary">{b}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-auto text-caption-1-medium text-text-tertiary">Rated by two editors independently. Disagree? Tell the standards desk.</p>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 22 · Market close, 3:2. A big number with a line that draws in behind it;
   the photo is a mood, not information, so it sits under a heavy scrim. */
export function MarketClose() {
  const data = [62, 61, 63, 60, 64, 66, 65, 68, 67, 70, 72, 71, 74, 78, 77, 81];
  return (
    <FxCard label="Market close" className="relative aspect-[3/2] min-h-72">
      {(play) => (
        <>
          <Shot slug="trading-floor" />
          <div className="absolute inset-0 bg-[rgb(0_0_0/0.62)]" />
          <Spark data={data} className="absolute inset-x-0 bottom-0 h-1/2 w-full" stroke="stroke-chart-2" />
          <div className="relative flex h-full flex-col p-5 text-text-white">
            <div className="flex items-center justify-between">
              <Kicker tone="text-text-white/80">Markets · Close</Kicker>
              <Chip color="lime" variant="caption">Record high</Chip>
            </div>
            <p className="mt-3 text-display-3-semibold tabular-nums">
              <CountUp to={20410} play={play} />
              <span className="text-title-2-medium opacity-70">.52</span>
            </p>
            <p className="flex items-center gap-2 text-body-semibold">
              <Delta value={1.42} className="!text-chart-2" />
              <span className="opacity-70">Tech index · chipmakers lead</span>
            </p>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 23 · Explainer stepper. Pose to pose: each step is a key pose; the slide
   between them is short, so the reader fills in the in-between. */
const STEPS = [
  ["What happened", "The government banned the export of advanced chip-making machines to three countries, effective 1 January."],
  ["Why now", "A new generation of 2nm chips can train AI models that defence ministries consider strategic."],
  ["Who it hits", "Equipment makers lose ~14% of sales. Phone and car makers face longer lead times, not shortages."],
  ["What's next", "Retaliation on rare-earth exports is likely. Watch the trade ministers' meeting on 18 December."],
] as const;

export function Explainer() {
  const [step, setStep] = useState(0);
  return (
    <FxCard label="Explainer: the chip ban" className="flex flex-col sm:flex-row">
      <Media slug="chip-wafer" ratio="1 / 1" className="sm:w-2/5 sm:shrink-0" />
      <div className="flex min-h-72 flex-1 flex-col p-5">
        <div className="flex items-center gap-2">
          <RiCpuLine className="size-4 text-status-purple-text" aria-hidden />
          <Kicker tone="text-status-purple-text">Explainer · Tech</Kicker>
        </div>
        <h3 className="mt-1 text-title-3-semibold text-text-primary">The chip ban in four steps</h3>
        <div className="mt-3 flex gap-1" role="tablist" aria-label="Steps">
          {STEPS.map(([title], i) => (
            <button
              key={title}
              role="tab"
              aria-selected={i === step}
              aria-label={`Step ${i + 1}: ${title}`}
              onClick={() => setStep(i)}
              className={cx("h-1.5 flex-1 cursor-pointer rounded-full transition-colors duration-300", i <= step ? "bg-status-purple-text" : "bg-chart-track", FOCUS)}
            />
          ))}
        </div>
        <div key={step} className="nw-pose mt-4 flex-1" role="tabpanel">
          <p className="text-caption-1-semibold text-text-tertiary tabular-nums">{step + 1} / {STEPS.length}</p>
          <p className="mt-1 text-title-3-semibold text-text-primary">{STEPS[step][0]}</p>
          <p className="mt-1 text-body-regular text-text-secondary text-pretty">{STEPS[step][1]}</p>
        </div>
        <div className="mt-4 flex gap-2">
          <IconButton icon={RiArrowLeftLine} aria-label="Previous step" disabled={step === 0} onClick={() => setStep((s) => s - 1)} />
          <Button variant="primary" className="flex-1" trailingIcon={step < STEPS.length - 1 ? RiArrowRightLine : undefined} onClick={() => setStep((s) => (s + 1) % STEPS.length)}>
            {step < STEPS.length - 1 ? "Next" : "Start over"}
          </Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 24 · Climate number, 4:5. One huge figure over the glacier; the bars
   below grow one by one (follow-through) so the trend arrives after the
   number. */
const ICE = [3.4, 3.1, 3.6, 2.9, 3.0, 2.6, 2.7, 2.3, 2.1, 1.9];

export function ClimateNumber() {
  return (
    <FxCard label="Arctic sea ice" className="relative aspect-[4/5] min-h-[26rem]">
      {(play) => (
        <>
          <Shot slug="glacier" />
          <div className="nw-scrim-full absolute inset-0" />
          <div className="relative flex h-full flex-col justify-end p-6 text-text-white">
            <Kicker tone="text-text-white/80">Climate · Data</Kicker>
            <p className="mt-2 text-display-1-bold tabular-nums">−<CountUp to={44} play={play} />%</p>
            <p className="max-w-xs text-body-medium opacity-85">September Arctic sea-ice volume against the 1990s average. This year was the second lowest on record.</p>
            <div className="mt-5 flex h-20 items-end gap-1.5" aria-hidden>
              {ICE.map((v, i) => (
                <span key={i} className={cx("fx-bar-y flex-1 rounded-t", i === ICE.length - 1 ? "bg-chart-4" : "bg-text-white/35")} style={{ ...vars({ "--i": i }), height: `${(v / 3.6) * 100}%` }} />
              ))}
            </div>
            <div className="mt-1 flex justify-between text-caption-2-medium opacity-70"><span>2017</span><span>2026</span></div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 25 · Energy mix, 21:9. Stacked bar that grows on reveal; switching the
   year re-plays the growth so the change is visible, not just stated. */
const MIX = {
  "2016": [["Coal", 34, "bg-chart-neutral"], ["Gas", 32, "bg-chart-8"], ["Nuclear", 18, "bg-chart-5"], ["Wind", 9, "bg-chart-4"], ["Solar", 3, "bg-chart-2"], ["Other", 4, "bg-chart-3"]],
  "2026": [["Coal", 6, "bg-chart-neutral"], ["Gas", 24, "bg-chart-8"], ["Nuclear", 16, "bg-chart-5"], ["Wind", 28, "bg-chart-4"], ["Solar", 19, "bg-chart-2"], ["Other", 7, "bg-chart-3"]],
} as const;

export function EnergyMix() {
  const [year, setYear] = useState<"2016" | "2026">("2026");
  return (
    <FxCard label="Energy mix" className="relative min-h-80 sm:aspect-[21/9] sm:min-h-0">
      <Shot slug="solar-farm" />
      <div className="fx-scrim-s absolute inset-0" />
      <div className="relative flex h-full max-w-xl flex-col justify-end gap-4 p-6 text-text-white sm:p-8">
        <Kicker tone="text-chart-2">Energy · The big picture</Kicker>
        <h3 className="text-title-1-semibold text-balance">Wind and solar now make almost half the grid’s power</h3>
        <Seg label="Year" value={year} onChange={setYear} options={[["2016", "2016"], ["2026", "2026"]]} className="w-fit" />
        <div key={year} className="flex h-4 w-full gap-0.5 overflow-hidden rounded-full" role="img" aria-label={MIX[year].map(([k, v]) => `${k} ${v}%`).join(", ")}>
          {MIX[year].map(([k, v, bg], i) => (
            <span key={k} className={cx("fx-bar h-full", bg)} style={{ ...vars({ "--i": i }), width: `${v}%` }} />
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-1">
          {MIX[year].map(([k, v, bg]) => (
            <li key={k} className="flex items-center gap-1.5 text-caption-1-medium">
              <span className={cx("size-2 rounded-full", bg)} aria-hidden />
              <span className="opacity-80">{k}</span>
              <span className="tabular-nums">{v}%</span>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 26 · Global trade, 21:9. Shipping lanes flow at constant speed (timing:
   freight does not ease), ships ride the lanes on offset-path. */
const LANES = [
  "M10,120 C120,40 260,40 380,90 S620,150 790,70",
  "M10,60 C180,110 340,140 520,100 S700,40 790,130",
];

export function TradeRoutes() {
  return (
    <FxCard label="Global trade" className="relative min-h-80 sm:aspect-[21/9] sm:min-h-0">
      {(play) => (
        <>
          <Shot slug="container-port" />
          <div className="absolute inset-0 bg-[rgb(0_0_0/0.5)]" />
          <svg viewBox="0 0 800 180" preserveAspectRatio="none" className="absolute inset-x-0 top-1/4 h-1/2 w-full" aria-hidden>
            {LANES.map((d, i) => (
              <path key={i} d={d} fill="none" strokeWidth="2" className="nw-lane stroke-text-white/70" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
          <div className="absolute inset-x-0 top-1/4 h-1/2" aria-hidden>
            {LANES.map((d, i) => (
              <span key={i} className="nw-ship absolute start-0 top-0 grid size-6 place-items-center rounded-full bg-chart-8 text-text-primary" style={{ offsetPath: `path("${d}")`, offsetDistance: `${35 + i * 30}%`, ...vars({ "--delay": `${-i * 4}s` }) }}>
                <RiShipLine className="size-3.5" />
              </span>
            ))}
          </div>
          <div className="relative flex h-full flex-col justify-between p-6 text-text-white">
            <Kicker tone="text-text-white/80">Trade · Weekly</Kicker>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="max-w-md text-title-1-semibold text-balance">Container rates fall as the canal reopens</h3>
              <dl className="flex gap-6">
                <div><dt className="text-caption-1-medium opacity-70">40ft box, Asia–EU</dt><dd className="text-title-2-semibold tabular-nums">$<CountUp to={2840} play={play} /></dd></div>
                <div><dt className="text-caption-1-medium opacity-70">Week on week</dt><dd className="text-title-2-semibold tabular-nums text-chart-2">−18%</dd></div>
              </dl>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 27 · Ballot explainer, 4:5. A poll tracker: the lines draw in, the lead
   label fades in last (staging — answer after the build-up). */
export function PollTracker() {
  const a = [38, 39, 37, 40, 41, 40, 42, 43, 42, 44];
  const b = [40, 39, 40, 38, 37, 38, 36, 36, 37, 35];
  return (
    <FxCard label="Poll tracker" className="flex aspect-[4/5] min-h-[26rem] flex-col">
      <Media slug="ballot" ratio="16 / 9" className="shrink-0" />
      <div className="flex flex-1 flex-col p-5">
        <Kicker tone="text-status-blue-text">Poll of polls</Kicker>
        <h3 className="mt-1 text-title-3-semibold text-text-primary">Nine points of daylight, two weeks out</h3>
        <div className="relative mt-3 flex-1">
          <Spark data={a} className="absolute inset-0 h-full w-full" stroke="stroke-chart-3" />
          <Spark data={b} className="absolute inset-0 h-full w-full" stroke="stroke-chart-4" />
          <span className="fx-fade-late absolute end-0 top-0 rounded-md bg-status-rose-background px-1.5 py-0.5 text-caption-1-bold text-status-rose-text" style={{ animationDelay: "1600ms" }}>Lead +9</span>
        </div>
        <div className="mt-3 flex gap-4 text-caption-1-medium">
          <span className="flex items-center gap-1.5 text-text-secondary"><span className="h-1 w-3 rounded-full bg-chart-3" aria-hidden />Labour 44%</span>
          <span className="flex items-center gap-1.5 text-text-secondary"><span className="h-1 w-3 rounded-full bg-chart-4" aria-hidden />Conservative 35%</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 28 · AI regulation. A key-questions accordion built from native <details>
   so it works without JS; the chevron rotates on a spring.

   The card used to be `aspect-[4/5]`, which fixed 414px of height for 449px of
   content — the "Transparency rules apply from…" answer was cut. The ratio was
   only ever a visual preference, so the box is now free to grow past it. */
export function KeyQuestions() {
  return (
    <FxCard label="Key questions: AI law" className="flex min-h-[31rem] flex-col">
      <Media slug="robot-hand" ratio="16 / 9" className="shrink-0" push>
        <span className="absolute start-4 top-4"><Chip color="purple" variant="caption">Tech · Q&amp;A</Chip></span>
      </Media>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-title-3-semibold text-text-primary">The new AI law, in three questions</h3>
        <div className="mt-2 divide-y divide-separator-border">
          {[
            ["Who has to comply?", "Any company deploying a model used by more than 10,000 people in the EU, wherever it is based."],
            ["What changes for users?", "You'll see a label on AI-generated images and can ask for a human to review automated decisions."],
            ["When does it start?", "Transparency rules apply from August 2027; the strictest obligations a year later."],
          ].map(([q, a], i) => (
            <details key={q} className="group py-2.5" open={i === 0}>
              <summary className={cx("flex cursor-pointer list-none items-center gap-2 rounded-md text-body-semibold text-text-primary [&::-webkit-details-marker]:hidden", FOCUS)}>
                <RiQuestionLine className="size-4 shrink-0 text-foreground-icon-tertiary" aria-hidden />
                {q}
                <RiArrowRightUpLine className="ms-auto size-4 shrink-0 text-foreground-icon-tertiary transition-transform duration-300 [transition-timing-function:var(--fx-spring)] group-open:rotate-90" aria-hidden />
              </summary>
              <p className="mt-1.5 ps-6 text-body-regular text-text-secondary">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 29 · Factory output, 4:3. A gauge needle overshoots its reading and
   settles (follow-through). Toggle the month to watch it swing again. */
export function OutputGauge() {
  const [month, setMonth] = useState<"oct" | "nov">("nov");
  const value = month === "nov" ? 52.6 : 48.9;
  const angle = -90 + ((value - 40) / 20) * 180;
  return (
    <FxCard label="Factory output index" className="flex flex-col sm:flex-row">
      <Media slug="ev-factory" ratio="4 / 3" className="sm:w-1/2 sm:shrink-0" />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <Kicker>Economy · PMI</Kicker>
          <Seg label="Month" value={month} onChange={setMonth} options={[["oct", "Oct"], ["nov", "Nov"]]} />
        </div>
        <div className="relative mx-auto mt-4 h-24 w-48">
          <svg viewBox="0 0 200 100" className="absolute inset-0" aria-hidden>
            <path d="M10,100 A90,90 0 0 1 100,10" fill="none" strokeWidth="14" className="stroke-status-rose-background" />
            <path d="M100,10 A90,90 0 0 1 190,100" fill="none" strokeWidth="14" className="stroke-status-lime-background" />
          </svg>
          <span className="nw-needle absolute bottom-0 start-1/2 -ms-[2px] h-20 w-1 rounded-full bg-text-primary" style={{ transform: `rotate(${angle}deg)` }} aria-hidden />
          <span className="absolute -bottom-2 start-1/2 -ms-2.5 size-5 rounded-full bg-text-primary" aria-hidden />
        </div>
        <p className="mt-4 text-center text-display-4-semibold text-text-primary tabular-nums">{value}</p>
        <p className="text-center text-body-medium text-text-secondary">{value >= 50 ? "Expanding — first time in 14 months" : "Contracting"}</p>
      </div>
    </FxCard>
  );
}

/* 30 · Science long-read, 4:3. Slim horizontal card with reading progress
   ring — for rails and "more from science" lists. */
export function ScienceRow() {
  const items = [
    ["lab-scientist", "Coffee without a farm: inside the lab growing beans from cells", "9 min", 0.35],
    ["mars-rover", "The rover found something it wasn’t built to find", "6 min", 0],
  ] as const;
  return (
    <FxCard label="More from Science" className="@container flex flex-col p-4">
      <Kicker className="px-1">More from Science</Kicker>
      <ul className="mt-2 grid gap-1 @xl:grid-cols-2">
        {items.map(([slug, title, mins, progress]) => (
          <li key={slug}>
            <a href="#" className={cx("group flex items-center gap-3 rounded-2xl p-1.5 transition-colors hover:bg-background-secondary-default", FOCUS)}>
              <Media slug={slug} ratio="4 / 3" className="w-28 shrink-0 rounded-xl" />
              <span className="min-w-0 flex-1">
                <span className="line-clamp-2 text-body-semibold text-text-primary">{title}</span>
                <Meta items={[mins, progress ? `${Math.round(progress * 100)}% read` : "New"]} className="mt-1" />
              </span>
              <RiArrowRightLine className="fx-cta-arrow size-4 shrink-0 text-foreground-icon-tertiary transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      <Meta items={["Science desk", "Updated hourly"]} className="mt-2 px-1" />
    </FxCard>
  );
}
