"use client";

import { useEffect, useRef, useState } from "react";
import { RiArrowLeftSLine } from "@/components/foundations/icons/remix/RiArrowLeftSLine";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiArrowUpLine } from "@/components/foundations/icons/remix/RiArrowUpLine";
import { RiBarChart2Line } from "@/components/foundations/icons/remix/RiBarChart2Line";
import { RiBookmarkFill } from "@/components/foundations/icons/remix/RiBookmarkFill";
import { RiBookmarkLine } from "@/components/foundations/icons/remix/RiBookmarkLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiMapPin2Fill } from "@/components/foundations/icons/remix/RiMapPin2Fill";
import { RiMore2Fill } from "@/components/foundations/icons/remix/RiMore2Fill";
import { RiPushpin2Fill } from "@/components/foundations/icons/remix/RiPushpin2Fill";
import { RiRepeat2Line } from "@/components/foundations/icons/remix/RiRepeat2Line";
import { RiShareForwardLine } from "@/components/foundations/icons/remix/RiShareForwardLine";
import { RiUser3Line } from "@/components/foundations/icons/remix/RiUser3Line";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  FOCUS,
  Face,
  FollowButton,
  FxCard,
  IconAct,
  LikeButton,
  Media,
  PEOPLE,
  Shot,
  Verified,
  Who,
  compact,
  img,
  vars,
  type PersonKey,
} from "@/components/application/social/sc-kit";
import { Img } from "@/components/foundations/image/img";

/** Bookmark toggle with the same squash as the like. */
function SaveToggle({ light }: { light?: boolean }) {
  const [on, setOn] = useState(false);
  const Icon = on ? RiBookmarkFill : RiBookmarkLine;
  return (
    <button type="button" aria-pressed={on} aria-label={on ? "Remove from saved" : "Save"} onClick={() => setOn((v) => !v)} className={cx("sc-like cursor-pointer rounded-full", light ? "text-text-white" : "text-foreground-icon-secondary hover:text-text-primary", FOCUS)}>
      <Icon key={String(on)} className="sc-heart size-6" aria-hidden />
    </button>
  );
}

/** The action row under every photo post. */
function Actions({ likes, comments, light }: { likes: number; comments?: number; light?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <LikeButton count={likes} light={light} />
      <span className={cx("inline-flex items-center gap-1.5 text-body-2-semibold", light ? "text-text-white" : "text-foreground-icon-secondary")}>
        <RiChat3Line className="size-6" aria-hidden />
        {comments !== undefined ? <span className="tabular-nums">{compact(comments)}</span> : null}
      </span>
      <RiShareForwardLine className={cx("size-6", light ? "text-text-white" : "text-foreground-icon-secondary")} aria-label="Share" />
      <span className="ms-auto"><SaveToggle light={light} /></span>
    </div>
  );
}

/* 17 · Classic photo post, 4:5. Double-tap the photo: the big heart lands at
   3× with a squash, holds, and floats away — exaggeration. */
export function PhotoPost() {
  const [burst, setBurst] = useState(0);
  return (
    <FxCard label="Photo post" className="flex flex-col">
      <div className="flex items-center justify-between p-3 ps-4">
        <Who who="zara" meta="Lisbon" ring verified />
        <IconAct icon={RiMore2Fill} label="More" />
      </div>
      <button type="button" aria-label="Double-tap to like" onDoubleClick={() => setBurst((b) => b + 1)} className={cx("relative block aspect-[4/5] w-full cursor-pointer overflow-hidden", FOCUS)}>
        <Shot slug="latte" alt="Latte art and a croissant on a marble table" />
        {burst ? (
          <span key={burst} className="sc-bigheart absolute inset-0 m-auto grid size-28 place-items-center text-text-white drop-shadow-lg" aria-hidden>
            <RiHeart3Fill className="size-28" />
          </span>
        ) : null}
        <span className="fx-glass absolute end-3 top-3 rounded-full px-2 py-0.5 text-caption-2-semibold text-text-white">Double-tap</span>
      </button>
      <div className="flex flex-col gap-2 p-4">
        <Actions likes={2841} comments={96} />
        <p className="text-body-2-regular text-text-primary"><span className="text-body-2-semibold">zarabell</span> Sunday is for slow coffee and flaky things ☕🥐</p>
        <p className="text-caption-1-medium text-text-tertiary">View all 96 comments · 2h</p>
      </div>
    </FxCard>
  );
}

