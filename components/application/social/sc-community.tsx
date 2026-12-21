"use client";

import { useState } from "react";
import { RiArrowDownSLine } from "@/components/foundations/icons/remix/RiArrowDownSLine";
import { RiArrowUpSLine } from "@/components/foundations/icons/remix/RiArrowUpSLine";
import { RiCalendarEventLine } from "@/components/foundations/icons/remix/RiCalendarEventLine";
import { RiCameraLine } from "@/components/foundations/icons/remix/RiCameraLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiEyeOffLine } from "@/components/foundations/icons/remix/RiEyeOffLine";
import { RiFlagLine } from "@/components/foundations/icons/remix/RiFlagLine";
import { RiGroupLine } from "@/components/foundations/icons/remix/RiGroupLine";
import { RiHashtag } from "@/components/foundations/icons/remix/RiHashtag";
import { RiLockLine } from "@/components/foundations/icons/remix/RiLockLine";
import { RiMapPin2Line } from "@/components/foundations/icons/remix/RiMapPin2Line";
import { RiShieldCheckLine } from "@/components/foundations/icons/remix/RiShieldCheckLine";
import { RiUserHeartLine } from "@/components/foundations/icons/remix/RiUserHeartLine";
import { RiWifiOffLine } from "@/components/foundations/icons/remix/RiWifiOffLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Switch } from "@/components/base/switch/switch";
import { cx } from "@/utils/cx";
import {
  FOCUS,
  Face,
  FollowButton,
  FxCard,
  PEOPLE,
  Shot,
  Spark,
  Who,
  compact,
  vars,
  type PersonKey,
} from "@/components/application/social/sc-kit";

/* 63 · Community hero, 16:9. Member faces orbit the mark at a crawl —
   secondary action that says "this place has people". */
