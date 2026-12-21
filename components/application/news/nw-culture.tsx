"use client";

import { useEffect, useState } from "react";
import { RiArrowLeftSLine } from "@/components/foundations/icons/remix/RiArrowLeftSLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiHeadphoneLine } from "@/components/foundations/icons/remix/RiHeadphoneLine";
import { RiHeartLine } from "@/components/foundations/icons/remix/RiHeartLine";
import { RiMailLine } from "@/components/foundations/icons/remix/RiMailLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiWifiOffLine } from "@/components/foundations/icons/remix/RiWifiOffLine";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Chip } from "@/components/base/badges/chip";
import { Input } from "@/components/base/input/input";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  FOCUS,
  FxCard,
  Kicker,
  Media,
  Meta,
  SaveButton,
  Shot,
  clock,
  usePrefersReducedMotion,
  vars,
} from "@/components/application/news/nw-kit";
import { Img } from "@/components/foundations/image/img";

/* 31 · Red-carpet gallery, 3:2. Cross-fade with a slight settle (slow out);
   the counter and caption swap together so the frame reads as one beat. */
const FRAMES = [
  ["red-carpet", "Opening night: the festival’s first premiere draws a record crowd."],
  ["runway", "Coral is the colour of the season — and of the closing look."],
  ["museum", "The retrospective everyone queued two hours for."],
] as const;