/* 18 · Carousel post, 1:1. Slides travel on an ease-out; the dots stretch into
   a pill for the active slide — squash & stretch on the indicator. */
const SLIDES = ["tokyo-neon", "beach-aerial", "hike-ridge", "santorini"] as const;

export function CarouselPost() {
  const [i, setI] = useState(0);
  return (
    <FxCard label="Carousel post" className="flex flex-col">
      <div className="flex items-center justify-between p-3 ps-4">
        <Who who="kenji" meta="4 cities in 4 weeks" />
        <span className="rounded-full bg-background-secondary-default px-2 py-0.5 text-caption-1-semibold text-text-secondary tabular-nums">{i + 1}/{SLIDES.length}</span>
      </div>
      <div className="relative aspect-square overflow-hidden">
        <div className="sc-track flex h-full" style={{ transform: `translateX(-${i * 100}%)` }}>
          {SLIDES.map((s) => (
            <div key={s} className="relative h-full w-full shrink-0"><Shot slug={s} /></div>
          ))}
        </div>
        {i > 0 ? <IconAct icon={RiArrowLeftSLine} label="Previous" light className="absolute start-3 top-1/2 -translate-y-1/2" onClick={() => setI(i - 1)} /> : null}
        {i < SLIDES.length - 1 ? <IconAct icon={RiArrowRightSLine} label="Next" light className="absolute end-3 top-1/2 -translate-y-1/2" onClick={() => setI(i + 1)} /> : null}
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div className="flex justify-center gap-1.5">
          {SLIDES.map((s, k) => (
            <span key={s} className={cx("h-1.5 rounded-full transition-all duration-300 [transition-timing-function:var(--fx-spring)]", k === i ? "w-5 bg-accent-500" : "w-1.5 bg-separator-border")} />
          ))}
        </div>
        <Actions likes={12930} comments={340} />
      </div>
    </FxCard>
  );
}

/* 19 · Text post, the micro-blog. No photo, so the type does the work, and
   the repost icon spins a half-turn when pressed (arcs). */
export function TextPost() {
  const [rp, setRp] = useState(false);
  return (
    <FxCard label="Text post" className="flex flex-col gap-3 p-5">
      <div className="flex items-start justify-between">
        <Who who="amara" meta="14m" verified />
        <IconAct icon={RiMore2Fill} label="More" />
      </div>
      <p className="text-title-3-regular text-pretty text-text-primary">
        Hot take: the best design reviews end with fewer components than they started with. Delete more. Ship calmer.
      </p>
      <div className="flex items-center gap-6 border-t border-separator-border pt-3">
        <span className="inline-flex items-center gap-1.5 text-body-2-semibold text-foreground-icon-secondary"><RiChat3Line className="size-5" aria-hidden />48</span>
        <button type="button" aria-pressed={rp} onClick={() => setRp((v) => !v)} className={cx("inline-flex cursor-pointer items-center gap-1.5 rounded-full text-body-2-semibold", rp ? "text-status-lime-text" : "text-foreground-icon-secondary", FOCUS)}>
          <RiRepeat2Line className={cx("size-5 transition-transform duration-500 [transition-timing-function:var(--fx-spring)]", rp && "rotate-180")} aria-hidden />
          <span className="tabular-nums">{rp ? 213 : 212}</span>
        </button>
        <LikeButton count={1840} size="sm" />
        <span className="ms-auto inline-flex items-center gap-1 text-caption-1-medium text-text-tertiary"><RiBarChart2Line className="size-4" aria-hidden />48K</span>
      </div>
    </FxCard>
  );
}

/* 20 · Thread. Connector lines draw down after each reply lands — follow-
   through tying the conversation together. */
const THREAD: { who: PersonKey; text: string; t: string }[] = [
  { who: "leo", text: "What's one tool you couldn't design without anymore?", t: "1h" },
  { who: "zara", text: "A physical sketchbook. Nothing beats thinking with a pen.", t: "48m" },
  { who: "kenji", text: "Honestly? A good old-fashioned timer. Focus is the tool.", t: "31m" },
];

