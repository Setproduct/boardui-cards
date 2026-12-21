"use client";

import { useEffect, useState } from "react";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiCloseLine } from "@/components/foundations/icons/remix/RiCloseLine";
import { RiGlobalLine } from "@/components/foundations/icons/remix/RiGlobalLine";
import { RiLinkM } from "@/components/foundations/icons/remix/RiLinkM";
import { RiMapPin2Line } from "@/components/foundations/icons/remix/RiMapPin2Line";
import { RiMore2Fill } from "@/components/foundations/icons/remix/RiMore2Fill";
import { RiQrCodeLine } from "@/components/foundations/icons/remix/RiQrCodeLine";
import { RiShareForwardLine } from "@/components/foundations/icons/remix/RiShareForwardLine";
import { RiSparkling2Fill } from "@/components/foundations/icons/remix/RiSparkling2Fill";
import { RiTrophyLine } from "@/components/foundations/icons/remix/RiTrophyLine";
import { RiUserAddLine } from "@/components/foundations/icons/remix/RiUserAddLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Face,
  FOCUS,
  FollowButton,
  FxCard,
  IconAct,
  PEOPLE,
  Ring,
  Shot,
  Spark,
  Stat,
  Verified,
  Who,
  compact,
  vars,
  type PersonKey,
} from "@/components/application/social/sc-kit";
import { Img } from "@/components/foundations/image/img";

/* 01 · Profile hero, 21:9. The cover settles while the stats roll up from
   zero — slow in / slow out on both, at two speeds so the eye reads numbers. */
