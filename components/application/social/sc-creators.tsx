"use client";

import { useEffect, useState } from "react";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiEyeLine } from "@/components/foundations/icons/remix/RiEyeLine";
import { RiGift2Line } from "@/components/foundations/icons/remix/RiGift2Line";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiMagicLine } from "@/components/foundations/icons/remix/RiMagicLine";
import { RiMicLine } from "@/components/foundations/icons/remix/RiMicLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiSendPlane2Fill } from "@/components/foundations/icons/remix/RiSendPlane2Fill";
import { RiShoppingBag3Line } from "@/components/foundations/icons/remix/RiShoppingBag3Line";
import { RiSparkling2Fill } from "@/components/foundations/icons/remix/RiSparkling2Fill";
import { RiUserVoiceLine } from "@/components/foundations/icons/remix/RiUserVoiceLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  CountUp,
  FOCUS,
  Face,
  FollowButton,
  FxCard,
  IconAct,
  PEOPLE,
  Shot,
  Spark,
  Stat,
  Who,
  compact,
  vars,
  type PersonKey,
} from "@/components/application/social/sc-kit";
import { Img } from "@/components/foundations/image/img";

/** Red "Live" pill with a breathing dot. */
function LivePill({ viewers }: { viewers?: number }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="inline-flex items-center gap-1.5 rounded-md bg-text-error-primary px-2 py-0.5 text-caption-1-bold uppercase tracking-wider text-text-white">
        <span className="sc-live-dot" aria-hidden />Live
      </span>
      {viewers !== undefined ? (
        <span className="fx-glass inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-caption-1-semibold text-text-white tabular-nums"><RiEyeLine className="size-3.5" aria-hidden />{compact(viewers)}</span>
      ) : null}
    </span>
  );
}

/* 48 · Stories tray. Unseen rings turn slowly — secondary action — and a
   tapped ring goes flat and grey: the state changed, not the layout. */
const TRAY: PersonKey[] = ["maya", "zara", "leo", "kenji", "amara", "kianna", "michael"];