export function CommunityHero() {
  const ring: PersonKey[] = ["zara", "leo", "kenji", "amara", "kianna", "michael"];
  return (
    <FxCard label="Community" className="relative aspect-[16/9] min-h-80">
      <Shot slug="climb-club" />
      <div className="fx-scrim-s absolute inset-0" />
      <div className="relative flex h-full items-center gap-6 p-6 sm:p-10">
        <div className="max-w-md">
          <Chip color="lime" variant="caption">Public · Lisbon</Chip>
          <h3 className="mt-3 text-display-4-semibold text-text-white">Boulder Buddies</h3>
          <p className="mt-2 text-body-regular text-text-white/80">Weeknight sessions, beginner-friendly beta and post-climb pastéis. 12.4K members.</p>
          <div className="mt-4 flex items-center gap-3">
            <FollowButton label="Join group" light />
            <span className="text-caption-1-semibold text-text-white/80">86 online now</span>
          </div>
        </div>
        <div className="relative ms-auto hidden size-44 shrink-0 lg:block" aria-hidden>
          <span className="absolute inset-0 m-auto grid size-16 place-items-center rounded-2xl bg-background-primary-default text-title-1-regular">🧗</span>
          <div className="sc-orbit absolute inset-0">
            {ring.map((w, i) => {
              const a = (i / ring.length) * Math.PI * 2;
              return (
                <span key={w} className="absolute flex shrink-0" style={{ left: `${50 + Math.cos(a) * 46}%`, top: `${50 + Math.sin(a) * 46}%`, translate: "-50% -50%" }}>
                  <Face who={w} size="size-9" className="aspect-square shrink-0 ring-2 ring-text-white" />
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 64 · Event invite. The date block flips down like a desk calendar — slow in
   / slow out — and RSVP buttons swap with a roll. */
export function EventInvite() {
  const [rsvp, setRsvp] = useState<"going" | "maybe" | null>(null);
  return (
    <FxCard label="Event invite" className="flex flex-col">
      <div className="relative aspect-[4/3]">
        <Shot slug="dinner-party" />
        <div className="fx-scrim-b absolute inset-0" />
        <span className="absolute start-4 top-4 flex w-14 flex-col overflow-hidden rounded-xl bg-background-primary-default text-center shadow-lg [perspective:400px]">
          <span className="bg-text-error-primary py-0.5 text-caption-2-bold uppercase text-text-white">Sat</span>
          <span className="sc-pop py-1 text-title-2-semibold text-text-primary" style={vars({ "--i": 2 })}>14</span>
        </span>
        <div className="absolute inset-x-4 bottom-4">
          <p className="text-title-3-semibold text-text-white">Long-table dinner on the terrace</p>
          <p className="mt-0.5 flex items-center gap-1 text-caption-1-medium text-text-white/80"><RiMapPin2Line className="size-3.5" aria-hidden />Casa Verde · 20:00</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <span className="flex -space-x-2">{(["zara", "leo", "amara", "kenji"] as PersonKey[]).map((w) => <Face key={w} who={w} size="size-7" className="ring-2 ring-background-primary-default" />)}</span>
          <span className="text-caption-1-medium text-text-secondary">{rsvp === "going" ? "You and 23 others going" : "23 going · 8 maybe"}</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant={rsvp === "going" ? "primary" : "secondary"} onClick={() => setRsvp(rsvp === "going" ? null : "going")}>
            <span key={String(rsvp === "going")} className="sc-roll">{rsvp === "going" ? "✓ Going" : "Going"}</span>
          </Button>
          <Button variant={rsvp === "maybe" ? "primary" : "secondary"} onClick={() => setRsvp(rsvp === "maybe" ? null : "maybe")}>
            <span key={String(rsvp === "maybe")} className="sc-roll">{rsvp === "maybe" ? "✓ Maybe" : "Maybe"}</span>
          </Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 65 · Forum thread with votes. The arrow squashes on press and the score
   rolls — squash & stretch tied to a number. */
export function ForumThread() {
  const [v, setV] = useState(0);
  return (
    <FxCard label="Forum thread" className="flex gap-3 p-4">
      <div className="flex flex-col items-center gap-0.5">
        <button type="button" aria-label="Upvote" aria-pressed={v === 1} onClick={() => setV(v === 1 ? 0 : 1)} className={cx("grid size-8 cursor-pointer place-items-center rounded-lg", v === 1 ? "text-status-orange-text" : "text-foreground-icon-tertiary hover:bg-background-secondary-default", FOCUS)}>
          <RiArrowUpSLine key={`u${v}`} className={cx("size-6", v === 1 && "sc-boop")} aria-hidden />
        </button>
        <span key={v} className="sc-roll text-body-2-bold text-text-primary tabular-nums">{compact(1284 + v)}</span>
        <button type="button" aria-label="Downvote" aria-pressed={v === -1} onClick={() => setV(v === -1 ? 0 : -1)} className={cx("grid size-8 cursor-pointer place-items-center rounded-lg", v === -1 ? "text-accent-500" : "text-foreground-icon-tertiary hover:bg-background-secondary-default", FOCUS)}>
          <RiArrowDownSLine key={`d${v}`} className={cx("size-6", v === -1 && "sc-boop")} aria-hidden />
        </button>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-caption-1-medium text-text-tertiary"><span className="text-text-primary">r/filmphotography</span> · u/kenji.film · 5h</p>
        <p className="mt-1 text-headline-semibold text-text-primary">Finally nailed the Lisbon tram shot after 14 rolls</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          <Chip color="purple" variant="caption">Showcase</Chip>
          <Chip color="soft" variant="caption">Portra 400</Chip>
        </div>
        <p className="mt-3 flex items-center gap-4 text-caption-1-semibold text-text-tertiary">
          <span className="inline-flex items-center gap-1"><RiChat3Line className="size-4" aria-hidden />218 comments</span>
          <span>Award ×3 🏅</span>
        </p>
      </div>
    </FxCard>
  );
}

/* 66 · Hashtag page. The trend line draws in, then the post count rolls —
   slow in / slow out on both. */
export function HashtagPage() {
  return (
    <FxCard label="Hashtag" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-status-purple-background text-status-purple-text"><RiHashtag className="size-6" aria-hidden /></span>
        <div className="min-w-0 flex-1">
          <p className="text-title-3-semibold text-text-primary">slowsunday</p>
          <p className="text-caption-1-medium text-text-tertiary">2.4M posts · trending in Lisbon</p>
        </div>
        <FollowButton small />
      </div>
      <Spark id="sc-tag" data={[10, 12, 11, 16, 15, 22, 28, 26, 34, 41]} fill="var(--color-chart-3)" stroke="stroke-chart-3" className="h-20 w-full" />
      <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-xl">
        {["latte", "pin-plants", "brunch", "sunflowers", "pin-pastry", "pottery-class"].map((s) => (
          <div key={s} className="relative aspect-square"><Shot slug={s} /></div>
        ))}
      </div>
    </FxCard>
  );
}

/* 67 · Group members. Admins first, then members; the "online" dots come in
   last — staging the hierarchy. */
export function GroupMembers() {
  const list: { who: PersonKey; role: string; on?: boolean }[] = [
    { who: "amara", role: "Admin", on: true },
    { who: "leo", role: "Moderator", on: true },
    { who: "zara", role: "Member" },
    { who: "kianna", role: "Member", on: true },
  ];
  return (
    <FxCard label="Group members" className="flex flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-headline-semibold text-text-primary"><RiGroupLine className="size-5" aria-hidden />Members</p>
        <span className="text-caption-1-medium text-text-tertiary">12,408</span>
      </div>
      <ul className="fx-stagger mt-2">
        {list.map((m, i) => (
          <li key={m.who} style={vars({ "--i": i })} className="flex items-center gap-3 py-2">
            <span className="relative">
              <Face who={m.who} size="size-10" />
              {m.on ? <span className="sc-pop absolute -end-0.5 bottom-0 size-3 rounded-full bg-status-lime-text ring-2 ring-background-primary-default" style={vars({ "--i": i + 5 })} /> : null}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-2-semibold text-text-primary">{PEOPLE[m.who].name}</p>
              <p className="truncate text-caption-1-medium text-text-tertiary">@{PEOPLE[m.who].handle}</p>
            </div>
            {m.role !== "Member" ? <Chip color={m.role === "Admin" ? "blue" : "soft"} variant="caption">{m.role}</Chip> : null}
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 68 · Run club leaderboard, 3:2. Distance bars race out with a spring —
   follow-through — and your row is outlined. */
export function RunLeaderboard() {
  const rows: [PersonKey, number][] = [["zara", 42.1], ["ann", 38.6], ["leo", 31.2], ["kenji", 24.8]];
  return (
    <FxCard label="Run club leaderboard" className="flex flex-col overflow-hidden">
      <div className="relative aspect-[3/1]">
        <Shot slug="run-club" />
        <div className="fx-scrim-b absolute inset-0" />
        <p className="absolute bottom-3 start-4 text-headline-semibold text-text-white">Riverside Runners · this week</p>
      </div>
      <ol className="flex flex-col gap-2 p-4">
        {rows.map(([w, km], i) => (
          <li key={w} className={cx("flex items-center gap-3 rounded-xl px-2 py-1.5", w === "ann" && "ring-1 ring-accent-500")}>
            <span className="w-4 text-caption-1-bold text-text-tertiary tabular-nums">{i + 1}</span>
            <Face who={w} size="size-7" />
            <div className="relative h-6 flex-1 overflow-hidden rounded-md bg-background-secondary-default">
              <span className={cx("fx-bar absolute inset-y-0 start-0 rounded-md", i === 0 ? "bg-chart-2" : "bg-chart-1")} style={vars({ width: `${(km / 42.1) * 100}%`, "--i": i })} />
              <span className="relative ms-2 text-caption-1-semibold leading-6 text-text-primary">{w === "ann" ? "You" : PEOPLE[w].name.split(" ")[0]}</span>
            </div>
            <span className="w-14 text-end text-caption-1-semibold text-text-primary tabular-nums">{km} km</span>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 69 · Birthday reminder. Tapping "Send wishes" drops confetti and the cake
   bounces — exaggeration, earned by a real moment. */
export function BirthdayReminder() {
  const [k, setK] = useState(0);
  return (
    <FxCard label="Birthday" className="relative flex items-center gap-4 overflow-hidden p-4">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
        <Shot slug="birthday-cake" className={k ? "sc-boop" : undefined} key={k} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-body-semibold text-text-primary">It&apos;s Zara&apos;s birthday 🎂</p>
        <p className="text-caption-1-medium text-text-tertiary">Turning 29 · 42 friends sent wishes</p>
        <Button size="small" className="mt-2" onClick={() => setK((x) => x + 1)}>{k ? "Wishes sent 🎉" : "Send wishes"}</Button>
      </div>
      {k ? (
        <span key={k} className="fx-confetti pointer-events-none absolute inset-0" data-replay="" aria-hidden>
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={vars({ "--x": `${(i * 29) % 100}%`, "--c": `var(--color-chart-${(i % 5) + 1})`, "--delay": `${i * 40}ms`, "--d": "1400ms", "--drift": `${(i % 2 ? 1 : -1) * 24}px`, "--spin": "480deg" })} />
          ))}
        </span>
      ) : null}
    </FxCard>
  );
}

/* 70 · Privacy settings. Switches slide; the lock icon closes with a small
   squash when the account goes private. */
export function PrivacySettings() {
  const [priv, setPriv] = useState(false);
  const [hide, setHide] = useState(true);
  const [tags, setTags] = useState(true);
  return (
    <FxCard label="Privacy" className="flex flex-col gap-1 p-5">
      <div className="mb-2 flex items-center gap-3">
        <span key={String(priv)} className={cx("grid size-11 place-items-center rounded-2xl", priv ? "sc-boop bg-status-blue-background text-status-blue-text" : "bg-background-secondary-default text-foreground-icon-secondary")}>
          <RiLockLine className="size-5" aria-hidden />
        </span>
        <div>
          <p className="text-headline-semibold text-text-primary">Privacy</p>
          <p className="text-caption-1-medium text-text-tertiary">{priv ? "Only approved followers see your posts" : "Anyone can see your posts"}</p>
        </div>
      </div>
      {([
        ["Private account", priv, setPriv],
        ["Hide like counts", hide, setHide],
        ["Review tags before they appear", tags, setTags],
      ] as const).map(([label, val, set]) => (
        <div key={label} className="flex items-center justify-between gap-3 border-t border-separator-border py-3">
          <span className="text-body-2-medium text-text-primary">{label}</span>
          <Switch isSelected={val} onChange={set} aria-label={label} />
        </div>
      ))}
    </FxCard>
  );
}

/* 71 · Blocked / sensitive content. The blurred photo is staged behind a calm
   notice; revealing it unblurs on a slow out. */
export function SensitiveContent() {
  const [show, setShow] = useState(false);
  return (
    <FxCard label="Sensitive content" className="relative aspect-[4/5]">
      <Shot slug="festival" className={cx("transition-[filter,scale] duration-700 [transition-timing-function:var(--fx-out)]", show ? "" : "scale-110 blur-2xl")} />
      {!show ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-text-primary/30 p-6 text-center">
          <RiEyeOffLine className="size-8 text-text-white" aria-hidden />
          <p className="text-headline-semibold text-text-white">Flashing lights</p>
          <p className="max-w-60 text-body-2-regular text-text-white/80">This video contains strobe effects that may affect people with photosensitivity.</p>
          <Button variant="secondary" size="small" onClick={() => setShow(true)}>Show anyway</Button>
        </div>
      ) : (
        <button type="button" onClick={() => setShow(false)} className={cx("fx-glass absolute bottom-3 start-3 cursor-pointer rounded-full px-3 py-1 text-caption-1-semibold text-text-white", FOCUS)}>Hide again</button>
      )}
    </FxCard>
  );
}

/* 72 · Report flow. Steps change pose to pose; the selected reason squashes
   its radio. */
export function ReportFlow() {
  const [reason, setReason] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const reasons = ["Spam", "Harassment", "False information", "Something else"];
  if (done)
    return (
      <FxCard label="Report" className="flex min-h-72 flex-col items-center justify-center gap-3 p-6 text-center">
        <span className="nw-done grid size-14 place-items-center rounded-full bg-status-lime-background text-status-lime-text" data-play=""><RiShieldCheckLine className="size-7" aria-hidden /></span>
        <p className="text-headline-semibold text-text-primary">Thanks for telling us</p>
        <p className="text-body-2-regular text-text-secondary">We&apos;ll review it within 24 hours. You won&apos;t see posts from this account meanwhile.</p>
        <Button size="small" variant="secondary" onClick={() => { setDone(false); setReason(null); }}>Done</Button>
      </FxCard>
    );
  return (
    <FxCard label="Report" className="flex min-h-72 flex-col gap-3 p-5">
      <p className="flex items-center gap-2 text-headline-semibold text-text-primary"><RiFlagLine className="size-5 text-text-error-primary" aria-hidden />Report post</p>
      <p className="text-body-2-regular text-text-secondary">Why are you reporting this? The author won&apos;t know.</p>
      <div role="radiogroup" aria-label="Reason" className="flex flex-col gap-1.5">
        {reasons.map((r) => (
          <button key={r} type="button" role="radio" aria-checked={reason === r} onClick={() => setReason(r)} className={cx("flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-start text-body-2-medium transition-colors", reason === r ? "border-accent-500 text-text-primary" : "border-border-button-default text-text-secondary hover:border-border-button-hover", FOCUS)}>
            <span key={String(reason === r)} className={cx("grid size-4 place-items-center rounded-full border-2", reason === r ? "sc-boop border-accent-500" : "border-border-button-default")}>
              {reason === r ? <span className="size-2 rounded-full bg-accent-500" /> : null}
            </span>
            {r}
          </button>
        ))}
      </div>
      <Button variant="danger" disabled={!reason} onClick={() => setDone(true)} className="mt-auto">Submit report</Button>
    </FxCard>
  );
}

/* 73 · Empty feed. The camera floats while it waits — secondary action — and
   the only call to action is the obvious one. */
export function EmptyFeed() {
  return (
    <FxCard label="Empty feed" className="flex min-h-72 flex-col items-center justify-center gap-3 p-8 text-center">
      <span className="sc-hover-float grid size-16 place-items-center rounded-3xl bg-background-secondary-default text-foreground-icon-secondary"><RiCameraLine className="size-8" aria-hidden /></span>
      <p className="text-headline-semibold text-text-primary">Your feed is quiet</p>
      <p className="max-w-64 text-body-2-regular text-text-secondary">Follow a few people you know and their posts will show up here.</p>
      <Button leadingIcon={RiUserHeartLine}>Find friends</Button>
    </FxCard>
  );
}

/* 74 · Loading skeleton post. A shimmer sweep at constant speed; no other
   motion, because nothing has arrived yet. */
export function SkeletonPost() {
  return (
    <FxCard label="Loading post" className="flex flex-col gap-3 p-4" lift={false}>
      <div className="flex items-center gap-3" aria-hidden>
        <span className="sc-skel size-9 rounded-full" />
        <span className="flex flex-1 flex-col gap-1.5"><span className="sc-skel h-3 w-1/3 rounded" /><span className="sc-skel h-2.5 w-1/4 rounded" /></span>
      </div>
      <span className="sc-skel aspect-[4/3] w-full rounded-2xl" aria-hidden />
      <span className="sc-skel h-3 w-3/4 rounded" aria-hidden />
      <span className="sc-skel h-3 w-1/2 rounded" aria-hidden />
      <span className="sr-only" role="status">Loading post</span>
    </FxCard>
  );
}

/* 75 · Offline. The feed stays readable from cache; the banner explains, and
   pull-to-retry bounces the icon — squash & stretch on a recovery. */
export function OfflineFeed() {
  const [k, setK] = useState(0);
  return (
    <FxCard label="Offline" className="flex flex-col gap-3 p-4">
      <div className="flex items-center gap-3 rounded-2xl bg-status-yellow-background p-3 text-status-yellow-text">
        <RiWifiOffLine key={k} className={cx("size-5 shrink-0", k && "sc-boop")} aria-hidden />
        <p className="min-w-0 flex-1 text-caption-1-semibold">You&apos;re offline. Showing posts saved 12 min ago.</p>
        <button type="button" onClick={() => setK((x) => x + 1)} className={cx("cursor-pointer rounded-md text-caption-1-bold underline underline-offset-2", FOCUS)}>Retry</button>
      </div>
      <div className="flex items-center gap-3 opacity-70">
        <div className="relative size-16 shrink-0 overflow-hidden rounded-xl grayscale"><Shot slug="hike-ridge" /></div>
        <div className="min-w-0">
          <Who who="leo" meta="cached" size="size-6" />
          <p className="mt-1 truncate text-caption-1-regular text-text-secondary">Sea of clouds at 6am, worth every step.</p>
        </div>
      </div>
    </FxCard>
  );
}

/* 76 · Caught up. The check lands with a squash and draws itself — then the
   feed honestly says there is nothing new. */
export function CaughtUp() {
  return (
    <FxCard label="All caught up" className="flex flex-col items-center gap-3 p-8 text-center">
      <span className="nw-done grid size-16 place-items-center rounded-full bg-status-lime-background">
        <svg viewBox="0 0 24 24" className="size-8 text-status-lime-text" aria-hidden>
          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="nw-done-mark" />
        </svg>
      </span>
      <p className="text-headline-semibold text-text-primary">You&apos;re all caught up</p>
      <p className="text-body-2-regular text-text-secondary">You&apos;ve seen every new post from the past 3 days.</p>
      <button type="button" className={cx("cursor-pointer rounded-md text-body-2-semibold text-accent-500", FOCUS)}>View older posts</button>
    </FxCard>
  );
}

/* 77 · Book club event, 4:3, with a countdown and capacity bar. The bar fills
   with a spring and the "3 spots left" chip wiggles — anticipation of scarcity. */
export function BookClubEvent() {
  return (
    <FxCard label="Book club event" className="flex flex-col sm:flex-row">
      <div className="relative aspect-[4/3] sm:aspect-auto sm:w-1/2">
        <Shot slug="book-club" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2">
          <RiCalendarEventLine className="size-4 text-accent-500" aria-hidden />
          <span className="text-caption-1-semibold text-accent-500">Thu, Dec 10 · 19:30</span>
        </div>
        <p className="text-title-3-semibold text-text-primary">Slow Readers: “Klara and the Sun”</p>
        <p className="text-body-2-regular text-text-secondary">Tea, biscuits and one very good robot. Hosted by Amara.</p>
        <div className="mt-auto">
          <div className="flex items-center justify-between">
            <span className="text-caption-1-medium text-text-tertiary">17 of 20 seats</span>
            <span className="fx-wiggle inline-block"><Chip color="orange" variant="caption">3 spots left</Chip></span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-background-secondary-default">
            <span className="fx-bar block h-full rounded-full bg-status-orange-text" style={{ width: "85%" }} />
          </div>
        </div>
        <Button>Save my seat</Button>
      </div>
    </FxCard>
  );
}