export function ProfileHero() {
  return (
    <FxCard label="Profile header">
      {(play) => (
        <>
          {/* `min-h-40` only from `sm`. With a fixed aspect ratio, a minimum
              height also sets a minimum *width* (160 × 21/9 ≈ 373px), and that
              floor was landing on a 288px card — so the cover ran 85px past the
              rounded edge and every sibling inherited the same floor. The ratio
              alone is enough below `sm`. */}
          <div className="relative aspect-[21/9] sm:min-h-40">
            <Shot slug="cover-coast" className="sc-kb" />
            <div className="fx-scrim-t absolute inset-0" />
            <div className="absolute end-4 top-4 flex gap-2">
              <IconAct icon={RiShareForwardLine} label="Share profile" light />
              <IconAct icon={RiMore2Fill} label="More" light />
            </div>
          </div>
          {/* `min-w-0` on both columns, and the stat row wraps: the row is a
              flex item with no wrap, so its min-content (three stats plus the
              Follow button, ≈373px) used to set a floor under this whole block.
              Below 480px the block was therefore wider than the card, and
              `.fx-card`'s overflow cut the Follow button off at the rounded
              edge — the name and caption sitting flush against a crop. */}
          <div className="relative flex min-w-0 flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:px-8 sm:pb-7">
            <div className="-mt-12 shrink-0 sm:-mt-16">
              <span className="sc-ring sc-ring--spin inline-flex rounded-full p-1">
                <Img src={PEOPLE.maya.src} alt="" className="size-24 rounded-full object-cover ring-4 ring-background-primary-default sm:size-32" />
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="flex items-center gap-1.5 text-title-1-semibold text-text-primary">
                Maya Okafor <Verified className="size-5 shrink-0" />
              </h3>
              <p className="mt-0.5 text-body-regular text-text-secondary">
                Ceramicist & slow-living diaries. Lisbon → wherever the kiln is.
              </p>
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-caption-1-medium text-text-tertiary">
                <span className="inline-flex items-center gap-1"><RiMapPin2Line className="size-3.5" aria-hidden />Lisbon</span>
                <span className="inline-flex items-center gap-1"><RiLinkM className="size-3.5" aria-hidden />maya.studio</span>
              </p>
            </div>
            <div className="flex min-w-0 flex-wrap items-end gap-x-6 gap-y-3">
              <Stat value={<CountUp to={248} play={play} />} label="Posts" />
              <Stat value={<CountUp to={128400} play={play} format={compact} duration={1600} />} label="Followers" />
              <Stat value={<CountUp to={612} play={play} />} label="Following" />
              <FollowButton />
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 02 · Creator card, 4:5. Full-bleed portrait, a glass stat bar, and nothing
   else — appeal is what the photo carries, so the chrome stays quiet. */
export function CreatorPortrait() {
  return (
    <FxCard label="Creator card" className="relative aspect-[4/5]">
      <Shot slug="maya" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute start-4 top-4">
        <Chip color="yellow" variant="caption" className="gap-1"><RiSparkling2Fill className="size-3.5" aria-hidden />Top creator</Chip>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4">
        <div>
          <p className="flex items-center gap-1.5 text-title-2-semibold text-text-white">Maya Okafor <Verified className="text-text-white" /></p>
          <p className="text-body-2-medium text-text-white/75">Ceramics · Slow living · Lisbon</p>
        </div>
        <div className="fx-glass flex items-center justify-between gap-3 rounded-2xl p-2 ps-4">
          <div className="flex gap-5">
            <Stat value="128K" label="Followers" light />
            <Stat value="4.9%" label="Engagement" light />
          </div>
          <FollowButton light />
        </div>
      </div>
    </FxCard>
  );
}

/* 03 · Compact profile row. Squash & stretch on the follow pill is the only
   motion; a row like this repeats twenty times on a page. */
export function ProfileRow() {
  return (
    <FxCard label="Profile row" className="flex items-center gap-3 p-4">
      <Face who="kenji" size="size-12" ring />
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1 truncate text-body-semibold text-text-primary">Kenji Arai <Verified /></p>
        <p className="truncate text-caption-1-medium text-text-tertiary">Followed by zarabell and 14 others</p>
      </div>
      <FollowButton small />
    </FxCard>
  );
}

/* 04 · Suggested people rail. Dismissing a card leans it back first, then it
   leaves on an arc — anticipation, so you see what you just removed. */
const SUGGESTED: { who: PersonKey; why: string }[] = [
  { who: "zara", why: "Followed by leo.m" },
  { who: "leo", why: "New to the app" },
  { who: "amara", why: "Popular in Lisbon" },
  { who: "kenji", why: "Follows you" },
  { who: "livia", why: "3 mutual friends" },
];

export function SuggestedRail() {
  const [gone, setGone] = useState<string[]>([]);
  const [leaving, setLeaving] = useState<string | null>(null);
  const shown = SUGGESTED.filter((s) => !gone.includes(s.who));
  return (
    <FxCard label="Suggested for you" className="flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Suggested for you</p>
        <button type="button" onClick={() => setGone([])} className={cx("cursor-pointer rounded-md text-body-2-semibold text-accent-500", FOCUS)}>See all</button>
      </div>
      <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
        {shown.map(({ who, why }) => (
          <li
            key={who}
            className={cx("relative flex w-40 shrink-0 snap-start flex-col items-center gap-2 rounded-2xl border border-border-button-default p-4 text-center", leaving === who && "sc-away")}
            onAnimationEnd={() => {
              if (leaving === who) {
                setGone((g) => [...g, who]);
                setLeaving(null);
              }
            }}
          >
            <button type="button" aria-label={`Dismiss ${PEOPLE[who].name}`} onClick={() => setLeaving(who)} className={cx("absolute end-2 top-2 grid size-6 cursor-pointer place-items-center rounded-full text-foreground-icon-tertiary hover:bg-background-secondary-default", FOCUS)}>
              <RiCloseLine className="size-4" aria-hidden />
            </button>
            <Face who={who} size="size-16" />
            <div className="min-w-0">
              <p className="truncate text-body-2-semibold text-text-primary">{PEOPLE[who].name}</p>
              <p className="truncate text-caption-2-medium text-text-tertiary">{why}</p>
            </div>
            <FollowButton small className="w-full" />
          </li>
        ))}
        {shown.length === 0 ? <li className="py-10 text-body-2-medium text-text-tertiary">No more suggestions today.</li> : null}
      </ul>
    </FxCard>
  );
}

/* 05 · Mutual friends over a group photo. Faces fan out on hover along an arc
   rather than sliding sideways — arcs. */
export function MutualFriends() {
  const faces: PersonKey[] = ["zara", "leo", "kenji", "amara", "maria"];
  return (
    <FxCard label="Mutual friends" className="fx-fan-host flex flex-col">
      <div className="relative aspect-[16/9]">
        <Shot slug="friends-rooftop" />
        <div className="fx-scrim-b absolute inset-0" />
        <p className="absolute bottom-3 start-4 text-caption-1-semibold text-text-white/85">Rooftop, Saturday · 5 of your friends</p>
      </div>
      <div className="flex items-center gap-3 p-4">
        <span className="fx-fan flex">
          {faces.map((who, i) => (
            <Img key={who} src={PEOPLE[who].src} alt="" className={cx("size-9 rounded-full object-cover ring-2 ring-background-primary-default", i > 0 && "-ms-3")} style={vars({ "--i": i, "--arc": [0, 6, 9, 6, 0][i], "--tilt": [-8, -4, 0, 4, 8][i] })} />
          ))}
        </span>
        <p className="min-w-0 flex-1 text-body-2-medium text-text-secondary"><span className="text-text-primary">Zara, Leo</span> and 3 others you know were here.</p>
      </div>
    </FxCard>
  );
}

/* 06 · Flip ID card. Front is the person, back is the QR you scan to follow.
   The spring overshoots past 180° and settles — follow-through. */
export function FlipIdCard() {
  const [flipped, setFlipped] = useState(false);
  return (
    <FxCard label="Profile card with QR" className="fx-flip aspect-[3/4] !overflow-visible !border-0 !bg-transparent" lift={false}>
      <div className="fx-flip h-full" data-flipped={flipped}>
        <div className="fx-flip-inner">
          <div className="fx-flip-face overflow-hidden rounded-3xl border border-border-button-default bg-background-primary-default" inert={flipped}>
            <Shot slug="zara" />
            <div className="fx-scrim-b absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
              <div>
                <p className="text-title-3-semibold text-text-white">Zara Bell</p>
                <p className="text-caption-1-medium text-text-white/75">@zarabell · Illustrator</p>
              </div>
              <IconAct icon={RiQrCodeLine} label="Show QR code" light onClick={() => setFlipped(true)} />
            </div>
          </div>
          <div className="fx-flip-face fx-flip-back flex flex-col items-center justify-center gap-4 rounded-3xl border border-border-button-default bg-background-primary-default p-6 text-center" inert={!flipped}>
            <Face who="zara" size="size-12" />
            <QrArt />
            <p className="text-body-2-medium text-text-secondary">Scan to follow <span className="text-text-primary">@zarabell</span></p>
            <Button size="small" variant="secondary" onClick={() => setFlipped(false)}>Flip back</Button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/** A deterministic QR-looking grid; decorative, not scannable. */
function QrArt() {
  const cells = Array.from({ length: 121 }, (_, i) => ((i * 37 + (i % 7) * 13) % 5 < 2 ? 1 : 0));
  const finder = (r: number, c: number) => (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
  return (
    <div className="grid size-36 grid-cols-11 gap-[2px] rounded-xl bg-background-secondary-default p-2" aria-hidden>
      {cells.map((on, i) => {
        const r = Math.floor(i / 11);
        const c = i % 11;
        return <span key={i} className={cx("rounded-[2px]", finder(r, c) || on ? "bg-text-primary" : "bg-transparent")} />;
      })}
    </div>
  );
}

/* 07 · Audience stats, 1:1. The growth line draws in, then the area fades;
   the headline number rolls up underneath — slow in / slow out. */
export function AudienceStats() {
  return (
    <FxCard label="Audience" className="flex aspect-square flex-col p-5">
      {(play) => (
        <>
          <div className="flex items-center justify-between">
            <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Followers · 30 days</p>
            <Chip color="lime" variant="caption">+18.2%</Chip>
          </div>
          <p className="mt-2 text-display-3-semibold text-text-primary"><CountUp to={128400} play={play} duration={1500} /></p>
          <Spark id="sc-aud" data={[40, 44, 43, 52, 58, 55, 66, 71, 69, 82, 90, 96]} fill="var(--color-chart-1)" className="mt-auto h-28 w-full" />
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-separator-border pt-3">
            <Stat value="62%" label="Women" />
            <Stat value="25–34" label="Top age" />
            <Stat value="Lisbon" label="Top city" />
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 08 · Link in bio. Links stagger in — overlapping action — and each one's
   arrow pulls back before it goes (anticipation). */
const LINKS = [
  ["Shop the spring kiln drop", "maya.studio/shop"],
  ["Pottery classes in Lisbon", "maya.studio/classes"],
  ["My podcast: Slow Hands", "slowhands.fm"],
  ["Newsletter, once a month", "maya.studio/letter"],
] as const;

export function LinkInBio() {
  return (
    <FxCard label="Link in bio" className="flex flex-col items-center gap-4 bg-background-secondary-default p-6 text-center">
      <Face who="maya" size="size-20" ring />
      <div>
        <p className="text-headline-semibold text-text-primary">@maya.makes</p>
        <p className="text-body-2-regular text-text-secondary">Clay, coffee and slow mornings.</p>
      </div>
      <ul className="fx-stagger flex w-full flex-col gap-2">
        {LINKS.map(([label, url], i) => (
          <li key={label} style={vars({ "--i": i })}>
            <a href="#" onClick={(e) => e.preventDefault()} className={cx("fx-cta flex items-center gap-3 rounded-2xl border border-border-button-default bg-background-primary-default px-4 py-3 text-start transition-[border-color,transform] duration-200 hover:border-border-button-hover active:scale-[0.98]", FOCUS)}>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body-semibold text-text-primary">{label}</span>
                <span className="block truncate text-caption-1-medium text-text-tertiary">{url}</span>
              </span>
              <RiArrowRightUpLine className="fx-cta-arrow size-5 text-foreground-icon-tertiary" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 09 · Status and mood. The mood bubble bobs beside the face — a secondary
   action that says "alive" without stealing the name's place. */
const MOODS = [
  ["🎧", "Music", "Listening to Khruangbin"],
  ["☕", "Coffee", "Third coffee of the day"],
  ["✈️", "Travel", "Lisbon → Tokyo"],
  ["🎨", "Studio", "In the studio"],
] as const;

export function MoodStatus() {
  const [mood, setMood] = useState(0);
  return (
    <FxCard label="Status" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-4">
        <span className="relative shrink-0">
          <Face who="leo" size="size-16" />
          <span className="absolute -end-1 bottom-0 size-4 rounded-full bg-status-lime-text ring-2 ring-background-primary-default" aria-label="Online" />
          <span className="sc-bob absolute -top-4 start-10 whitespace-nowrap rounded-full rounded-bl-sm border border-border-button-default bg-background-primary-default px-2.5 py-1 text-caption-1-semibold text-text-primary shadow-sm">
            {MOODS[mood][0]}
          </span>
        </span>
        <div className="min-w-0">
          <p className="text-body-semibold text-text-primary">Leo Marchetti</p>
          <p key={mood} className="sc-roll truncate text-caption-1-medium text-text-secondary">{MOODS[mood][0]} {MOODS[mood][2]}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {MOODS.map(([emoji, chip], i) => (
          <button key={chip} type="button" aria-pressed={mood === i} onClick={() => setMood(i)} className={cx("cursor-pointer rounded-full px-2.5 py-1 text-caption-1-semibold transition-colors duration-150", mood === i ? "bg-button-primary text-text-white" : "bg-background-secondary-default text-text-secondary hover:text-text-primary", FOCUS)}>
            {emoji} {chip}
          </button>
        ))}
      </div>
    </FxCard>
  );
}

/* 10 · New connection. The wave overshoots each swing and settles —
   follow-through on a hand that is almost a character. */
export function SayHi() {
  const [waved, setWaved] = useState(0);
  return (
    <FxCard label="New connection" className="flex flex-col items-center gap-3 p-6 text-center">
      <div className="flex items-center -space-x-3">
        <Face who="amara" size="size-14" className="ring-4 ring-background-primary-default" />
        {/* `emoji-badge` and not `place-items-center` alone: the disc centres
            the line box, not the glyph, and an emoji's ink is taller than its
            line — the hand sat 10px high and touched the top arc. */}
        <span key={waved} className="sc-wave sc-wave--auto relative z-10 emoji-badge size-12 rounded-full bg-status-yellow-background text-[1.75rem]" data-on={waved > 0} aria-hidden>👋</span>
        <Face who="john" size="size-14" className="ring-4 ring-background-primary-default" />
      </div>
      <p className="text-headline-semibold text-text-primary">You and Amara are connected</p>
      <p className="text-body-2-regular text-text-secondary">You both follow the Lisbon Run Club and 12 people in common.</p>
      <Button onClick={() => setWaved((w) => w + 1)}>{waved ? "Wave sent" : "Wave hello"}</Button>
    </FxCard>
  );
}

/* 11 · Polaroid. A tilted print that straightens and lifts on hover — appeal
   through a physical metaphor, not decoration. */
export function PolaroidProfile() {
  return (
    <FxCard label="Polaroid profile" className="grid place-items-center bg-background-secondary-default p-8" lift={false}>
      <figure className="w-full max-w-60 -rotate-3 rounded-sm bg-background-primary-default p-3 pb-4 shadow-lg transition-transform duration-500 [transition-timing-function:var(--fx-spring)] hover:-translate-y-1.5 hover:rotate-0 hover:scale-[1.03]">
        <div className="relative aspect-square overflow-hidden">
          <Shot slug="kenji" />
        </div>
        <figcaption className="mt-3 flex items-center justify-between">
          <span className="text-headline-medium text-text-primary italic">kenji, summer ’26</span>
          <FollowButton small />
        </figcaption>
      </figure>
    </FxCard>
  );
}

/* 12 · Top fans. The first place is staged — bigger, raised, crowned — so the
   eye lands on one thing before the list. */
const FANS: { who: PersonKey; pts: number }[] = [
  { who: "zara", pts: 2840 },
  { who: "leo", pts: 2310 },
  { who: "amara", pts: 1980 },
  { who: "kianna", pts: 1204 },
  { who: "michael", pts: 990 },
];

export function TopFans() {
  return (
    <FxCard label="Top fans" className="flex flex-col p-5">
      <div className="flex items-center gap-2">
        <RiTrophyLine className="size-5 text-status-yellow-text" aria-hidden />
        <p className="text-headline-semibold text-text-primary">Top fans this month</p>
      </div>
      <div className="mt-5 flex items-end justify-center gap-3">
        {[1, 0, 2].map((idx) => {
          const f = FANS[idx];
          const first = idx === 0;
          return (
            <div key={f.who} className="sc-pop flex flex-col items-center gap-1.5" style={vars({ "--i": first ? 2 : idx === 1 ? 0 : 1 })}>
              {first ? <span className="text-title-3-regular" aria-hidden>👑</span> : null}
              <Face who={f.who} size={first ? "size-16" : "size-12"} ring={first} />
              <span className="text-caption-1-semibold text-text-primary">@{PEOPLE[f.who].handle}</span>
              <span className={cx("grid w-16 place-items-center rounded-t-xl text-title-3-semibold", first ? "h-16 bg-status-yellow-background text-status-yellow-text" : "h-10 bg-background-secondary-default text-text-secondary")}>{idx + 1}</span>
            </div>
          );
        })}
      </div>
      <ol className="mt-3 divide-y divide-separator-border border-t border-separator-border">
        {FANS.slice(3).map((f, i) => (
          <li key={f.who} className="flex items-center gap-3 py-2.5">
            <span className="w-4 text-caption-1-semibold text-text-tertiary tabular-nums">{i + 4}</span>
            <Who who={f.who} size="size-8" />
            <span className="ms-auto text-caption-1-semibold text-text-secondary tabular-nums">{f.pts.toLocaleString("en-US")} pts</span>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 13 · Profile completion. The ring sweeps to 72% and the remaining steps
   stagger in beneath — slow in / slow out on the one number that matters. */
export function ProfileCompletion() {
  const [done, setDone] = useState<string[]>(["photo", "bio"]);
  const steps = [
    ["photo", "Add a profile photo"],
    ["bio", "Write a short bio"],
    ["link", "Add a link"],
    ["friends", "Follow 5 people"],
  ] as const;
  const pct = 0.4 + done.length * 0.15;
  return (
    <FxCard label="Profile completion" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-4">
        <Ring pct={pct} size={76} width={8} stroke="stroke-accent-500">
          <span className="text-headline-semibold text-text-primary tabular-nums">{Math.round(pct * 100)}%</span>
        </Ring>
        <div>
          <p className="text-headline-semibold text-text-primary">Finish your profile</p>
          <p className="text-body-2-regular text-text-secondary">Complete profiles get 3× more follows.</p>
        </div>
      </div>
      <ul className="fx-stagger flex flex-col gap-1">
        {steps.map(([id, label], i) => {
          const on = done.includes(id);
          return (
            <li key={id} style={vars({ "--i": i })}>
              <button
                type="button"
                data-checked={on}
                aria-pressed={on}
                onClick={() => setDone((d) => (on ? d.filter((x) => x !== id) : [...d, id]))}
                className={cx("fx-check flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-2 text-start hover:bg-background-secondary-default", FOCUS)}
              >
                <span className={cx("fx-check-box grid size-5 place-items-center rounded-full border-2", on ? "border-accent-500 bg-accent-500" : "border-border-button-default")}>
                  <svg viewBox="0 0 16 16" className="size-3.5 text-text-white" aria-hidden>
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="fx-check-mark" />
                  </svg>
                </span>
                <span className={cx("fx-strike text-body-2-medium", on ? "text-text-tertiary" : "text-text-primary")}>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 14 · Badges. Each pops in with a twist and settles — squash & stretch, a
   beat apart so they read as earned one by one. */
const BADGES = [
  ["🔥", "30-day streak"],
  ["🎨", "First collab"],
  ["🌍", "10 countries"],
  ["💬", "Top commenter"],
  ["📸", "100 posts"],
  ["⭐", "Early adopter"],
] as const;

export function BadgeShelf() {
  return (
    <FxCard label="Badges" className="flex flex-col gap-4 p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-headline-semibold text-text-primary">Badges</p>
        <p className="text-caption-1-medium text-text-tertiary">6 of 24</p>
      </div>
      <ul className="grid grid-cols-3 gap-3">
        {BADGES.map(([emoji, label], i) => (
          <li key={label} className="sc-pop flex flex-col items-center gap-1.5 text-center" style={vars({ "--i": i })}>
            <span className="emoji-badge size-14 rounded-2xl bg-background-secondary-default text-[2rem] transition-transform duration-300 [transition-timing-function:var(--fx-spring)] hover:-rotate-6 hover:scale-110" aria-hidden>{emoji}</span>
            <span className="text-caption-2-semibold text-text-secondary">{label}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 15 · Friend request. Accept sends the card off on an arc; decline drops it.
   Both lean the other way first — anticipation. */
export function FriendRequest() {
  const [state, setState] = useState<"idle" | "accept" | "decline" | "done">("idle");
  const [answer, setAnswer] = useState<"accept" | "decline">("accept");
  if (state === "done")
    return (
      <FxCard label="Friend request" className="flex min-h-48 flex-col items-center justify-center gap-2 p-6 text-center">
        <p className="text-headline-semibold text-text-primary">{answer === "accept" ? "You're now friends with Zara" : "Request removed"}</p>
        <Button size="small" variant="secondary" onClick={() => setState("idle")}>Undo</Button>
      </FxCard>
    );
  return (
    <FxCard label="Friend request" className="min-h-48 p-5" lift={false}>
      <div
        className={cx("flex flex-col gap-4", state === "accept" && "sc-away", state === "decline" && "sc-away sc-away--down")}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget && state !== "idle") setState("done");
        }}
      >
        <div className="flex items-center gap-3">
          <Face who="zara" size="size-14" />
          <div className="min-w-0 flex-1">
            <p className="text-body-semibold text-text-primary">Zara Bell</p>
            <p className="text-caption-1-medium text-text-tertiary">8 mutual friends · 2 days ago</p>
          </div>
          <RiUserAddLine className="size-5 text-foreground-icon-tertiary" aria-hidden />
        </div>
        <p className="rounded-2xl rounded-tl-sm bg-background-secondary-default px-3.5 py-2.5 text-body-2-regular text-text-primary">
          Hey! We met at Maya&apos;s pottery class — loved your glaze tips 🙌
        </p>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={() => { setAnswer("decline"); setState("decline"); }}>Decline</Button>
          <Button onClick={() => { setAnswer("accept"); setState("accept"); }}>Accept</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 16 · People nearby. A radar sweep at constant speed — timing: a scanner
   is a machine, so it is linear — and faces pop in as it passes them. */
const NEARBY: { who: PersonKey; x: number; y: number; m: number }[] = [
  { who: "leo", x: 68, y: 28, m: 40 },
  { who: "amara", x: 26, y: 38, m: 120 },
  { who: "kianna", x: 60, y: 72, m: 210 },
  { who: "jaydon", x: 30, y: 74, m: 350 },
];

export function PeopleNearby() {
  const [found, setFound] = useState(0);
  useEffect(() => {
    if (found >= NEARBY.length) return;
    const t = setTimeout(() => setFound((f) => f + 1), 900);
    return () => clearTimeout(t);
  }, [found]);
  return (
    <FxCard label="People nearby" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-1.5 text-headline-semibold text-text-primary"><RiGlobalLine className="size-5 text-accent-500" aria-hidden />Nearby</p>
        <span className="text-caption-1-medium text-text-tertiary tabular-nums" aria-live="polite">{found} found</span>
      </div>
      <div className="relative mx-auto mt-4 aspect-square w-full max-w-64">
        {[1, 0.7, 0.4].map((s) => (
          <span key={s} className="absolute inset-0 m-auto rounded-full border border-separator-border" style={{ width: `${s * 100}%`, height: `${s * 100}%` }} />
        ))}
        <span className="sc-spin absolute inset-0 rounded-full" style={{ background: "conic-gradient(from 0deg, transparent 0deg, color-mix(in srgb, var(--color-accent-500) 28%, transparent) 50deg, transparent 52deg)", animationDuration: "3.6s" }} aria-hidden />
        <span className="absolute inset-0 m-auto size-10"><Face who="maya" size="size-10" className="ring-2 ring-accent-500" /></span>
        {NEARBY.slice(0, found).map((n) => (
          <span key={n.who} className="fx-pop absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
            <Face who={n.who} size="size-9" className="ring-2 ring-background-primary-default" />
            <span className="mt-0.5 rounded-full bg-background-primary-default px-1.5 text-caption-2-semibold text-text-secondary shadow-xs">{n.m}m</span>
          </span>
        ))}
      </div>
      <Button variant="secondary" className="mt-4" onClick={() => setFound(0)}>Scan again</Button>
    </FxCard>
  );
}