export function RedCarpetGallery() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((v) => (v + d + FRAMES.length) % FRAMES.length);
  return (
    <FxCard label="Photo gallery" className="relative aspect-[3/2] min-h-72">
      {FRAMES.map(([slug], k) => (
        <div key={slug} className="fx-look absolute inset-0" data-active={k === i} aria-hidden={k !== i}>
          <Shot slug={slug} />
        </div>
      ))}
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-5 text-text-white">
        <div className="flex items-center justify-between">
          <Chip color="gray" variant="caption">Culture · Gallery</Chip>
          <span className="fx-glass rounded-full px-2.5 py-1 text-caption-1-semibold tabular-nums">{i + 1} / {FRAMES.length}</span>
        </div>
        <div className="flex items-end gap-3">
          <p key={i} className="nw-pose flex-1 text-title-3-semibold text-balance" aria-live="polite">{FRAMES[i][1]}</p>
          <div className="flex gap-1.5">
            <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={cx("fx-glass grid size-9 cursor-pointer place-items-center rounded-full active:scale-90", FOCUS)}><RiArrowLeftSLine className="size-5 rtl:rotate-180" aria-hidden /></button>
            <button type="button" aria-label="Next photo" onClick={() => go(1)} className={cx("fx-glass grid size-9 cursor-pointer place-items-center rounded-full active:scale-90", FOCUS)}><RiArrowRightSLine className="size-5 rtl:rotate-180" aria-hidden /></button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 32 · Web story, 9:16. Segments fill at reading speed — linear, because
   it is a clock. Tap the halves to step back or forward. */
const STORY = [
  ["runway", "Fashion week", "Five looks that defined the week"],
  ["red-carpet", "Look 1 · Sculpted silk", "Volume is back — and it moves when you walk."],
  ["concert", "Look 2 · After dark", "Stage lighting made the sequins the show."],
] as const;

export function WebStory() {
  const [i, setI] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const id = setTimeout(() => setI((v) => (v + 1) % STORY.length), 5000);
    return () => clearTimeout(id);
  }, [i, reduced]);
  const [slug, kicker, title] = STORY[i];
  return (
    <FxCard label="Web story" className="relative aspect-[9/16] min-h-[30rem]">
      <div key={slug} className="fx-look absolute inset-0" data-active>
        <Shot slug={slug} />
      </div>
      <div className="fx-scrim-t absolute inset-x-0 top-0 h-1/3" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-3 top-3 z-10 flex gap-1">
        {STORY.map((_, k) => (
          <span key={k} className="h-0.5 flex-1 overflow-hidden rounded-full bg-text-white/35">
            <span key={k === i ? `a${i}` : k} className="nw-seg-fill block h-full bg-text-white" data-state={k < i ? "done" : k === i ? "active" : "todo"} />
          </span>
        ))}
      </div>
      <button type="button" aria-label="Previous page" onClick={() => setI((v) => Math.max(0, v - 1))} className="absolute inset-y-0 start-0 z-10 w-1/3 cursor-w-resize focus-visible:outline-none" />
      <button type="button" aria-label="Next page" onClick={() => setI((v) => (v + 1) % STORY.length)} className="absolute inset-y-0 end-0 z-10 w-2/3 cursor-e-resize focus-visible:outline-none" />
      <div className="pointer-events-none relative flex h-full flex-col justify-end p-5 text-text-white">
        <div key={i} className="nw-pose">
          <Kicker tone="text-chart-3">{kicker}</Kicker>
          <h3 className="mt-1 text-title-1-semibold text-balance">{title}</h3>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Img src={AVATARS.livia} alt="" className="size-6 rounded-full object-cover" />
          <span className="text-caption-1-semibold">Livia Saris · Style</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 33 · Review, 4:3. The verdict as stars that pop in one after another
   (staging); the rest of the card stays quiet. */
export function ExhibitionReview() {
  return (
    <FxCard label="Exhibition review" className="flex flex-col">
      <Media slug="museum" ratio="4 / 3" push />
      <div className="flex flex-col p-5">
        <div className="flex items-center justify-between">
          <Kicker tone="text-status-orange-text">Review · Art</Kicker>
          <div className="flex gap-0.5 text-chart-8" role="img" aria-label="4 out of 5 stars">
            {Array.from({ length: 5 }, (_, i) => (
              <RiStarFill key={i} className={cx("nw-star size-4", i >= 4 && "text-chart-track")} style={vars({ "--i": i })} aria-hidden />
            ))}
          </div>
        </div>
        <h3 className="mt-1 text-title-3-semibold text-text-primary text-balance">Colour, at full volume: a retrospective that refuses to whisper</h3>
        <p className="mt-1 text-body-regular text-text-secondary">Forty years, 120 canvases, one argument — that joy is serious.</p>
        <Meta items={["Modern Gallery", "Until 14 March", "£22"]} className="mt-3" />
      </div>
    </FxCard>
  );
}

/* 34 · Podcast episode, 1:1. Scrubber + waveform; the bars only dance while
   playing (secondary action) and the elapsed time ticks for real. */
export function PodcastEpisode() {
  const total = 28 * 60 + 14;
  const [t, setT] = useState(9 * 60 + 42);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((v) => Math.min(total, v + 1)), 1000);
    return () => clearInterval(id);
  }, [playing, total]);
  return (
    <FxCard label="Podcast episode" className="relative flex aspect-square min-h-80 flex-col justify-end">
      <Shot slug="podcast-mic" />
      <div className="nw-scrim-full absolute inset-0" />
      <div className="relative p-5 text-text-white">
        <div className="flex items-center gap-2">
          <RiHeadphoneLine className="size-4 text-chart-8" aria-hidden />
          <Kicker tone="text-chart-8">The Morning Edition · Ep. 412</Kicker>
        </div>
        <h3 className="mt-1 text-title-2-semibold text-balance">Why the rate pause is good news for renters</h3>
        <div className="fx-wave nw-wave mt-4 flex h-8 items-center gap-[3px] text-text-white" data-paused={!playing} aria-hidden>
          {Array.from({ length: 40 }, (_, i) => (
            <span key={i} className={cx(i / 40 > t / total && "opacity-35")} style={{ ...vars({ "--i": i }), height: `${25 + ((i * 61) % 75)}%` }} />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause episode" : "Play episode"}
            className={cx("grid size-11 cursor-pointer place-items-center rounded-full bg-accent-500 text-text-white transition-transform active:scale-90", FOCUS)}
          >
            {playing ? <RiPauseFill className="size-5" aria-hidden /> : <RiPlayFill className="size-5" aria-hidden />}
          </button>
          <span className="text-caption-1-semibold tabular-nums">{clock(t)}</span>
          <span className="ms-auto text-caption-1-medium tabular-nums opacity-70">−{clock(total - t)}</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 35 · Photo of the day, 16:9. The caption waits below the fold until hover
   or tap (staging) so the photo gets the first look on its own. */
export function PhotoOfTheDay() {
  const [open, setOpen] = useState(false);
  return (
    <FxCard label="Photo of the day" className="relative aspect-[16/9] min-h-80">
      <Shot slug="concert" />
      <div className="absolute start-4 top-4"><Chip color="gray" variant="caption">Photo of the day</Chip></div>
      <div className="nw-caption fx-glass-solid absolute inset-x-3 bottom-3 rounded-2xl p-4" data-open={open}>
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-body-semibold text-text-primary">Fifty thousand hands, one chorus</p>
            <p className="truncate text-caption-1-medium text-text-tertiary">Main stage, Sunday 22:40 · Photograph: Aspen Lubin</p>
          </div>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className={cx("shrink-0 cursor-pointer rounded-lg px-2 py-1 text-caption-1-semibold text-accent-500 hover:bg-background-secondary-default", FOCUS)}>
            {open ? "Less" : "Story"}
          </button>
        </div>
        <div className="nw-caption-more">
          <p className="mt-3 text-body-regular text-text-secondary">The festival’s closing set ran forty minutes over. Nobody left. Lubin shot this from the lighting rig with a 16mm lens, three frames before the confetti.</p>
          <div className="mt-3 flex gap-2">
            <Button size="small" variant="secondary" leadingIcon={RiHeartLine}>2.4k</Button>
            <Button size="small" variant="ghost">See the full set</Button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 36 · Newsletter. The envelope sinks before it flies (anticipation), then
   a confirmation pops in where it was. */
export function NewsletterSignup() {
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <FxCard label="Newsletter signup" className="flex flex-col p-6">
      <div className="relative h-16">
        {sent ? (
          <span className="nw-envelope-back absolute start-0 top-2 grid size-12 place-items-center rounded-2xl bg-status-lime-background text-status-lime-text">
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        ) : null}
        <span className="nw-envelope absolute start-0 top-2 grid size-12 place-items-center rounded-2xl bg-accent-500 text-text-white" data-sent={sent} aria-hidden>
          <RiMailLine className="size-6" />
        </span>
      </div>
      <Kicker>Newsletter · Weekdays 07:00</Kicker>
      <h3 className="mt-1 text-title-2-semibold text-text-primary">{sent ? "You’re in. First issue tomorrow." : "The Morning Edition, in your inbox"}</h3>
      <p className="mt-1 text-body-regular text-text-secondary">Five stories, one chart, zero noise. 210,000 readers already.</p>
      {sent ? (
        <Button variant="ghost" className="mt-5 w-fit" leadingIcon={RiRefreshLine} onClick={() => { setSent(false); setEmail(""); }}>Use another address</Button>
      ) : (
        <form
          className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-end"
          onSubmit={(e) => {
            e.preventDefault();
            if (email.includes("@")) setSent(true);
          }}
        >
          <Input aria-label="Email address" type="email" placeholder="you@example.com" value={email} onChange={setEmail} className="flex-1" isRequired />
          <Button type="submit" variant="primary">Subscribe</Button>
        </form>
      )}
    </FxCard>
  );
}

/* 37 · Catch-up deck. Swipe-style stack: the top card flies off on an arc,
   the next two rise into place on a spring (overlapping action). */
const DECK = [
  ["Night trains return to six routes", "Travel", "bg-status-blue-background"],
  ["Rate pause: your mortgage, explained", "Money", "bg-status-lime-background"],
  ["The aurora comes south tonight", "Science", "bg-status-purple-background"],
  ["Coral wins fashion week", "Style", "bg-status-orange-background"],
  ["Nordvik reach the final", "Sport", "bg-status-rose-background"],
] as const;

export function CatchUpDeck() {
  const [top, setTop] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const left = DECK.length - top;
  const next = () => {
    if (leaving || left === 0) return;
    setLeaving(true);
    setTimeout(() => { setTop((t) => t + 1); setLeaving(false); }, 440);
  };
  return (
    <FxCard label="Catch up" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <Kicker>Catch up · {Math.max(0, left)} left</Kicker>
        {top > 0 ? <button type="button" onClick={() => setTop(0)} className={cx("cursor-pointer rounded-md text-caption-1-semibold text-accent-500", FOCUS)}>Restart</button> : null}
      </div>
      <div className="relative mt-4 h-48">
        {left === 0 ? (
          <div className="fx-pop grid h-full place-items-center rounded-2xl border border-dashed border-border-button-default text-center">
            <p className="text-body-semibold text-text-primary">That’s the lot.<span className="block text-caption-1-medium text-text-tertiary">Back at 12:00 with more.</span></p>
          </div>
        ) : (
          DECK.slice(top, top + 3).map(([title, desk, bg], k) => (
            <div
              key={title}
              className="nw-deck-card absolute inset-x-0 top-0 isolate flex h-40 flex-col justify-between overflow-hidden rounded-2xl border border-border-button-default bg-background-primary-default p-4"
              data-leaving={k === 0 && leaving}
              style={{ zIndex: 3 - k, transform: `translateY(${k * 12}px) scale(${1 - k * 0.05})`, opacity: k === 2 ? 0.6 : 1 }}
              aria-hidden={k > 0}
            >
              <span className={cx("absolute inset-0 -z-10", bg)} aria-hidden />
              <Kicker tone="text-text-secondary">{desk}</Kicker>
              <p className="text-title-3-semibold text-text-primary">{title}</p>
            </div>
          ))
        )}
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" className="flex-1" onClick={next} disabled={left === 0}>Skip</Button>
        <Button variant="primary" className="flex-1" onClick={next} disabled={left === 0}>Read later</Button>
      </div>
    </FxCard>
  );
}

/* 38 · On this day. The year marker hops between dots on an arc
   (squash on take-off and landing), and the entry slides in pose to pose. */
const HISTORY = [
  ["1967", "First human heart transplant is performed in Cape Town."],
  ["1992", "The first SMS is sent: “Merry Christmas”."],
  ["2009", "A climate summit opens with 192 nations at the table."],
  ["2021", "The James Webb telescope is cleared for launch."],
] as const;

export function OnThisDay() {
  const [i, setI] = useState(1);
  const [moving, setMoving] = useState(false);
  const pick = (k: number) => {
    setI(k);
    setMoving(true);
    setTimeout(() => setMoving(false), 560);
  };
  return (
    <FxCard label="On this day" className="flex flex-col p-5">
      <Kicker>On this day · 3 December</Kicker>
      <div className="relative mt-6 h-10">
        <div className="absolute inset-x-3 top-1/2 h-px bg-separator-border" aria-hidden />
        <span className="nw-hopper absolute top-1/2 -ms-2 -mt-2 size-4" style={{ insetInlineStart: `calc(0.75rem + ${(i / (HISTORY.length - 1)) * 100}% - ${(i / (HISTORY.length - 1)) * 1.5}rem)` }} data-moving={moving} aria-hidden>
          <span className="block size-4 rounded-full bg-accent-500 ring-4 ring-accent-500/20" />
        </span>
        <div className="absolute inset-x-0 top-full mt-1 flex justify-between">
          {HISTORY.map(([year], k) => (
            <button key={year} type="button" onClick={() => pick(k)} aria-pressed={k === i} className={cx("cursor-pointer rounded-md px-1 text-caption-1-semibold tabular-nums transition-colors", k === i ? "text-accent-500" : "text-text-tertiary hover:text-text-primary", FOCUS)}>
              {year}
            </button>
          ))}
        </div>
      </div>
      <div key={i} className="nw-pose mt-8">
        <p className="text-display-4-semibold text-text-primary tabular-nums">{HISTORY[i][0]}</p>
        <p className="mt-1 text-body-regular text-text-secondary text-pretty">{HISTORY[i][1]}</p>
      </div>
    </FxCard>
  );
}

/* 39 · All caught up. The empty state is a reward: the check drops in,
   squashes on landing, then the tick draws. */
export function CaughtUp() {
  return (
    <FxCard label="All caught up" className="flex flex-col items-center p-6 text-center">
      <span className="nw-done grid size-16 place-items-center rounded-full bg-status-lime-background text-status-lime-text">
        <svg viewBox="0 0 24 24" className="size-8" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="nw-done-mark" /></svg>
      </span>
      <h3 className="mt-4 text-title-3-semibold text-text-primary">You’re all caught up</h3>
      <p className="mt-1 max-w-xs text-body-regular text-text-secondary">You’ve read every story since 07:00. The next briefing lands at 12:00.</p>
      <div className="mt-4 flex gap-2">
        <Button variant="secondary" size="small">Browse the archive</Button>
        <SaveButton label="Remind me at noon" />
      </div>
    </FxCard>
  );
}

/* 40 · Offline + loading. The two states nobody designs: a skeleton that
   matches the real layout, and saved stories that still work offline. */
export function OfflineSaved() {
  const [state, setState] = useState<"offline" | "loading">("offline");
  return (
    <FxCard label="Offline and loading states" className="flex flex-col p-5">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-status-yellow-background px-2 py-0.5 text-caption-1-semibold text-status-yellow-text">
          <RiWifiOffLine className="size-3.5" aria-hidden />
          {state === "offline" ? "You’re offline" : "Reconnecting…"}
        </span>
        <IconButton
          icon={state === "offline" ? RiRefreshLine : RiCloseLine}
          size="small"
          aria-label={state === "offline" ? "Try again" : "Cancel"}
          onClick={() => setState((s) => (s === "offline" ? "loading" : "offline"))}
        />
      </div>
      {state === "loading" ? (
        <div className="mt-4 grid gap-3" aria-busy="true" aria-label="Loading stories">
          {[0, 1, 2].map((k) => (
            <div key={k} className="flex gap-3">
              <div className="nw-skel size-14 shrink-0 rounded-xl" />
              <div className="flex-1 space-y-2 py-1">
                <div className="nw-skel h-3 w-11/12 rounded" />
                <div className="nw-skel h-3 w-2/3 rounded" />
                <div className="nw-skel h-2.5 w-1/3 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <p className="mt-4 text-body-medium text-text-secondary">3 saved stories are ready to read without a connection.</p>
          <ul className="fx-stagger mt-3 grid gap-2">
            {[["parliament", "Housing bill: what’s in it"], ["glacier", "The ice is thinning faster"], ["museum", "Colour, at full volume"]].map(([slug, title], k) => (
              <li key={slug} style={vars({ "--i": k })} className="flex items-center gap-3">
                <Media slug={slug} ratio="1 / 1" className="w-14 shrink-0 rounded-xl" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-body-semibold text-text-primary">{title}</span>
                  <span className="block text-caption-1-medium text-status-lime-text">Downloaded</span>
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </FxCard>
  );
}