export function ThreadCard() {
  return (
    <FxCard label="Thread" className="flex flex-col p-5">
      <ul className="flex flex-col">
        {THREAD.map((m, i) => (
          <li key={m.who} className="flex gap-3">
            <div className="flex flex-col items-center">
              <Face who={m.who} size="size-9" />
              {i < THREAD.length - 1 ? <span className="sc-thread my-1 w-0.5 flex-1 rounded-full bg-separator-border" style={vars({ "--i": i })} /> : null}
            </div>
            <div className={cx("min-w-0 flex-1", i < THREAD.length - 1 && "pb-4")}>
              <p className="text-body-2-semibold text-text-primary">{PEOPLE[m.who].name} <span className="text-caption-1-medium text-text-tertiary">· {m.t}</span></p>
              <p className="mt-0.5 text-body-2-regular text-text-primary">{m.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className={cx("mt-3 ms-12 cursor-pointer self-start rounded-md text-body-2-semibold text-accent-500", FOCUS)}>Show 24 more replies</button>
    </FxCard>
  );
}

/* 21 · Poll. Bars grow with a spring after you vote and overshoot — follow-
   through — then your choice is the only filled one. */
const POLL = [
  ["Mountains", 42],
  ["Beach", 31],
  ["City break", 19],
  ["Stay home", 8],
] as const;

export function PollPost() {
  const [vote, setVote] = useState<number | null>(null);
  return (
    <FxCard label="Poll" className="flex flex-col gap-4 p-5">
      <Who who="leo" meta="Poll · 2,104 votes" />
      <p className="text-headline-semibold text-text-primary">Summer trip — where are we going? 🧳</p>
      <ul className="flex flex-col gap-2" data-play={vote !== null ? "" : undefined}>
        {POLL.map(([label, pct], i) => (
          <li key={label}>
            <button
              type="button"
              disabled={vote !== null}
              onClick={() => setVote(i)}
              className={cx("relative flex h-11 w-full cursor-pointer items-center overflow-hidden rounded-xl border px-3.5 text-start disabled:cursor-default", vote === null ? "border-border-button-default hover:border-border-button-hover" : "border-transparent", FOCUS)}
            >
              {vote !== null ? (
                <span className={cx("fx-bar absolute inset-y-0 start-0", vote === i ? "bg-status-blue-background" : "bg-background-secondary-default")} style={vars({ width: `${pct}%`, "--i": i })} />
              ) : null}
              <span className={cx("relative flex-1 text-body-2-semibold", vote === i ? "text-text-primary" : "text-text-secondary")}>{label}{vote === i ? " ✓" : ""}</span>
              {vote !== null ? <span className="relative text-body-2-semibold text-text-primary tabular-nums">{pct}%</span> : null}
            </button>
          </li>
        ))}
      </ul>
      <p className="text-caption-1-medium text-text-tertiary">{vote === null ? "Ends in 6 hours" : "Thanks for voting · Ends in 6 hours"}</p>
    </FxCard>
  );
}

/* 22 · Reel, 9:16. The sound disc spins while it plays — secondary action —
   and the hearts on the right drift up along a curve when you like it. */
export function ReelPost() {
  const [playing, setPlaying] = useState(true);
  return (
    <FxCard label="Reel" className="relative aspect-[9/16] max-h-[40rem]">
      <Shot slug="reel-dancer" />
      <div className="sc-scrim-story absolute inset-0" />
      <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((p) => !p)} className={cx("absolute inset-0 cursor-pointer", FOCUS)} />
      <div className="pointer-events-none absolute start-4 top-4 flex items-center gap-2">
        <span className="text-headline-semibold text-text-white">Reels</span>
      </div>
      <div className="absolute bottom-24 end-3 flex flex-col items-center gap-5">
        <LikeButton count={88400} light className="flex-col !gap-0.5" />
        <span className="flex flex-col items-center text-caption-1-semibold text-text-white"><RiChat3Line className="size-7" aria-hidden />1.2K</span>
        <span className="flex flex-col items-center text-caption-1-semibold text-text-white"><RiShareForwardLine className="size-7" aria-hidden />Share</span>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end gap-3 p-4">
        <div className="min-w-0 flex-1">
          <span className="pointer-events-auto"><Who who="leo" light size="size-8" /></span>
          <p className="mt-2 text-body-2-regular text-text-white">Golden hour practice. Day 41 of learning to fly 🕺</p>
          <p className="mt-1 truncate text-caption-1-medium text-text-white/80">♪ Night Drive — Neon Hours</p>
        </div>
        <span className="sc-spin grid size-10 shrink-0 place-items-center rounded-full bg-text-primary ring-4 ring-text-white/20" data-paused={!playing}>
          <Img src={PEOPLE.kenji.src} alt="" className="size-5 rounded-full object-cover" />
        </span>
      </div>
      {!playing ? <span className="pointer-events-none absolute inset-0 m-auto grid size-16 place-items-center rounded-full fx-glass fx-pop text-title-2-semibold text-text-white">▶</span> : null}
    </FxCard>
  );
}

/* 23 · Location post with a map pin. The pin drops, squashes and settles while
   its shadow spreads under it — squash & stretch. */
export function LocationPost() {
  return (
    <FxCard label="Location post" className="flex flex-col">
      <div className="relative aspect-[3/2]">
        <Shot slug="santorini" />
        <div className="fx-scrim-b absolute inset-0" />
        <div className="absolute start-1/2 top-[38%] -translate-x-1/2">
          <span className="sc-pin block text-text-white drop-shadow-lg"><RiMapPin2Fill className="size-12 text-status-rose-text" aria-hidden /></span>
          <span className="sc-pin-shadow mx-auto -mt-1 block h-2 w-6 rounded-full bg-text-primary/40 blur-[2px]" aria-hidden />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-title-3-semibold text-text-white">Oia, Santorini</p>
          <p className="text-caption-1-medium text-text-white/80">1,284 posts · 3 friends checked in</p>
        </div>
      </div>
      <div className="flex items-center gap-3 p-4">
        <Who who="amara" meta="checked in" size="size-8" />
        <span className="ms-auto"><LikeButton count={640} size="sm" /></span>
      </div>
    </FxCard>
  );
}

/* 24 · Tagged photo. Tags appear one by one on hover or tap — staging, so
   the photo reads first and the names second. */
const TAGS = [
  { who: "zara" as PersonKey, x: 22, y: 40 },
  { who: "leo" as PersonKey, x: 52, y: 30 },
  { who: "kenji" as PersonKey, x: 76, y: 48 },
];

export function TaggedPhoto() {
  const [on, setOn] = useState(false);
  return (
    <FxCard label="Tagged photo" className="flex flex-col">
      <div className={cx("relative aspect-[4/5]", on && "sc-tags-on")}>
        <Shot slug="friends-selfie" />
        {TAGS.map((t, i) => (
          <span key={t.who} className="sc-tag absolute -translate-x-1/2 rounded-lg bg-text-primary/80 px-2 py-1 text-caption-1-semibold text-background-primary-default backdrop-blur" style={{ ...vars({ "--i": i }), left: `${t.x}%`, top: `${t.y}%` }}>
            @{PEOPLE[t.who].handle}
          </span>
        ))}
        <IconAct icon={RiUser3Line} label={on ? "Hide tags" : "Show tags"} light pressed={on} onClick={() => setOn((v) => !v)} className="absolute bottom-3 start-3" />
      </div>
      <div className="p-4"><Actions likes={4210} comments={77} /></div>
    </FxCard>
  );
}

/* 25 · Panorama, 21:9. The wide frame drifts edge to edge on a slow in /
   slow out loop and pauses under the pointer. */
export function PanoramaPost() {
  return (
    <FxCard label="Panorama post" className="relative aspect-[21/9] min-h-56">
      <div className="absolute inset-0 overflow-hidden">
        <Img src={img("golden-field")} alt="Friends jumping in a golden field" className="sc-pan h-full object-cover" />
      </div>
      <div className="fx-scrim-s absolute inset-0" />
      <div className="relative flex h-full flex-col justify-between p-5 sm:p-8">
        <Chip color="soft" variant="caption" className="self-start">Panorama · drag to look</Chip>
        <div className="max-w-sm">
          <Who who="maya" light verified />
          <p className="mt-3 text-title-2-semibold text-text-white">Last light of the summer, with the people who matter.</p>
          <div className="mt-3"><LikeButton count={23100} light /></div>
        </div>
      </div>
    </FxCard>
  );
}

/* 26 · Before / after. A drag handle wipes between two grades; the handle
   squashes when grabbed. */
export function BeforeAfter() {
  const [x, setX] = useState(50);
  return (
    <FxCard label="Before and after" className="flex flex-col">
      <div className="relative aspect-[4/5] select-none">
        <Shot slug="portrait-grade" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }}>
          <Img src={img("portrait-grade")} alt="" className="fx-photo" style={{ filter: "grayscale(1) contrast(1.15)" }} />
        </div>
        <span className="fx-glass absolute start-3 top-3 rounded-full px-2 py-0.5 text-caption-2-semibold text-text-white">Before</span>
        <span className="fx-glass absolute end-3 top-3 rounded-full px-2 py-0.5 text-caption-2-semibold text-text-white">After</span>
        <span className="pointer-events-none absolute inset-y-0 w-0.5 bg-text-white" style={{ left: `${x}%` }} />
        <span className="pointer-events-none absolute top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-text-white text-text-primary shadow-lg" style={{ left: `${x}%` }} aria-hidden>⇆</span>
        <input type="range" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Compare before and after" className="absolute inset-0 cursor-ew-resize opacity-0" />
      </div>
      <div className="flex items-center justify-between p-4">
        <Who who="kenji" meta="Preset: Lisbon Film" size="size-8" />
        <FollowButton small />
      </div>
    </FxCard>
  );
}

/* 27 · Pinned post. The pin swings on its head when hovered — follow-through. */
export function PinnedPost() {
  return (
    <FxCard label="Pinned post" className="flex gap-4 p-4">
      <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-2xl">
        <Shot slug="vintage-car" />
      </div>
      <div className="flex min-w-0 flex-col">
        <p className="flex items-center gap-1 text-caption-1-semibold text-text-tertiary"><RiPushpin2Fill className="fx-wiggle size-3.5 text-accent-500" aria-hidden />Pinned</p>
        <p className="mt-1 line-clamp-2 text-body-semibold text-text-primary">The mint convertible road trip — full guide, every stop, every coffee.</p>
        <p className="mt-auto flex items-center gap-3 pt-2 text-caption-1-medium text-text-tertiary">
          <span className="inline-flex items-center gap-1"><RiHeart3Fill className="size-3.5 text-status-rose-text" aria-hidden />18.2K</span>
          <span>412 comments</span>
        </p>
      </div>
    </FxCard>
  );
}

/* 28 · Masonry board. Pins stagger in column by column — overlapping action —
   and each lifts on hover with a save chip. */
const PINS = [
  ["pin-ceramics", "3/4"],
  ["pin-pastry", "1/1"],
  ["pin-outfit", "2/3"],
  ["pin-plants", "4/5"],
  ["sunflowers", "4/5"],
  ["latte", "1/1"],
] as const;

export function MasonryBoard() {
  return (
    <FxCard label="Inspiration board" className="flex flex-col gap-3 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-headline-semibold text-text-primary">Slow Sunday</p>
          <p className="text-caption-1-medium text-text-tertiary">42 pins · by Maya</p>
        </div>
        <FollowButton small />
      </div>
      <div className="fx-stagger columns-2 gap-2 sm:columns-3 [&>*]:mb-2">
        {PINS.map(([slug, ratio], i) => (
          <div key={slug} style={vars({ "--i": i })} className="group/pin relative break-inside-avoid overflow-hidden rounded-xl">
            <Media slug={slug} ratio={ratio} />
            <span className="absolute end-2 top-2 rounded-full bg-status-rose-text px-2.5 py-1 text-caption-2-bold text-text-white opacity-0 transition-[opacity,transform] duration-200 group-hover/pin:opacity-100 translate-y-1 group-hover/pin:translate-y-0">Save</span>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 29 · Quote repost. The quoted post sits inset, smaller and quieter —
   staging the commentary first. */
export function QuoteRepost() {
  return (
    <FxCard label="Quote post" className="flex flex-col gap-3 p-5">
      <Who who="john" meta="3h" />
      <p className="text-body-regular text-text-primary">This is exactly the energy I needed on a Monday 😂 Who else has a beach dog?</p>
      <div className="flex gap-3 overflow-hidden rounded-2xl border border-border-button-default p-3">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-xl"><Shot slug="corgi" /></div>
        <div className="min-w-0">
          <p className="flex items-center gap-1 text-caption-1-semibold text-text-primary"><Face who="kianna" size="size-4" /> Kianna Vaccaro <Verified className="size-3.5" /></p>
          <p className="mt-1 line-clamp-3 text-caption-1-regular text-text-secondary">Biscuit has discovered sunglasses and will not be taking questions at this time. 🕶️🐶</p>
        </div>
      </div>
      <div className="flex items-center gap-5">
        <LikeButton count={302} size="sm" />
        <span className="inline-flex items-center gap-1.5 text-caption-1-semibold text-foreground-icon-secondary"><RiRepeat2Line className="size-4" aria-hidden />41</span>
      </div>
    </FxCard>
  );
}

/* 30 · New posts pill. The pill dips, drops and squashes into place —
   anticipation — then tapping it scrolls the stale feed away. */
export function NewPostsPill() {
  const [count, setCount] = useState(0);
  const [fresh, setFresh] = useState(false);
  useEffect(() => {
    if (count) return;
    const t = setTimeout(() => setCount(5), 1400);
    return () => clearTimeout(t);
  }, [count]);
  return (
    <FxCard label="New posts" className="relative flex flex-col gap-2 overflow-hidden bg-background-secondary-default p-3">
      {count && !fresh ? (
        <button type="button" onClick={() => setFresh(true)} className={cx("sc-newpill absolute inset-x-0 top-3 z-10 mx-auto flex w-max cursor-pointer items-center gap-2 rounded-full bg-button-primary py-1.5 ps-1.5 pe-3.5 text-body-2-semibold text-text-white shadow-lg", FOCUS)}>
          <span className="flex -space-x-2">
            {(["zara", "leo", "amara"] as PersonKey[]).map((w) => <Face key={w} who={w} size="size-6" className="ring-2 ring-accent-500" />)}
          </span>
          <RiArrowUpLine className="size-4" aria-hidden />
          {count} new posts
        </button>
      ) : null}
      {(fresh ? ["zara", "leo", "amara"] : ["michael", "aspen", "maria"]).map((w, i) => (
        <div key={`${fresh}-${w}`} className={cx("flex items-center gap-2.5 rounded-2xl bg-background-primary-default p-2.5", fresh && "sc-bubble sc-bubble--now")} style={vars({ "--from": "50% 0%", animationDelay: `${i * 90}ms` })}>
          <Face who={w as PersonKey} size="size-8" />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <p className="text-body-2-semibold text-text-primary">{PEOPLE[w as PersonKey].name}</p>
            <span className="block h-1.5 w-full rounded-full bg-background-tertiary-default" aria-hidden />
          </div>
        </div>
      ))}
      {fresh ? <button type="button" onClick={() => { setFresh(false); setCount(0); }} className={cx("cursor-pointer self-center rounded-md text-caption-1-semibold text-text-tertiary", FOCUS)}>Replay</button> : null}
    </FxCard>
  );
}

/* 31 · Link preview post. An article unfurl: the arrow pulls back before it
   goes (anticipation). */
export function LinkPreviewPost() {
  return (
    <FxCard label="Link post" className="flex flex-col gap-3 p-5">
      <Who who="michael" meta="Shared a link" />
      <p className="text-body-regular text-text-primary">The best piece I&apos;ve read on remote rituals this year. The bit on &quot;closing the laptop like a door&quot; 👌</p>
      <a href="#" onClick={(e) => e.preventDefault()} className={cx("fx-cta group/link overflow-hidden rounded-2xl border border-border-button-default transition-colors hover:border-border-button-hover", FOCUS)}>
        <Media slug="desk-plants" ratio="1.91/1" />
        <div className="flex items-center gap-3 p-3.5">
          <div className="min-w-0 flex-1">
            <p className="text-caption-1-medium text-text-tertiary">slowwork.co</p>
            <p className="truncate text-body-semibold text-text-primary">Rituals for a calmer remote week</p>
          </div>
          <RiArrowRightSLine className="fx-cta-arrow size-5 text-foreground-icon-tertiary" aria-hidden />
        </div>
      </a>
    </FxCard>
  );
}

/* 32 · Memory, "on this day". The old photo rotates into place like a print
   tossed on a table — arcs + slow out. */
export function MemoryPost() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <FxCard label="Memory" className="relative flex flex-col items-center gap-4 overflow-hidden p-6 text-center">
      <p className="text-caption-1-semibold uppercase tracking-wider text-accent-500">On this day · 3 years ago</p>
      <div ref={ref} className="relative h-44 w-full max-w-64">
        {["sunflowers", "brunch", "road-trip"].map((s, i) => (
          <div key={s} className="sc-pop absolute inset-0 m-auto aspect-square w-40 overflow-hidden rounded-xl border-4 border-background-primary-default shadow-lg" style={{ ...vars({ "--i": i }), rotate: `${(i - 1) * 9}deg`, translate: `${(i - 1) * 34}px ${i === 1 ? -6 : 4}px`, zIndex: i === 1 ? 2 : 1 }}>
            <Shot slug={s} />
          </div>
        ))}
      </div>
      <p className="text-headline-semibold text-text-primary">Your first road trip with Leo & Zara</p>
      <div className="flex gap-2">
        <FollowButton small label="Share memory" />
      </div>
    </FxCard>
  );
}
