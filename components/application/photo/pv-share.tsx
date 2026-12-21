"use client";

import { useEffect, useState } from "react";
import { RiAwardLine } from "@/components/foundations/icons/remix/RiAwardLine";
import { RiBookmarkFill } from "@/components/foundations/icons/remix/RiBookmarkFill";
import { RiBookmarkLine } from "@/components/foundations/icons/remix/RiBookmarkLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiFileCopyLine } from "@/components/foundations/icons/remix/RiFileCopyLine";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiHeart3Line } from "@/components/foundations/icons/remix/RiHeart3Line";
import { RiMapPinLine } from "@/components/foundations/icons/remix/RiMapPinLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiSendPlaneLine } from "@/components/foundations/icons/remix/RiSendPlaneLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiUserAddLine } from "@/components/foundations/icons/remix/RiUserAddLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Eyebrow,
  FOCUS,
  Faces,
  FxCard,
  GlassButton,
  Media,
  Readout,
  Seg,
  Shot,
  img,
  vars,
} from "@/components/application/photo/pv-kit";
import { Img } from "@/components/foundations/image/img";

/* 21 · Photographer profile · 3:4. Overlapping action: the portfolio strip
   arrives one thumbnail after another; follow and the button squashes as
   the follower count rolls up. */
export function PhotographerProfile() {
  const [following, setFollowing] = useState(false);
  return (
    <FxCard label="Photographer profile: Ines Varga" className="fx-fan-host flex aspect-[3/4] min-h-[31rem] flex-col">
      {(play) => (
        <>
          <Media slug="photographer" ratio="4/3" className="shrink-0">
            <div className="fx-scrim-b absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="flex items-center gap-2">
                <p className="text-title-2-bold text-text-white">Ines Varga</p>
                <span className="grid size-5 place-items-center rounded-full bg-chart-6-active text-text-white" aria-label="Verified"><RiCheckLine className="size-3.5" /></span>
              </div>
              <p className="text-body-2-medium text-text-white/75">Portrait & street · Lisbon</p>
            </div>
          </Media>
          <div className="flex flex-1 flex-col justify-between gap-4 p-5">
            <dl className="grid grid-cols-3 gap-2">
              <div>
                <dt className="text-caption-1-medium text-text-tertiary">Followers</dt>
                <dd className="text-headline-semibold text-text-primary"><CountUp to={following ? 48213 : 48212} play={play} format={(v) => (v > 9999 ? `${(v / 1000).toFixed(1)}k` : String(v))} /></dd>
              </div>
              <div>
                <dt className="text-caption-1-medium text-text-tertiary">Shots</dt>
                <dd className="text-headline-semibold text-text-primary"><CountUp to={1286} play={play} /></dd>
              </div>
              <div>
                <dt className="text-caption-1-medium text-text-tertiary">Awards</dt>
                <dd className="text-headline-semibold text-text-primary"><CountUp to={14} play={play} /></dd>
              </div>
            </dl>
            <ul className="fx-stagger grid grid-cols-4 gap-1.5" aria-label="Recent work">
              {(["neon-street", "tokyo-story", "autumn-portrait", "studio-portrait"] as const).map((s, i) => (
                <li key={s} style={vars({ "--i": i })}>
                  <Img src={img(s)} alt="" className="aspect-square w-full rounded-lg object-cover" />
                </li>
              ))}
            </ul>
            <Button
              variant={following ? "secondary" : "primary"}
              leadingIcon={following ? RiCheckLine : RiUserAddLine}
              onClick={() => setFollowing((v) => !v)}
              aria-pressed={following}
              className="pv-pick w-full"
              data-on={following}
            >
              {following ? "Following" : "Follow"}
            </Button>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 22 · Story · 9:16. Timing: each segment fills at the story's own length;
   hold the card to pause — the bar stops mid-fill instead of resetting. */
const STORY = [
  { s: "tokyo-story", caption: "Shibuya, 23:40", dur: 5 },
  { s: "neon-street", caption: "Rain made it better", dur: 4 },
  { s: "city-dusk", caption: "Last frame of the roll", dur: 4 },
] as const;
export function StoryCard() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const cur = STORY[i];
  return (
    <FxCard label="Story: Night walk" className="relative aspect-[9/16] pv-dark">
      {STORY.map((st, k) => (
        <Img key={st.s} src={img(st.s)} alt="" className={cx("fx-look fx-photo", k === i && "!opacity-100")} data-active={k === i} />
      ))}
      <div className="fx-scrim-call absolute inset-0" />
      <div className="absolute inset-x-3 top-3 flex gap-1" aria-hidden>
        {STORY.map((st, k) => (
          <span
            key={`${st.s}-${k === i ? "live" : k < i ? "done" : "todo"}`}
            className="pv-seg h-0.5 flex-1 overflow-hidden rounded-full bg-text-white/35"
            data-state={k === i ? "live" : k < i ? "done" : "todo"}
            data-paused={paused}
            style={vars({ "--dur": `${st.dur}s` })}
            onAnimationEnd={() => setI((n) => (n + 1) % STORY.length)}
          >
            <i />
          </span>
        ))}
      </div>
      <div className="absolute inset-x-3 top-6 flex items-center gap-2">
        <Img src={AVATARS.kianna} alt="" className="size-8 rounded-full object-cover ring-2 ring-text-white/70" />
        <p className="text-body-2-semibold text-text-white">kianna.frames</p>
        <span className="text-caption-1-medium text-text-white/60">2h</span>
      </div>
      <button
        type="button"
        aria-label={paused ? "Resume story" : "Pause story"}
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
        className={cx("absolute inset-0 cursor-pointer", FOCUS)}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4">
        <p className="text-title-3-semibold text-text-white" aria-live="polite">{cur.caption}</p>
        <div className="pointer-events-auto flex items-center gap-2">
          <span className="fx-glass flex h-10 flex-1 items-center rounded-full px-4 text-body-2-medium text-text-white/70">Reply to Kianna…</span>
          <GlassButton icon={paused ? RiPlayFill : RiPauseFill} label={paused ? "Resume" : "Pause"} onClick={() => setPaused((p) => !p)} />
          <GlassButton icon={RiSendPlaneLine} label="Share" />
        </div>
      </div>
    </FxCard>
  );
}

/* 23 · Feed post · 4:5. Exaggeration: a double-tap heart lands much bigger
   than it needs to, then the like count ticks — joy should be a little loud. */
export function FeedPost() {
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(0);
  const [saved, setSaved] = useState(false);
  const like = () => {
    setLiked(true);
    setBurst((b) => b + 1);
  };
  return (
    <FxCard label="Feed post by Aspen Lubin" className="flex aspect-[4/5] flex-col">
      <div className="flex items-center gap-3 p-4">
        <Img src={AVATARS.aspen} alt="" className="size-9 rounded-full object-cover" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-body-2-semibold text-text-primary">aspen.lubin</p>
          <p className="flex items-center gap-1 truncate text-caption-1-medium text-text-tertiary"><RiMapPinLine className="size-3" aria-hidden />Hallstatt, Austria</p>
        </div>
        <Chip color="soft" variant="caption">Sony A7 IV</Chip>
      </div>
      <button type="button" onDoubleClick={like} aria-label="Double-tap to like" className={cx("relative min-h-0 flex-1 cursor-pointer overflow-hidden", FOCUS)}>
        <Shot slug="kingfisher" />
        {burst ? (
          <span key={burst} className="fx-stamp pointer-events-none absolute inset-0 grid place-items-center" data-replay="" aria-hidden>
            <RiHeart3Fill className="size-24 text-text-white drop-shadow-[0_8px_24px_rgb(0_0_0/0.35)]" />
          </span>
        ) : null}
      </button>
      <div className="flex items-center gap-1 px-2 pt-2">
        <button type="button" aria-pressed={liked} aria-label="Like" onClick={() => (liked ? setLiked(false) : like())} className={cx("lf-save grid size-10 cursor-pointer place-items-center rounded-full", FOCUS)}>
          {liked ? <RiHeart3Fill className="size-6 text-chart-3-active" /> : <RiHeart3Line className="size-6 text-foreground-icon-primary" />}
        </button>
        <button type="button" aria-label="Comment" className={cx("grid size-10 cursor-pointer place-items-center rounded-full", FOCUS)}><RiChat3Line className="size-6 text-foreground-icon-primary" /></button>
        <button type="button" aria-label="Share" className={cx("grid size-10 cursor-pointer place-items-center rounded-full", FOCUS)}><RiSendPlaneLine className="size-6 text-foreground-icon-primary" /></button>
        <button type="button" aria-pressed={saved} aria-label="Save" onClick={() => setSaved((v) => !v)} className={cx("lf-save ms-auto grid size-10 cursor-pointer place-items-center rounded-full", FOCUS)}>
          {saved ? <RiBookmarkFill className="size-6 text-foreground-icon-primary" /> : <RiBookmarkLine className="size-6 text-foreground-icon-primary" />}
        </button>
      </div>
      <p className="px-4 pb-4 text-body-2-medium text-text-primary">
        <span className="text-body-2-semibold tabular-nums">{(2481 + (liked ? 1 : 0)).toLocaleString("en-US")} likes</span>
        <span className="text-text-secondary"> · 1/4000s to catch the dive. 312 frames, this one.</span>
      </p>
    </FxCard>
  );
}

/* 24 · Contest · 16:9. Staging: one finalist sits in the light; the trophy
   stamps in on reveal. The countdown is the only moving number. */
function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : seconds)), 1000);
    return () => clearInterval(id);
  }, [seconds]);
  const h = Math.floor(left / 3600);
  const m = Math.floor((left % 3600) / 60);
  const s = left % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0"));
}
export function ContestCard() {
  const [h, m, s] = useCountdown(2 * 86400 + 4 * 3600 + 1800);
  const days = Math.floor(Number(h) / 24);
  return (
    <FxCard label="Photo contest: Wild Water" className="relative aspect-[4/5] sm:aspect-video">
      <Shot slug="surfer" className="object-[50%_40%]" />
      <div className="fx-scrim-s absolute inset-0 rtl:-scale-x-100" />
      <div className="relative flex h-full max-w-md flex-col justify-between gap-4 p-6">
        <div className="flex items-center gap-2">
          <span className="fx-stamp grid size-12 place-items-center rounded-full bg-chart-8 pv-ink-text shadow-lg" aria-hidden><RiAwardLine className="size-6" /></span>
          <Chip color="yellow" variant="caption">$12,000 in prizes</Chip>
        </div>
        <div>
          <Eyebrow className="text-text-white/70">Open contest · 2,904 entries</Eyebrow>
          <h3 className="mt-1 text-title-1-bold text-balance text-text-white">Wild Water 2026</h3>
          <p className="mt-2 text-body-2-medium text-text-white/75">Waves, rivers, rain. One frame per photographer, judged by three Nat Geo shooters.</p>
          <div className="mt-4 flex items-center gap-2" aria-label={`Closes in ${days} days ${Number(h) % 24} hours ${m} minutes`}>
            {[
              [String(days), "d"],
              [String(Number(h) % 24).padStart(2, "0"), "h"],
              [m, "m"],
              [s, "s"],
            ].map(([v, u]) => (
              <span key={u} className="fx-glass flex h-12 min-w-12 flex-col items-center justify-center rounded-xl px-2 text-text-white">
                <span className="text-headline-semibold tabular-nums leading-none">{v}</span>
                <span className="text-caption-2-semibold text-text-white/60">{u}</span>
              </span>
            ))}
          </div>
          <Button className="mt-5">Submit a frame</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 25 · Wedding package · split 3:2. Anticipation: the CTA arrow pulls back
   before it moves forward. Picking a package re-totals with a soft roll. */
const PACKS = {
  half: { label: "Half day", price: 1800, hours: 5, photos: 300 },
  full: { label: "Full day", price: 2900, hours: 10, photos: 650 },
  film: { label: "Full + film", price: 3600, hours: 10, photos: 700 },
} as const;
export function WeddingPackage() {
  const [p, setP] = useState<keyof typeof PACKS>("full");
  const pk = PACKS[p];
  return (
    <FxCard label="Wedding photography package" className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr]">
      <div className="relative aspect-[3/2] md:aspect-auto md:min-h-80">
        <Shot slug="wedding" />
        <div className="absolute start-3 top-3 flex gap-2">
          <Readout><RiStarFill className="size-3.5 text-chart-8" />4.98 · 212 couples</Readout>
        </div>
      </div>
      <div className="flex flex-col justify-between gap-5 p-6">
        <div>
          <Eyebrow>Olive & Linen Studio</Eyebrow>
          <h3 className="mt-1 text-title-2-bold text-text-primary">Your day, unposed</h3>
          <p className="mt-2 text-body-2-regular text-text-secondary">Two shooters, a film camera for the quiet moments, and an online gallery in three weeks.</p>
        </div>
        <Seg label="Package" value={p} onChange={setP} options={(Object.keys(PACKS) as (keyof typeof PACKS)[]).map((k) => [k, PACKS[k].label] as const)} className="w-full" />
        <dl className="grid grid-cols-3 gap-3 rounded-2xl bg-background-secondary-default p-3">
          {[
            ["Coverage", `${pk.hours} h`],
            ["Photos", `${pk.photos}+`],
            ["Delivery", "3 weeks"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="text-caption-1-medium text-text-tertiary">{k}</dt>
              <dd className="text-body-semibold text-text-primary tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="flex items-center justify-between gap-4">
          <p className="text-title-2-bold text-text-primary tabular-nums" aria-live="polite">${pk.price.toLocaleString("en-US")}</p>
          <Button className="fx-cta" trailingIcon={RiSendPlaneLine}>Check your date</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 26 · Print on the wall · 4:3. Follow-through: pick a size and the frame
   springs to it while its shadow catches up a beat later. */
const SIZES = {
  s: { label: "30×40", w: 18, price: 49 },
  m: { label: "50×70", w: 26, price: 89 },
  l: { label: "70×100", w: 34, price: 139 },
} as const;
export function WallPrint() {
  const [sz, setSz] = useState<keyof typeof SIZES>("m");
  const [frame, setFrame] = useState<"oak" | "black" | "white">("oak");
  const ring = { oak: "border-chart-8-active", black: "pv-ink-border", white: "border-background-primary-default" }[frame];
  return (
    <FxCard label="Fine-art print preview" className="pv-cq relative aspect-[4/5] sm:aspect-[4/3]">
      <Shot slug="living-wall" className="!transform-none" />
      <div className="absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2">
        <div
          className={cx("pv-print aspect-[3/4] border-[6px] bg-background-primary-default p-[6%]", ring)}
          style={{ width: `${SIZES[sz].w}cqw`, boxShadow: `0 ${SIZES[sz].w / 2}px ${SIZES[sz].w}px -6px rgb(0 0 0 / 0.35)` }}
        >
          <Img src={img("hiker-ridge")} alt="Hiker above the clouds, the print being previewed" className="size-full object-cover" />
        </div>
      </div>
      <div className="absolute inset-x-3 bottom-3">
        <div className="fx-glass-solid flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <p className="text-body-2-semibold text-text-primary">Above the Clouds · Giclée</p>
            <p className="text-caption-1-medium text-text-tertiary tabular-nums">{SIZES[sz].label} cm · ${SIZES[sz].price}</p>
          </div>
          <Seg label="Print size" value={sz} onChange={setSz} options={(Object.keys(SIZES) as (keyof typeof SIZES)[]).map((k) => [k, SIZES[k].label] as const)} />
          <div className="flex gap-1.5" role="radiogroup" aria-label="Frame">
            {(["oak", "black", "white"] as const).map((f) => (
              <button
                key={f}
                type="button"
                role="radio"
                aria-checked={frame === f}
                aria-label={`${f} frame`}
                onClick={() => setFrame(f)}
                className={cx(
                  "size-7 cursor-pointer rounded-full border-4 ring-2 ring-offset-2 ring-offset-background-primary-default transition-shadow",
                  { oak: "border-chart-8-active bg-chart-8", black: "pv-ink-border pv-dark", white: "border-border-button-default bg-background-primary-default" }[f],
                  frame === f ? "ring-accent-500" : "ring-transparent",
                  FOCUS,
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 27 · Client proofing · 1:1. Squash & stretch: each pick check lands,
   squashes and pops back. The counter is the client's real goal. */
const PROOFS = ["wedding", "sunflower", "family-picnic", "autumn-portrait", "still-life", "studio-portrait"] as const;
export function ClientProofing() {
  const [picked, setPicked] = useState<Set<string>>(new Set(["wedding", "sunflower"]));
  const goal = 4;
  return (
    <FxCard label="Client proofing gallery" className="flex aspect-square flex-col">
      <div className="flex items-center justify-between gap-3 p-4 pb-3">
        <div>
          <Eyebrow>Proofing · The Reyes family</Eyebrow>
          <p className="text-headline-semibold text-text-primary">Pick your {goal} favourites</p>
        </div>
        <span className={cx("rounded-full px-2.5 py-1 text-caption-1-bold tabular-nums", picked.size >= goal ? "bg-status-lime-background text-status-lime-text" : "bg-background-secondary-default text-text-secondary")} aria-live="polite">
          {picked.size}/{goal}
        </span>
      </div>
      <ul className="grid flex-1 grid-cols-3 gap-1.5 px-4">
        {PROOFS.map((s) => {
          const on = picked.has(s);
          return (
            <li key={s} className="relative">
              <button
                type="button"
                aria-pressed={on}
                aria-label={`Photo ${s.replace("-", " ")}`}
                onClick={() =>
                  setPicked((prev) => {
                    const n = new Set(prev);
                    if (n.has(s)) n.delete(s);
                    else n.add(s);
                    return n;
                  })
                }
                className={cx("relative block size-full cursor-pointer overflow-hidden rounded-lg", FOCUS)}
              >
                <Img src={img(s)} alt="" className={cx("absolute inset-0 size-full object-cover transition-[filter,transform] duration-300", on ? "scale-[0.96]" : "brightness-90")} />
                <span className={cx("pv-pick absolute end-1.5 top-1.5 grid size-6 place-items-center rounded-full border-2 border-text-white", on ? "bg-accent-500" : "pv-ink-30")} data-on={on}>
                  {on ? <RiCheckLine className="size-4 text-text-white" /> : null}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="p-4">
        <Button className="w-full" disabled={picked.size < goal}>{picked.size < goal ? `${goal - picked.size} more to go` : "Send picks to Ines"}</Button>
      </div>
    </FxCard>
  );
}

/* 28 · Share link · compact. Pose to pose: the copy icon squeezes and becomes
   a check — two key poses, the in-between is just a spring. */
export function ShareLink() {
  const [copied, setCopied] = useState(false);
  const [access, setAccess] = useState<"view" | "download">("view");
  const url = "lumen.photo/g/reyes-family";
  return (
    <FxCard label="Share gallery link" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <div className="flex -space-x-3 rtl:space-x-reverse" aria-hidden>
          {(["family-picnic", "sunflower", "wedding"] as const).map((s, i) => (
            <Img key={s} src={img(s)} alt="" className="size-12 rounded-xl border-2 border-background-primary-default object-cover" style={{ rotate: `${(i - 1) * 6}deg` }} />
          ))}
        </div>
        <div className="min-w-0">
          <p className="truncate text-headline-semibold text-text-primary">Reyes family · June</p>
          <p className="text-caption-1-medium text-text-tertiary">148 photos · expires in 30 days</p>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-xl border border-border-button-default bg-background-secondary-default p-1.5 ps-3">
        <span dir="ltr" className="min-w-0 flex-1 truncate text-body-2-medium text-text-secondary">{url}</span>
        <Button
          size="small"
          variant={copied ? "secondary" : "primary"}
          onClick={() => {
            navigator.clipboard?.writeText(`https://${url}`).catch(() => {});
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          }}
        >
          <span key={String(copied)} className="pv-morph inline-flex items-center gap-1">
            {copied ? <RiCheckLine className="size-4" aria-hidden /> : <RiFileCopyLine className="size-4" aria-hidden />}
            {copied ? "Copied" : "Copy"}
          </span>
        </Button>
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="text-body-2-medium text-text-secondary">Guests can</span>
        <Seg label="Access" value={access} onChange={setAccess} options={[["view", "View"], ["download", "Download"]] as const} />
      </div>
      <div className="fx-fan-host flex items-center gap-2 border-t border-separator-border pt-4">
        <Faces people={[AVATARS.maria, AVATARS.john, AVATARS.livia]} size="size-7" />
        <span className="text-caption-1-medium text-text-tertiary">Viewed by 3 people today</span>
      </div>
    </FxCard>
  );
}

/* 29 · Night sky tour · 16:9. Secondary action: stars twinkle out of phase
   while the main content (date, seats) holds still and readable. */
export function NightTour() {
  return (
    <FxCard label="Astrophotography night tour" className="relative aspect-[4/5] sm:aspect-video xl:aspect-[21/9]">
      <Shot slug="aurora" />
      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} className="pv-star absolute size-1 rounded-full bg-text-white" style={{ left: `${(i * 41 + 7) % 100}%`, top: `${(i * 19 + 3) % 40}%`, ...vars({ "--i": i, "--d": `${2 + (i % 4) * 0.6}s` }) }} aria-hidden />
      ))}
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex flex-wrap gap-2">
            <Readout>Kp 6 forecast</Readout>
            <Readout>New moon</Readout>
          </div>
          <h3 className="text-title-1-bold text-text-white">Aurora night, Lofoten</h3>
          <p className="text-body-2-medium text-text-white/75">Fri 18 Dec · 21:00–03:00 · tripods & thermos included</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-end">
            <p className="text-title-3-semibold text-text-white tabular-nums">€145</p>
            <p className="text-caption-1-medium text-text-white/60">4 of 10 seats left</p>
          </div>
          <Button>Book</Button>
        </div>
      </div>
    </FxCard>
  );
}

/* 30 · Testimonial · quote 4:5. Static by design: a quote card earns trust by
   holding still. The only motion is the shared reveal. */
export function Testimonial() {
  return (
    <FxCard label="Client testimonial" className="pv-dark flex aspect-[4/5] min-h-[29rem] flex-col">
      <Media slug="autumn-portrait" ratio="16/11" className="shrink-0" />
      <figure className="flex flex-1 flex-col justify-between gap-4 p-6">
        <blockquote className="text-title-3-medium text-balance text-text-white">
          “She made our awkward teenager laugh in the first five minutes. Every frame looks like him.”
        </blockquote>
        <figcaption className="flex items-center gap-3">
          <Img src={AVATARS.michael} alt="" className="size-10 rounded-full object-cover" />
          <div>
            <p className="text-body-2-semibold text-text-white">Michael Ekström</p>
            <p className="text-caption-1-medium text-text-white/60">Family session · Oct 2026</p>
          </div>
          <span className="ms-auto flex gap-0.5 text-chart-8" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, i) => <RiStarFill key={i} className="size-4" aria-hidden />)}
          </span>
        </figcaption>
      </figure>
    </FxCard>
  );
}