export function StoriesTray() {
  const [seen, setSeen] = useState<string[]>(["michael"]);
  return (
    <FxCard label="Stories" className="p-4" lift={false}>
      <ul className="-mx-4 flex gap-3 overflow-x-auto px-4 [scrollbar-width:none]">
        <li className="flex w-[4.5rem] shrink-0 flex-col items-center gap-1.5">
          <span className="relative grid size-[4.25rem] place-items-center rounded-full border-2 border-dashed border-border-button-default">
            <Face who="ann" size="size-14" />
            <span className="absolute -bottom-0.5 -end-0.5 grid size-6 place-items-center rounded-full bg-accent-500 text-body-bold text-text-white ring-2 ring-background-primary-default">+</span>
          </span>
          <span className="text-caption-2-semibold text-text-secondary">Your story</span>
        </li>
        {TRAY.map((w, i) => {
          const isSeen = seen.includes(w);
          return (
            <li key={w} className="sc-pop flex w-[4.5rem] shrink-0 flex-col items-center gap-1.5" style={vars({ "--i": i })}>
              <button type="button" onClick={() => setSeen((s) => (isSeen ? s.filter((x) => x !== w) : [...s, w]))} aria-label={`${PEOPLE[w].name}'s story${isSeen ? ", seen" : ""}`} className={cx("sc-ring inline-flex cursor-pointer rounded-full p-[3px] transition-transform active:scale-90", isSeen ? "sc-ring--seen" : "sc-ring--spin", FOCUS)}>
                <Img src={PEOPLE[w].src} alt="" className="size-[3.75rem] rounded-full object-cover ring-[3px] ring-background-primary-default" />
              </button>
              <span className={cx("w-full truncate text-center text-caption-2-semibold", isSeen ? "text-text-tertiary" : "text-text-primary")}>{PEOPLE[w].handle}</span>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 49 · Story viewer, 9:16. Segments fill linearly at reading speed — timing —
   hold to pause, tap the edges to jump. */
const STORY = ["story-surf", "beach-aerial", "hike-ridge"] as const;

export function StoryViewer() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  return (
    <FxCard label="Story viewer" className="relative aspect-[9/16] max-h-[40rem] select-none">
      {STORY.map((s, k) => (
        <div key={s} className={cx("fx-look absolute inset-0")} data-active={k === i}><Shot slug={s} /></div>
      ))}
      <div className="sc-scrim-story absolute inset-0" />
      <div className="absolute inset-x-3 top-3 flex gap-1">
        {STORY.map((s, k) => (
          <span key={s} className="h-[3px] flex-1 overflow-hidden rounded-full bg-text-white/35">
            <span
              key={`${k}-${i}`}
              className="sc-seg block h-full bg-text-white"
              data-state={k < i ? "done" : k === i ? "active" : "idle"}
              data-paused={paused}
              onAnimationEnd={() => setI((x) => (x + 1) % STORY.length)}
            />
          </span>
        ))}
      </div>
      <div className="absolute inset-x-3 top-6 flex items-center justify-between">
        <Who who="zara" meta="2h" light size="size-8" />
        <span className="flex">
          <IconAct icon={paused ? RiPlayFill : RiPauseFill} label={paused ? "Play" : "Pause"} light className="!border-0 !bg-transparent" onClick={() => setPaused((p) => !p)} />
          <IconAct icon={RiCloseLine} label="Close" light className="!border-0 !bg-transparent" />
        </span>
      </div>
      <button type="button" aria-label="Previous" className="absolute bottom-20 start-0 top-20 w-1/3 cursor-pointer" onClick={() => setI((x) => Math.max(0, x - 1))} />
      <button type="button" aria-label="Next" className="absolute bottom-20 end-0 top-20 w-2/3 cursor-pointer" onClick={() => setI((x) => (x + 1) % STORY.length)} onPointerDown={() => setPaused(true)} onPointerUp={() => setPaused(false)} onPointerLeave={() => setPaused(false)} />
      <div className="absolute inset-x-3 bottom-3 flex items-center gap-2">
        <span className="flex h-11 flex-1 items-center rounded-full border border-text-white/50 px-4 text-body-2-regular text-text-white/80">Send message</span>
        <IconAct icon={RiHeart3Fill} label="Like story" light />
        <IconAct icon={RiSendPlane2Fill} label="Share" light />
      </div>
    </FxCard>
  );
}

/* 50 · Live stream. Hearts float up on sine arcs, comments land at the bottom
   of the overlay and push the older ones up — overlapping action. */
const LIVE_CHAT: [PersonKey, string][] = [
  ["zara", "that sauce 😍"],
  ["kenji", "what pan is that?"],
  ["amara", "hi from Porto!"],
  ["leo", "making this tonight"],
  ["kianna", "🔥🔥🔥"],
  ["john", "recipe in bio?"],
];

export function LiveStream() {
  const [n, setN] = useState(3);
  useEffect(() => {
    const t = setInterval(() => setN((x) => x + 1), 1800);
    return () => clearInterval(t);
  }, []);
  const shown = Array.from({ length: 3 }, (_, k) => LIVE_CHAT[(n - 3 + k) % LIVE_CHAT.length]);
  return (
    <FxCard label="Live stream" className="relative aspect-[16/9] min-h-80">
      <Shot slug="live-cooking" />
      <div className="sc-scrim-story absolute inset-0" />
      <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-3">
        <span className="fx-glass flex items-center gap-2 rounded-full py-1 ps-1 pe-3">
          <Face who="leo" size="size-8" />
          <span className="text-body-2-semibold text-text-white">leo.m</span>
          <FollowButton small light />
        </span>
        <LivePill viewers={12400 + n * 13} />
      </div>
      <ul className="absolute bottom-4 start-4 flex max-w-xs flex-col gap-1.5" aria-live="polite">
        {shown.map(([w, t], k) => (
          <li key={`${n}-${k}`} className={cx("flex items-center gap-2 rounded-full bg-text-primary/35 py-1 ps-1 pe-3 backdrop-blur", k === 2 && "sc-bubble sc-bubble--now")} style={vars({ "--from": "0% 100%", opacity: 0.55 + k * 0.22 })}>
            <Face who={w} size="size-6" />
            <span className="text-caption-1-semibold text-text-white">{PEOPLE[w].handle}</span>
            <span className="text-caption-1-regular text-text-white/90">{t}</span>
          </li>
        ))}
      </ul>
      <div className="pointer-events-none absolute bottom-4 end-4 h-60 w-16" aria-hidden>
        {[0, 1, 2, 3, 4].map((k) => (
          <span key={k} className="sc-floater text-title-2-regular" style={vars({ "--x": `${(k % 3) * 14}px`, "--d": `${2400 + k * 300}ms`, "--delay": `${k * 520}ms` })}>
            {["❤️", "💖", "🧡", "💜", "❤️"][k]}
          </span>
        ))}
      </div>
    </FxCard>
  );
}

/* 51 · Creator analytics. Bars rise with a spring and overshoot — follow-
   through — the best day is the only accent bar. */
const WEEK = [42, 58, 51, 88, 64, 72, 96];

export function CreatorAnalytics() {
  return (
    <FxCard label="Creator analytics" className="flex flex-col gap-4 p-5">
      {(play) => (
        <>
          <div className="flex items-center justify-between">
            <p className="text-headline-semibold text-text-primary">This week</p>
            <Chip color="lime" variant="caption">+24% reach</Chip>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <Stat value={<CountUp to={482000} play={play} format={compact} />} label="Reach" />
            <Stat value={<CountUp to={38100} play={play} format={compact} />} label="Likes" />
            <Stat value={<CountUp to={2140} play={play} format={compact} />} label="New follows" />
          </div>
          <div className="flex h-32 items-end gap-2">
            {WEEK.map((v, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-1.5">
                <span className={cx("fx-bar-y w-full rounded-lg", v === 96 ? "bg-accent-500" : "bg-background-tertiary-default")} style={vars({ height: `${v}%`, "--i": i })} />
                <span className="text-caption-2-medium text-text-tertiary">{"MTWTFSS"[i]}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 52 · Milestone, 100K. The number punches in past full size — exaggeration —
   and confetti falls on arcs. */
const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  x: `${(i * 37) % 100}%`,
  c: [`var(--color-chart-1)`, `var(--color-chart-3)`, `var(--color-accent-500)`, `var(--color-chart-4)`, `var(--color-chart-2)`][i % 5],
  d: `${1500 + (i % 5) * 220}ms`,
  delay: `${400 + (i % 6) * 90}ms`,
  drift: `${((i % 2 ? 1 : -1) * (20 + (i % 4) * 14))}px`,
  spin: `${360 + (i % 3) * 240}deg`,
}));

export function Milestone() {
  const [k, setK] = useState(0);
  return (
    <FxCard label="Follower milestone" className="relative flex aspect-square flex-col items-center justify-center gap-3 overflow-hidden p-6 text-center">
      <div key={k} className="contents" data-play="">
        <span className="fx-confetti pointer-events-none absolute inset-0" data-replay="" aria-hidden>
          {CONFETTI.map((c, i) => <i key={i} style={vars({ "--x": c.x, "--c": c.c, "--d": c.d, "--delay": c.delay, "--drift": c.drift, "--spin": c.spin })} />)}
        </span>
        <Face who="maya" size="size-16" ring />
        <p className="sc-punch text-display-1-bold text-text-primary tabular-nums">100K</p>
      </div>
      <p className="text-headline-semibold text-text-primary">You hit 100,000 followers</p>
      <p className="max-w-56 text-body-2-regular text-text-secondary">From 12 in 2023. Thank you for making things with us.</p>
      <Button size="small" variant="secondary" onClick={() => setK((x) => x + 1)}>Celebrate again</Button>
    </FxCard>
  );
}

/* 53 · Tip jar. The coin flips and drops into the jar, then squashes on the
   bottom — squash & stretch with a physical gag. */
export function TipJar() {
  const [tips, setTips] = useState(0);
  const [amt, setAmt] = useState(5);
  return (
    <FxCard label="Tip jar" className="flex flex-col gap-4 p-5">
      <Who who="kenji" meta="Support my film rolls 🎞️" verified />
      <div className="relative mx-auto h-28 w-24">
        {tips ? <span key={tips} className="sc-coin absolute inset-x-0 top-6 mx-auto grid size-8 place-items-center rounded-full bg-status-yellow-background text-caption-1-bold text-status-yellow-text ring-2 ring-status-yellow-text" aria-hidden>$</span> : null}
        <span className="absolute inset-x-0 bottom-0 mx-auto h-20 w-24 rounded-b-3xl rounded-t-lg border-2 border-border-button-default bg-background-secondary-default/60" aria-hidden />
        <span className="absolute inset-x-0 bottom-3 text-center text-headline-semibold text-text-primary tabular-nums">${tips * amt}</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[3, 5, 10].map((v) => (
          <button key={v} type="button" aria-pressed={amt === v} onClick={() => setAmt(v)} className={cx("h-10 cursor-pointer rounded-xl border text-body-2-semibold transition-colors", amt === v ? "border-accent-500 bg-status-blue-background text-text-primary" : "border-border-button-default text-text-secondary", FOCUS)}>${v}</button>
        ))}
      </div>
      <Button leadingIcon={RiGift2Line} onClick={() => setTips((t) => t + 1)}>Send ${amt} tip</Button>
    </FxCard>
  );
}

/* 54 · Subscription tiers. The recommended tier is staged forward — larger,
   lifted, with a shimmer — so choosing reads like a ranking. */
const TIERS = [
  ["Fan", "$3", ["Badge in comments", "Monthly behind-the-scenes"]],
  ["Studio", "$9", ["Everything in Fan", "Weekly process videos", "Glaze recipes"]],
  ["Patron", "$25", ["Everything in Studio", "One mug a quarter"]],
] as const;

export function SubscriptionTiers() {
  const [pick, setPick] = useState(1);
  return (
    <FxCard label="Subscription tiers" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <Face who="maya" size="size-11" ring />
        <div>
          <p className="text-headline-semibold text-text-primary">Join Maya&apos;s studio</p>
          <p className="text-caption-1-medium text-text-tertiary">2,140 members</p>
        </div>
      </div>
      <div role="radiogroup" aria-label="Tier" className="grid gap-2 sm:grid-cols-3">
        {TIERS.map(([name, price, perks], i) => (
          <button
            key={name}
            type="button"
            role="radio"
            aria-checked={pick === i}
            onClick={() => setPick(i)}
            className={cx(
              "relative flex cursor-pointer flex-col gap-2 rounded-2xl border p-3.5 text-start transition-[transform,border-color,box-shadow] duration-300 [transition-timing-function:var(--fx-spring)]",
              pick === i ? "-translate-y-1 border-accent-500 shadow-lg" : "border-border-button-default hover:border-border-button-hover",
              FOCUS,
            )}
          >
            {i === 1 ? <span className="absolute -top-2.5 start-3 rounded-full bg-accent-500 px-2 text-caption-2-bold text-text-white">Popular</span> : null}
            <span className="text-body-2-semibold text-text-secondary">{name}</span>
            <span className="text-title-2-semibold text-text-primary">{price}<span className="text-caption-1-medium text-text-tertiary">/mo</span></span>
            <ul className="flex flex-col gap-1">
              {perks.map((p) => <li key={p} className="text-caption-1-regular text-text-secondary">✓ {p}</li>)}
            </ul>
          </button>
        ))}
      </div>
      <Button>Join for {TIERS[pick][1]}/month</Button>
    </FxCard>
  );
}

/* 55 · Collab invite. Two faces slide toward each other and touch — arcs —
   then the "×" between them pops. */
export function CollabInvite() {
  return (
    <FxCard label="Collab invite" className="flex flex-col items-center gap-4 overflow-hidden p-6 text-center">
      {(play) => (
        <>
          <div className="flex items-center">
            <span className={cx("transition-transform duration-700 [transition-timing-function:var(--fx-spring)]", play ? "translate-x-2" : "-translate-x-10")}><Face who="maya" size="size-16" className="ring-4 ring-background-primary-default" /></span>
            <span className="sc-pop z-10 grid size-8 place-items-center rounded-full bg-text-primary text-body-bold text-background-primary-default" style={vars({ "--i": 5 })}>×</span>
            <span className={cx("transition-transform duration-700 [transition-timing-function:var(--fx-spring)]", play ? "-translate-x-2" : "translate-x-10")}><Face who="kenji" size="size-16" className="ring-4 ring-background-primary-default" /></span>
          </div>
          <div>
            <p className="text-headline-semibold text-text-primary">Kenji invited you to collab</p>
            <p className="mt-1 text-body-2-regular text-text-secondary">“Lisbon at 6am” — a shared reel. You&apos;ll both appear as authors.</p>
          </div>
          <div className="grid w-full grid-cols-2 gap-2">
            <Button variant="secondary">Not now</Button>
            <Button leadingIcon={RiSparkling2Fill}>Accept</Button>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 56 · Shoppable post. Product hotspots pulse a beat apart; tapping one
   grows a card from the dot it belongs to. */
export function ShoppablePost() {
  const [open, setOpen] = useState<number | null>(null);
  const spots = [
    { x: 52, y: 48, name: "Pulse Runner 3", price: "$129" },
    { x: 28, y: 76, name: "Studio Socks", price: "$14" },
  ];
  return (
    <FxCard label="Shoppable post" className="flex flex-col">
      <div className="relative aspect-square">
        <Shot slug="sneaker" />
        {spots.map((s, i) => (
          <span key={s.name} className="absolute" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            <button type="button" aria-label={s.name} aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className={cx("fx-pulse fx-hotspot grid size-7 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-text-white text-text-white", FOCUS)} style={vars({ "--i": i })}>
              <span className="size-2.5 rounded-full bg-text-primary" />
            </button>
            {open === i ? (
              <span className="fx-pop absolute start-0 top-5 z-10 flex w-44 -translate-x-1/4 items-center gap-2 rounded-2xl bg-background-primary-default p-2.5 shadow-lg" style={{ transformOrigin: "25% 0%" }}>
                <RiShoppingBag3Line className="size-5 shrink-0 text-accent-500" aria-hidden />
                <span className="min-w-0">
                  <span className="block truncate text-caption-1-semibold text-text-primary">{s.name}</span>
                  <span className="block text-caption-1-medium text-text-tertiary">{s.price}</span>
                </span>
              </span>
            ) : null}
          </span>
        ))}
        <span className="fx-glass absolute bottom-3 start-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-white"><RiShoppingBag3Line className="size-3.5" aria-hidden />Tap to shop</span>
      </div>
      <div className="flex items-center justify-between p-4">
        <Who who="aspen" meta="Paid partnership" size="size-8" />
        <Button size="small" variant="secondary">View 2 products</Button>
      </div>
    </FxCard>
  );
}

/* 57 · AR lens picker, 9:16. The lens carousel snaps; the selected lens ring
   squashes on pick and the face re-grades. */
const LENSES = [
  ["None", "none"],
  ["Golden", "sepia(0.45) saturate(1.4) hue-rotate(-8deg)"],
  ["Noir", "grayscale(1) contrast(1.2)"],
  ["Dream", "saturate(1.6) hue-rotate(28deg) brightness(1.05)"],
  ["Cool", "hue-rotate(-30deg) saturate(1.2)"],
] as const;

export function LensPicker() {
  const [lens, setLens] = useState(1);
  return (
    <FxCard label="Camera lenses" className="relative aspect-[9/16] max-h-[36rem]">
      <Shot slug="lens-face" className="transition-[filter] duration-500" />
      <div className="absolute inset-0 transition-[filter] duration-500" style={{ backdropFilter: LENSES[lens][1] === "none" ? undefined : LENSES[lens][1] }} />
      <div className="sc-scrim-story absolute inset-0" />
      <div className="absolute inset-x-4 top-4 flex items-center justify-between">
        <IconAct icon={RiCloseLine} label="Close camera" light />
        <span className="fx-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-caption-1-semibold text-text-white"><RiMagicLine className="size-4" aria-hidden />{LENSES[lens][0]}</span>
      </div>
      <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-3" role="radiogroup" aria-label="Lens">
        {LENSES.map(([name, f], i) => (
          <button key={name} type="button" role="radio" aria-checked={lens === i} aria-label={name} onClick={() => setLens(i)} className={cx("relative grid cursor-pointer place-items-center rounded-full transition-[width,height] duration-300 [transition-timing-function:var(--fx-spring)]", lens === i ? "size-16 ring-4 ring-text-white" : "size-11 ring-2 ring-text-white/50", FOCUS)}>
            <span key={lens === i ? "on" : "off"} className={cx("block size-full overflow-hidden rounded-full", lens === i && "sc-boop")}>
              <Img src="/social/lens-face.webp" alt="" className="size-full object-cover" style={{ filter: f }} />
            </span>
          </button>
        ))}
      </div>
    </FxCard>
  );
}

/* 58 · Audio room. Whoever is speaking has a breathing ring — secondary
   action — and the raise-hand button waves when pressed. */
const ROOM: { who: PersonKey; role: string; talking?: boolean; muted?: boolean }[] = [
  { who: "amara", role: "Host", talking: true },
  { who: "leo", role: "Speaker" },
  { who: "zara", role: "Speaker", muted: true },
  { who: "kenji", role: "Speaker" },
];

export function AudioRoom() {
  const [hand, setHand] = useState(0);
  const [talker, setTalker] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTalker((x) => (x + 1) % 4 === 2 ? 3 : (x + 1) % 4), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <FxCard label="Audio room" className="flex flex-col gap-4 p-5">
      <div>
        <span className="inline-flex items-center gap-1.5 text-caption-1-semibold text-status-lime-text"><span className="sc-live-dot" aria-hidden />Live room · 318 listening</span>
        <p className="mt-1 text-headline-semibold text-text-primary">Designing for slow social</p>
      </div>
      <ul className="grid grid-cols-4 gap-2">
        {ROOM.map((r, i) => (
          <li key={r.who} className="flex flex-col items-center gap-1.5 text-center">
            <span className={cx("relative rounded-full", talker === i && !r.muted && "sc-talk")}>
              <Face who={r.who} size="size-14" />
              {r.muted ? <span className="absolute -bottom-0.5 -end-0.5 grid size-5 place-items-center rounded-full bg-background-primary-default text-caption-2-bold text-text-error-primary ring-1 ring-separator-border">⊘</span> : null}
            </span>
            <span className="w-full truncate text-caption-1-semibold text-text-primary">{PEOPLE[r.who].name.split(" ")[0]}</span>
            <span className="text-caption-2-medium text-text-tertiary">{r.role}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2 border-t border-separator-border pt-4">
        <span className="flex -space-x-2">{(["maria", "john", "aspen", "michael"] as PersonKey[]).map((w) => <Face key={w} who={w} size="size-7" className="ring-2 ring-background-primary-default" />)}</span>
        <span className="text-caption-1-medium text-text-tertiary">+314</span>
        <Button size="small" variant="secondary" className="ms-auto" onClick={() => setHand((h) => h + 1)}>
          <span key={hand} className="sc-wave me-1" data-on={hand > 0} aria-hidden>✋</span>{hand ? "Hand raised" : "Raise hand"}
        </Button>
        <IconAct icon={RiMicLine} label="Request to speak" />
      </div>
    </FxCard>
  );
}

/* 59 · Creator studio behind the scenes, 3:2. A recording timer ticks and the
   REC dot blinks in steps — timing borrowed from real hardware. */
export function CreatorStudio() {
  const [s, setS] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setS((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <FxCard label="Recording" className="relative aspect-[3/2]">
      <Shot slug="creator-studio" />
      <div className="sc-scrim-story absolute inset-0" />
      <div className="absolute inset-4 rounded-2xl border border-text-white/30" aria-hidden>
        {["start-0 top-0 border-s-2 border-t-2 rounded-tl-2xl", "end-0 top-0 border-e-2 border-t-2 rounded-tr-2xl", "start-0 bottom-0 border-s-2 border-b-2 rounded-bl-2xl", "end-0 bottom-0 border-e-2 border-b-2 rounded-br-2xl"].map((c) => <span key={c} className={cx("absolute size-6 border-text-white", c)} />)}
      </div>
      <div className="absolute start-7 top-7 flex items-center gap-2 text-caption-1-bold text-text-white tabular-nums">
        <span className="size-2.5 rounded-full bg-text-error-primary" style={{ animation: "fx-blink 1s steps(1) infinite" }} />
        REC {String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}
      </div>
      <div className="absolute inset-x-7 bottom-7 flex items-end justify-between gap-3">
        <div>
          <p className="text-headline-semibold text-text-white">Filming: Glaze day vlog</p>
          <p className="text-caption-1-medium text-text-white/75">4K · 30fps · Clip 3 of 8</p>
        </div>
        <span className="flex h-6 items-center gap-[3px] text-text-white fx-wave" aria-hidden>
          {[10, 18, 12, 22, 14].map((h, i) => <span key={i} style={vars({ height: h, "--i": i })} />)}
        </span>
      </div>
    </FxCard>
  );
}

/* 60 · Trending sounds. The playing row's equaliser bounces; others rest —
   one thing moves at a time (staging). */
const SOUNDS = [
  ["Night Drive", "Neon Hours", 48200],
  ["Golden Hour (sped up)", "Juno Vale", 31900],
  ["Sunday Slow", "Kito", 18700],
  ["Paper Planes", "The Lanterns", 9400],
] as const;

export function TrendingSounds() {
  const [playing, setPlaying] = useState(0);
  return (
    <FxCard label="Trending sounds" className="flex flex-col p-5">
      <p className="text-headline-semibold text-text-primary">Trending sounds</p>
      <ol className="mt-2 divide-y divide-separator-border">
        {SOUNDS.map(([title, artist, uses], i) => (
          <li key={title} className="flex items-center gap-3 py-2.5">
            <button type="button" aria-label={playing === i ? `Pause ${title}` : `Play ${title}`} onClick={() => setPlaying(playing === i ? -1 : i)} className={cx("relative grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl", FOCUS)}>
              <Shot slug={["story-concert", "festival", "latte", "road-trip"][i]} />
              <span className="absolute inset-0 bg-text-primary/30" />
              {playing === i ? (
                <span className="fx-wave relative flex h-4 items-center gap-[2px] text-text-white" aria-hidden>{[10, 16, 8, 14].map((h, k) => <span key={k} style={vars({ height: h, "--i": k })} />)}</span>
              ) : <RiPlayFill className="relative size-5 text-text-white" aria-hidden />}
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-2-semibold text-text-primary">{title}</p>
              <p className="truncate text-caption-1-medium text-text-tertiary">{artist} · {compact(uses)} reels</p>
            </div>
            <Spark data={[3, 4, 3, 6, 7, 9, 12].map((v) => v + i)} className="h-6 w-14" stroke="stroke-chart-2" />
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 61 · Story highlights. Covers pop in a beat apart, each in its own ring —
   squash & stretch at small scale. */
const HIGHLIGHTS = [
  ["Tokyo", "tokyo-neon"],
  ["Kiln", "pottery-class"],
  ["Food", "brunch"],
  ["Surf", "story-surf"],
  ["Dog", "corgi"],
] as const;

export function StoryHighlights() {
  return (
    <FxCard label="Story highlights" className="flex flex-col gap-3 p-5">
      <p className="text-headline-semibold text-text-primary">Highlights</p>
      <ul className="flex gap-4 overflow-x-auto [scrollbar-width:none]">
        {HIGHLIGHTS.map(([label, slug], i) => (
          <li key={label} className="sc-pop flex shrink-0 flex-col items-center gap-1.5" style={vars({ "--i": i })}>
            <span className="rounded-full p-[3px] ring-1 ring-border-button-default transition-transform duration-300 [transition-timing-function:var(--fx-spring)] hover:scale-110">
              <span className="relative block size-16 overflow-hidden rounded-full"><Shot slug={slug} /></span>
            </span>
            <span className="text-caption-1-semibold text-text-primary">{label}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 62 · Year wrapped, 9:16. Slides of a year in numbers: each number punches
   in, the backdrop settles on a slow Ken Burns. */
export function YearWrapped() {
  const [i, setI] = useState(0);
  const slides = [
    { slug: "golden-field", big: "2,184", label: "photos posted this year" },
    { slug: "friends-rooftop", big: "47", label: "new friends made" },
    { slug: "tokyo-neon", big: "9", label: "countries in your stories" },
  ];
  const s = slides[i];
  return (
    <FxCard label="Year wrapped" className="relative aspect-[9/16] max-h-[40rem]">
      <div key={i} className="absolute inset-0" data-play="">
        <Shot slug={s.slug} className="sc-kb" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.8),rgb(0_0_0/0.2)_60%,rgb(0_0_0/0.4))]" />
        <div className="absolute inset-x-6 bottom-24">
          <p className="sc-punch text-display-1-bold text-text-white tabular-nums">{s.big}</p>
          <p className="mt-1 text-title-3-semibold text-text-white/90">{s.label}</p>
        </div>
      </div>
      <div className="absolute inset-x-6 top-5 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-caption-1-bold uppercase tracking-wider text-text-white"><RiUserVoiceLine className="size-4" aria-hidden />Your 2026</span>
        <span className="text-caption-1-semibold text-text-white/80 tabular-nums">{i + 1}/3</span>
      </div>
      <div className="absolute inset-x-6 bottom-6 flex gap-2">
        <Button variant="secondary" className="flex-1" onClick={() => setI((x) => (x + 1) % slides.length)}>{i < 2 ? "Next" : "Start over"}</Button>
        <IconAct icon={RiSendPlane2Fill} label="Share" light className="!size-9" />
      </div>
    </FxCard>
  );
}
