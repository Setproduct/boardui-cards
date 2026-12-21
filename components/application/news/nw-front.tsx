"use client";

import { useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiDoubleQuotesL } from "@/components/foundations/icons/remix/RiDoubleQuotesL";
import { RiTimeLine } from "@/components/foundations/icons/remix/RiTimeLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  Byline,
  CountUp,
  FOCUS,
  FxCard,
  Kicker,
  Media,
  Meta,
  SaveButton,
  Seg,
  Shot,
  Words,
  img,
  vars,
} from "@/components/application/news/nw-kit";
import { Img } from "@/components/foundations/image/img";

/* 01 · Lead story, 21:9. The photo settles from a slow push while the
   headline sets word by word — two speeds, so the eye reads the words. */
export function LeadStory() {
  return (
    <FxCard label="Lead story" className="relative min-h-[28rem] sm:aspect-[21/9] sm:min-h-0">
      <Shot slug="skyline-dawn" push />
      <div className="fx-scrim-s absolute inset-0" />
      <div className="relative flex h-full max-w-2xl flex-col justify-end gap-4 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2">
          <Chip color="yellow" variant="caption">Special report</Chip>
          <Kicker tone="text-text-white/80">Cities · Energy</Kicker>
        </div>
        <Words text="The cities rebuilding themselves around the sun" className="text-display-4-semibold text-text-white sm:text-display-2-semibold" />
        <p className="max-w-lg text-body-regular text-text-white/80">
          From Lagos to Lisbon, a decade of cheap solar has quietly rewritten zoning law, rooflines and
          the morning commute. We spent six months on the ground in nine of them.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <Byline src={AVATARS.kianna} name="Kianna Vaccaro" role="Cities correspondent" light />
          <Meta items={["18 min read", "Updated 07:40"]} className="text-text-white/70" />
          <Button variant="secondary" trailingIcon={RiArrowRightLine} className="fx-cta ms-auto">Read the report</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 02 · Breaking ticker. The flag flashes twice before the line runs —
   anticipation, so the eye is on the strip when it starts moving. */
const TICKER = [
  ["19:42", "Central bank holds rates at 4.25% for a third straight meeting"],
  ["19:31", "Rescue teams reach the last village cut off by the floods"],
  ["19:18", "Orbital launch window moved to 21:05 after a weather review"],
  ["19:02", "Parliament passes the housing bill by 214 votes to 188"],
  ["18:47", "Tech index closes at a record as chipmakers rally 4%"],
] as const;

export function BreakingTicker() {
  return (
    <FxCard label="Breaking news ticker" className="flex items-stretch" lift={false}>
      <div className="nw-flash flex shrink-0 items-center gap-2 bg-text-error-primary px-4 text-caption-1-bold uppercase tracking-wider text-text-white">
        <span className="nw-dot" aria-hidden />
        Breaking
      </div>
      <div
        className="relative min-w-0 flex-1 overflow-hidden py-3.5"
        style={{ maskImage: "linear-gradient(to right, transparent, #000 4%, #000 92%, transparent)" }}
      >
        <ul className="fx-marquee flex w-max gap-10 ps-6">
          {[...TICKER, ...TICKER].map(([time, text], i) => (
            <li key={i} aria-hidden={i >= TICKER.length || undefined} className="flex items-center gap-2 whitespace-nowrap text-body-medium text-text-primary">
              <span className="text-caption-1-semibold text-text-error-primary tabular-nums">{time}</span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 03 · Most read. Rank numbers do the design; the list re-staggers when the
   period changes because the list remounts. */
const MOST_READ = {
  today: [
    ["The quiet return of the night train", "Travel", 6],
    ["What the rate pause means for your mortgage", "Money", 4],
    ["Inside the lab growing coffee without a farm", "Science", 9],
    ["Why everyone is suddenly talking about heat pumps", "Climate", 5],
    ["The midfielder who learned to play blind", "Sport", 7],
  ],
  week: [
    ["Nine cities rebuilt around the sun", "Cities", 18],
    ["The chip ban, explained in four steps", "Tech", 5],
    ["A fact-check of the debate's biggest claims", "Politics", 8],
    ["Fashion week's loudest colour is coral", "Style", 3],
    ["The aurora is coming south. Here's when", "Science", 4],
  ],
} as const;

export function MostRead() {
  const [period, setPeriod] = useState<"today" | "week">("today");
  return (
    <FxCard label="Most read" className="flex flex-col p-5">
      <div className="flex items-center justify-between gap-3">
        <Kicker>Most read</Kicker>
        <Seg label="Period" value={period} onChange={setPeriod} options={[["today", "Today"], ["week", "Week"]]} />
      </div>
      <ol key={period} className="fx-stagger mt-2 divide-y divide-separator-border">
        {MOST_READ[period].map(([title, desk, mins], i) => (
          <li key={title} style={vars({ "--i": i })} className="flex gap-4 py-3">
            <span className="w-7 shrink-0 text-display-4-semibold text-text-tertiary/60 tabular-nums">{i + 1}</span>
            <div className="min-w-0">
              <p className="text-body-semibold text-text-primary text-pretty">{title}</p>
              <Meta items={[desk, `${mins} min`]} className="mt-0.5" />
            </div>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 04 · Broadsheet front. A newspaper page in miniature: masthead, double
   rule, lead headline, photo, two justified columns with a drop cap. */
export function Broadsheet() {
  return (
    <FxCard label="Front page" className="flex flex-col p-5">
      <div className="flex items-center justify-between text-caption-2-semibold uppercase tracking-wider text-text-tertiary">
        <span>Vol. CXII · No. 338</span>
        <span>Thursday, 3 December</span>
      </div>
      <p className="mt-2 text-center text-title-1-bold tracking-tight text-text-primary">The Daily Ledger</p>
      <div className="mt-2 h-1.5 border-y border-separator-border-strong" aria-hidden />
      <h3 className="mt-4 text-title-2-bold text-text-primary text-balance">Presses run all night as the city votes on its future</h3>
      <Media slug="printing-press" ratio="16 / 9" className="mt-3 rounded-lg" push />
      <p className="mt-1.5 text-caption-2-medium text-text-tertiary">Overnight at the Eastside plant. Photograph: Ledger staff</p>
      <div className="mt-3 columns-2 gap-4 text-caption-1-regular text-text-secondary text-pretty">
        <p className="first-letter:float-start first-letter:me-1.5 first-letter:mt-1 first-letter:text-display-4-bold first-letter:leading-[0.8] first-letter:text-text-primary">
          By the time the last edition rolled off the line at 4am, the result was still too close to call.
          Turnout in the riverside wards ran above every forecast, and both campaigns spent the small hours
          refreshing the same county page.
        </p>
        <p className="mt-2">Continued on page 4 — with a ward-by-ward map, the five races to watch, and what happens if nobody wins outright.</p>
      </div>
    </FxCard>
  );
}

/* 05 · Podium quote, 3:2. A quote card for the one line everyone will
   repeat. The big mark drifts slightly, so the card reads as a voice. */
export function PodiumQuote() {
  return (
    <FxCard label="Quote of the day" className="relative aspect-[3/2] min-h-72">
      <Shot slug="press-podium" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-end gap-3 p-6">
        <RiDoubleQuotesL className="nw-quote size-12 text-chart-8" aria-hidden />
        <blockquote className="max-w-md text-title-2-semibold text-text-white text-balance">
          We did not come here to manage the decline. We came here to end it.
        </blockquote>
        <Meta items={["Prime Minister, at this morning's briefing", "09:12"]} className="text-text-white/70" />
      </div>
    </FxCard>
  );
}

/* 06 · Split story, 16:9 on wide screens. Photo and text share the frame
   evenly; the key points carry the scan-reader. */
export function SplitStory() {
  return (
    <FxCard label="Housing bill passes" className="grid sm:aspect-[16/9] sm:grid-cols-2">
      <div className="relative aspect-[4/3] sm:aspect-auto">
        <Shot slug="parliament" push />
      </div>
      <div className="flex flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <Kicker tone="text-status-blue-text">Politics</Kicker>
          <SaveButton className="-me-2 -mt-2" />
        </div>
        <h3 className="mt-1 text-title-2-semibold text-text-primary text-balance">Housing bill clears parliament after an all-night sitting</h3>
        <p className="mt-2 text-body-regular text-text-secondary">The vote was closer than the government wanted, and the amendments matter more than the headline.</p>
        <ul className="fx-stagger mt-4 grid gap-2">
          {["400,000 homes over five years", "Rent rises capped at inflation + 1%", "Planning appeals cut to 12 weeks"].map((point, i) => (
            <li key={point} style={vars({ "--i": i })} className="flex gap-2 text-body-medium text-text-primary">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-status-blue-text" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
        <Meta items={["214–188", "5 min read", "1h ago"]} className="mt-auto pt-4" />
      </div>
    </FxCard>
  );
}

/* 07 · Columnist, 1:1. Opinion gets its own colour and a face, so it never
   passes for reporting. */
export function Columnist() {
  const [following, setFollowing] = useState(false);
  return (
    <FxCard label="Opinion column" className="flex aspect-square min-h-80 flex-col bg-background-secondary-default p-6">
      <div className="flex items-center gap-3">
        <Img src={img("columnist")} alt="" className="size-12 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-body-semibold text-text-primary">Martin Hale</p>
          <p className="truncate text-caption-1-medium text-text-tertiary">Columnist · Economy</p>
        </div>
        <Button
          size="small"
          variant={following ? "secondary" : "primary"}
          leadingIcon={following ? RiCheckLine : RiAddLine}
          onClick={() => setFollowing((v) => !v)}
          aria-pressed={following}
        >
          {following ? "Following" : "Follow"}
        </Button>
      </div>
      <RiDoubleQuotesL className="nw-quote mt-auto size-10 text-accent-500" aria-hidden />
      <Kicker tone="text-accent-500" className="mt-2">Opinion</Kicker>
      <h3 className="mt-1 text-title-2-medium italic text-text-primary text-balance">
        A four-day week is not a perk. It is the productivity policy we keep pretending we can't afford.
      </h3>
      <Meta items={["7 min read", "1,204 comments"]} className="mt-3" />
    </FxCard>
  );
}

/* 08 · Morning briefing, 4:5. Five stories you can tick off; the box
   squashes on check and the progress bar fills behind it. */
const BRIEF = [
  "Rates held — what it means for loans",
  "Flood rescues reach the last village",
  "Launch moved to 21:05 tonight",
  "Housing bill passes 214–188",
  "Night trains return to six routes",
];

export function MorningBriefing() {
  const [done, setDone] = useState<number[]>([0]);
  const toggle = (i: number) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  return (
    <FxCard label="Morning briefing" className="flex aspect-[4/5] min-h-[30rem] flex-col">
      <Media slug="morning-paper" ratio="16 / 8" className="shrink-0">
        <div className="nw-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3">
          <Kicker tone="text-text-secondary">Thursday · 5 minutes</Kicker>
          <h3 className="text-title-2-semibold text-text-primary">Your morning briefing</h3>
        </div>
      </Media>
      <div className="flex flex-1 flex-col px-5 pb-5">
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-chart-track" aria-hidden>
          <div className="h-full rounded-full bg-chart-1 transition-[width] duration-500 ease-out" style={{ width: `${(done.length / BRIEF.length) * 100}%` }} />
        </div>
        <ul className="mt-2 flex-1">
          {BRIEF.map((text, i) => {
            const checked = done.includes(i);
            return (
              <li key={text}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  data-checked={checked}
                  onClick={() => toggle(i)}
                  className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-lg px-1 py-2 text-start", FOCUS)}
                >
                  <span className={cx("fx-check-box grid size-5 shrink-0 place-items-center rounded-md border transition-colors duration-200", checked ? "border-chart-1 bg-chart-1" : "border-border-button-default")}>
                    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
                      <path d="M3.5 8.5l3 3 6-7" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark stroke-text-white" />
                    </svg>
                  </span>
                  <span className={cx("fx-strike text-body-medium", checked ? "text-text-tertiary" : "text-text-primary")}>{text}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="text-caption-1-medium text-text-tertiary tabular-nums">{done.length} of {BRIEF.length} read</p>
      </div>
    </FxCard>
  );
}

/* 09 · Behind the story, 16:9. The method as a card — transparency is a
   product feature. Numbers roll up once on reveal. */
export function BehindTheStory() {
  return (
    <FxCard label="How we reported this" className="relative aspect-[16/9] min-h-80">
      {(play) => (
        <>
          <Shot slug="newsroom" />
          <div className="fx-scrim-b absolute inset-0" />
          <div className="relative flex h-full flex-col justify-end p-6">
            <Kicker tone="text-text-white/80">Behind the story</Kicker>
            <h3 className="mt-1 max-w-md text-title-2-semibold text-text-white">How we reported “Cities of the sun”</h3>
            <dl className="mt-4 grid max-w-md grid-cols-3 gap-4">
              {[
                ["Reporters", 14, ""],
                ["Documents", 212, ""],
                ["Months", 6, ""],
              ].map(([label, value]) => (
                <div key={label as string} className="fx-glass rounded-xl p-3">
                  <dt className="text-caption-1-medium text-text-white/70">{label}</dt>
                  <dd className="text-title-2-semibold text-text-white"><CountUp to={value as number} play={play} /></dd>
                </div>
              ))}
            </dl>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 10 · Follow topics. Each chip's icon swaps with a squash, so the press is
   felt even when the colour change is subtle. */
const TOPICS = ["World", "Politics", "Climate", "Markets", "Tech", "Science", "Space", "Football", "Culture", "Food", "Travel", "Health"];

export function FollowTopics() {
  const [picked, setPicked] = useState<string[]>(["Climate", "Space"]);
  return (
    <FxCard label="Follow topics" className="flex flex-col p-5">
      <Kicker>Make it yours</Kicker>
      <h3 className="mt-1 text-title-3-semibold text-text-primary">Follow the topics you care about</h3>
      <ul className="fx-stagger mt-4 flex flex-wrap gap-2">
        {TOPICS.map((topic, i) => {
          const on = picked.includes(topic);
          const Icon = on ? RiCheckLine : RiAddLine;
          return (
            <li key={topic} style={vars({ "--i": i * 0.4 })}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => setPicked((p) => (on ? p.filter((t) => t !== topic) : [...p, topic]))}
                className={cx(
                  "inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border ps-2.5 pe-3.5 text-body-medium transition-colors duration-200 active:scale-[0.97]",
                  on ? "border-accent-500 bg-accent-500 text-text-white" : "border-border-button-default text-text-primary hover:border-border-button-hover",
                  FOCUS,
                )}
              >
                <Icon key={String(on)} className="nw-squash size-4" aria-hidden />
                {topic}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="flex items-center gap-1 text-caption-1-medium text-text-tertiary"><RiTimeLine className="size-3.5" aria-hidden />Daily digest at 07:00</p>
        <Button variant="primary" disabled={picked.length === 0}>Continue · {picked.length}</Button>
      </div>
    </FxCard>
  );
}
