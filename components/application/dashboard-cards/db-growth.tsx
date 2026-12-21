"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { RiAdvertisementLine } from "@/components/foundations/icons/remix/RiAdvertisementLine";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiFlaskLine } from "@/components/foundations/icons/remix/RiFlaskLine";
import { RiGiftLine } from "@/components/foundations/icons/remix/RiGiftLine";
import { RiMailOpenLine } from "@/components/foundations/icons/remix/RiMailOpenLine";
import { RiMegaphoneLine } from "@/components/foundations/icons/remix/RiMegaphoneLine";
import { RiSearchLine } from "@/components/foundations/icons/remix/RiSearchLine";
import { RiShareForwardLine } from "@/components/foundations/icons/remix/RiShareForwardLine";
import { RiShoppingBag3Line } from "@/components/foundations/icons/remix/RiShoppingBag3Line";
import { RiUserAddLine } from "@/components/foundations/icons/remix/RiUserAddLine";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  CountUp,
  Delta,
  Eyebrow,
  FOCUS,
  FxCard,
  Head,
  Media,
  Meter,
  Seg,
  Shot,
  chart,
  int,
  linePath,
  money,
  num,
  series,
  tint,
  vars,
} from "@/components/application/dashboard-cards/db-kit";
import { Img } from "@/components/foundations/image/img";

/* 73 · Campaign hero · 9:16 model. Staging: the creative is the hero; the
   one number that matters (ROAS) sits on glass, nothing else moves. */
export function CampaignPoster() {
  return (
    <FxCard label="Spring campaign" className="relative flex aspect-[9/16] max-h-[40rem] flex-col justify-between">
      {(play) => (
        <>
          <div className="db-photo-dim absolute inset-0"><Shot slug="campaign-model" /></div>
          <div className="fx-scrim-b absolute inset-0" />
          <div className="relative flex items-center justify-between p-5">
            <span className="fx-glass-solid rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Campaign · Live</span>
            <span className="fx-glass-solid rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">Day 9/21</span>
          </div>
          <div className="relative grid gap-3 p-5 text-text-white">
            <p className="text-title-2-semibold">Pastel Season</p>
            <div className="fx-glass rounded-2xl p-4">
              <p className="text-caption-1-medium text-text-white/75">Return on ad spend</p>
              <p className="text-display-3-bold tabular-nums"><CountUp to={64} play={play} duration={1300} format={(v) => `${(v / 10).toFixed(1)}×`} /></p>
              <div className="mt-2 grid grid-cols-3 gap-2 text-caption-1-medium">
                <div><p className="text-text-white/70">Spend</p><p className="text-body-2-semibold">$42K</p></div>
                <div><p className="text-text-white/70">Revenue</p><p className="text-body-2-semibold">$269K</p></div>
                <div><p className="text-text-white/70">CTR</p><p className="text-body-2-semibold">3.8%</p></div>
              </div>
            </div>
          </div>
        </>
      )}
    </FxCard>
  );
}

/* 74 · Channel ROAS table. Overlapping action: rows slide in on a stagger;
   the inline bars grow a beat after their row lands. */
export function ChannelTable() {
  const rows = [
    ["Google Ads", 1, 18200, 5.8],
    ["Meta", 2, 14600, 4.1],
    ["TikTok", 3, 9200, 6.4],
    ["Newsletter", 4, 1200, 11.2],
    ["Affiliates", 5, 4800, 3.2],
  ] as const;
  return (
    <FxCard label="Channel performance" className="flex flex-col">
      <div className="p-6 pb-3"><Head title="Channels" sub="Spend and ROAS, last 30 days" icon={RiAdvertisementLine} tone={3} /></div>
      <table className="w-full text-start">
        <thead>
          <tr className="border-y border-separator-border text-caption-1-medium text-text-tertiary">
            <th className="px-6 py-2 text-start font-medium">Channel</th>
            <th className="px-3 py-2 text-end font-medium">Spend</th>
            <th className="w-1/3 px-6 py-2 text-start font-medium">ROAS</th>
          </tr>
        </thead>
        <tbody className="fx-stagger">
          {rows.map(([n, t, s, r], i) => (
            <tr key={n} className="border-b border-separator-border last:border-0 hover:bg-background-secondary-default" style={vars({ "--i": i })}>
              <td className="px-6 py-3"><span className="flex items-center gap-2 text-body-2-medium text-text-primary"><span className="size-2 rounded-full" style={{ background: chart(t) }} />{n}</span></td>
              <td className="px-3 py-3 text-end text-body-2-medium text-text-secondary tabular-nums">{money(s)}</td>
              <td className="px-6 py-3">
                <span className="flex items-center gap-2">
                  <Meter value={(r / 11.2) * 100} tone={t} i={i + 3} className="flex-1" />
                  <span className="w-10 text-end text-caption-1-semibold text-text-primary tabular-nums">{r}×</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </FxCard>
  );
}

/* 75 · A/B test result. Anticipation: the confidence bar fills first; the
   "winner" chip only appears once it crosses 95%. */
export function AbTest() {
  return (
    <FxCard label="A/B test" className="flex flex-col gap-4 p-6">
      <div className="flex items-start justify-between gap-3">
        <Head title="Checkout button copy" sub="Running 14 days · 48,210 visitors" icon={RiFlaskLine} tone={2} />
        <span className="fx-stamp rounded-lg bg-status-lime-background px-2 py-1 text-caption-1-bold text-status-lime-text" style={{ transform: "none" }}>B wins</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[["A", "“Buy now”", 3.42, false], ["B", "“Get it today”", 4.18, true]].map(([k, l, v, w]) => (
          <div key={k as string} className={cx("rounded-2xl border p-4", w ? "border-status-lime-text bg-status-lime-background/40" : "border-border-button-default")}>
            <p className="text-caption-1-semibold text-text-tertiary">Variant {k as string}</p>
            <p className="text-body-2-medium text-text-primary">{l as string}</p>
            <p className="mt-2 text-title-1-bold text-text-primary tabular-nums">{v as number}%</p>
          </div>
        ))}
      </div>
      <div className="grid gap-1.5">
        <div className="flex justify-between text-caption-1-medium"><span className="text-text-secondary">Confidence</span><span className="text-text-primary tabular-nums">98.4%</span></div>
        <span className="relative block h-2.5 overflow-hidden rounded-full bg-chart-track">
          <span className="fx-bar block h-full rounded-full bg-status-lime-text" style={{ width: "98.4%" }} />
          <span className="absolute inset-y-0 w-0.5 bg-text-primary" style={{ insetInlineStart: "95%" }} aria-hidden />
        </span>
      </div>
    </FxCard>
  );
}

/* 76 · Email campaign · envelope. Anticipation: on hover the flap lifts and
   the card nudges up before you click through. */
export function EmailCampaign() {
  return (
    <FxCard label="Newsletter performance" className="db-tilt-host flex flex-col gap-4 p-6">
      <div className="flex items-center gap-4">
        <span className="db-tilt grid size-16 shrink-0 place-items-center rounded-3xl" style={tint(4, 30)}><RiMailOpenLine className="size-8" aria-hidden /></span>
        <div className="min-w-0">
          <Eyebrow>Sent Tue 09:00</Eyebrow>
          <p className="truncate text-body-semibold text-text-primary">The Winter Edit — 12 gifts under $50</p>
          <p className="text-caption-1-medium text-text-tertiary">84,120 recipients</p>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {[["Delivered", 99.2], ["Opened", 48.6], ["Clicked", 9.4], ["Unsub", 0.2]].map(([l, v], i) => (
          <div key={l as string} className="grid gap-1.5">
            <p className="text-caption-2-semibold text-text-tertiary">{l as string}</p>
            <p className="text-body-semibold text-text-primary tabular-nums">{v as number}%</p>
            <Meter value={v as number} tone={i === 3 ? 5 : 4} i={i} />
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 77 · Cohort retention table. Overlapping action: cells resolve on the
   diagonal — each cohort ages one column at a time. */
export function CohortTable() {
  const cohorts = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return (
    <FxCard label="Retention cohorts" className="flex flex-col gap-4 p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-body-semibold text-text-primary">Retention by cohort</h3>
        <span className="text-caption-1-medium text-text-tertiary">% active by month</span>
      </div>
      <div dir="ltr" className="grid gap-1 text-caption-2-semibold" style={{ gridTemplateColumns: "2.5rem repeat(6, minmax(0, 1fr))" }}>
        <span />
        {Array.from({ length: 6 }, (_, i) => <span key={i} className="text-center text-text-tertiary">M{i}</span>)}
        {cohorts.map((c, ci) => (
          <div key={c} className="contents">
            <span className="flex items-center text-text-tertiary">{c}</span>
            {Array.from({ length: 6 }, (_, mi) => {
              if (mi > 5 - ci) return <span key={mi} />;
              const v = mi === 0 ? 100 : Math.round(100 * Math.pow(0.78 + ci * 0.01, mi) - mi * 2);
              return (
                <span key={mi} className="db-cell grid h-8 place-items-center rounded-md tabular-nums" style={{ ...vars({ "--i": ci + mi, "--step": "60ms" }), background: `color-mix(in srgb, var(--color-chart-2) ${v}%, var(--color-background-secondary-default))`, color: v > 55 ? "var(--color-text-white)" : "var(--color-text-primary)" }}>
                  {v}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 78 · Signups vs goal · area + target line. Slow in / out: actuals draw
   on an in-out ease toward a target line already in place. */
export function SignupsGoal() {
  const a = series(30, 13, 20, 6, 1.4);
  const W = 500;
  const H = 160;
  const GOAL = 1500;
  const DONE = 1288;
  /* Share of the month's goal reached, straight from the headline numbers. */
  const share = (DONE / GOAL) * 100;
  const p = linePath(a, W, H, 8, 0, 70);
  /* The pace line runs from the bottom-left to the goal height at the right edge,
     kept inside the viewBox so nothing clips at the top. */
  const paceTop = 12;
  const paceBottom = H - 8;
  return (
    <FxCard label="Signups vs goal" className="flex flex-col gap-3 p-6">
      {(play) => (
        <>
          <div className="flex items-end justify-between">
            <div>
              <Eyebrow>Signups · December</Eyebrow>
              <p className="text-title-1-bold text-text-primary"><CountUp to={DONE} play={play} /> <span className="text-body-medium text-text-tertiary">/ {int(GOAL)}</span></p>
            </div>
            <Head title="" icon={RiUserAddLine} tone={1} className="w-auto" />
          </div>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="h-40 w-full" aria-hidden>
            <line x1="0" y1={paceBottom} x2={W} y2={paceTop} className="stroke-text-tertiary" strokeDasharray="4 6" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <path d={p.area} fill={chart(1)} className="db-area-soft" style={{ opacity: 0 }} />
            <path d={p.d} fill="none" strokeWidth="2.5" stroke={chart(1)} vectorEffect="non-scaling-stroke" pathLength={1} className="fx-draw" style={vars({ "--len": 1, "--to": 0 })} />
          </svg>
          <p className="text-caption-1-medium text-text-tertiary">Dashed line = pace to goal · {share.toFixed(0)}% of {int(GOAL)} reached</p>
        </>
      )}
    </FxCard>
  );
}

/* 79 · Product of the week · 1:1 photo. Secondary action: the product
   floats gently; the sales figure holds still. */
export function TopProduct() {
  return (
    <FxCard label="Top product" className="flex aspect-square flex-col">
      <div className="db-photo-dim relative min-h-0 flex-1 overflow-hidden">
        <Shot slug="product-sneaker" className="db-bob" />
        <span className="fx-glass-solid absolute start-4 top-4 rounded-full px-2.5 py-1 text-caption-1-semibold text-text-primary">#1 this week</span>
      </div>
      <div className="flex items-center justify-between gap-3 p-5">
        <div className="min-w-0">
          <p className="truncate text-body-semibold text-text-primary">Cloudstep Runner · Lilac</p>
          <p className="text-caption-1-medium text-text-tertiary">2,184 sold · {money(283920)}</p>
        </div>
        <Delta value={42.8} className="text-body-semibold" />
      </div>
    </FxCard>
  );
}

/* 80 · Search terms · word bubbles. Squash & stretch: bubbles pop in with a
   squash, biggest first, sized by volume. */
export function SearchTerms() {
  const terms = [["wireless earbuds", 42, 1], ["gift set", 28, 4], ["running shoes", 24, 2], ["serum", 18, 3], ["yoga mat", 14, 5], ["candles", 11, 4], ["tote", 9, 2], ["mug", 7, 1]] as const;
  return (
    <FxCard label="Top search terms" className="flex flex-col gap-4 p-6">
      <Head title="What people search" sub="On-site, last 7 days" icon={RiSearchLine} tone={2} />
      <div className="flex flex-wrap items-center justify-center gap-2">
        {terms.map(([t, v, tone], i) => (
          <span key={t} className="db-pop rounded-full px-3 py-1.5 text-text-primary" style={{ ...vars({ "--i": i, "--step": "70ms" }), ...tint(tone, 18 + v), fontSize: `${12 + v * 0.22}px`, fontWeight: 600 }}>
            {t}
          </span>
        ))}
      </div>
    </FxCard>
  );
}

/* 81 · Referral tree. Arcs: invitations branch out from the referrer on
   curves, one generation at a time. */
export function ReferralTree() {
  const A = Object.values(AVATARS);
  const kids = [[60, 120], [150, 130], [240, 120]];
  const grand = [[30, 200], [90, 200], [130, 205], [170, 205], [220, 200], [270, 200]];
  return (
    <FxCard label="Referral program" className="flex flex-col gap-3 p-6">
      <div className="flex items-center justify-between">
        <Head title="Referrals" sub="1 → 3 → 6 · 10 signups" icon={RiShareForwardLine} tone={4} />
        <Chip variant="caption" color="purple">$240 earned</Chip>
      </div>
      <svg viewBox="0 0 300 230" className="w-full" aria-hidden>
        {kids.map(([x, y], i) => <path key={i} d={`M150 40 Q${(150 + x) / 2} ${y - 60} ${x} ${y}`} fill="none" strokeWidth="2" pathLength={1} className="fx-draw stroke-chart-4" style={{ ...vars({ "--len": 1, "--to": 0 }), animationDuration: "700ms" }} />)}
        {grand.map(([x, y], i) => {
          const [px, py] = kids[Math.floor(i / 2)];
          return <path key={i} d={`M${px} ${py} Q${(px + x) / 2} ${y - 50} ${x} ${y}`} fill="none" strokeWidth="1.5" pathLength={1} className="fx-draw stroke-chart-track" style={{ ...vars({ "--len": 1, "--to": 0 }), animationDelay: "900ms", animationDuration: "700ms" }} />;
        })}
        <image href={A[0]} x="128" y="18" width="44" height="44" clipPath="inset(0 round 50%)" />
        {kids.map(([x, y], i) => <image key={i} href={A[i + 1]} x={x - 16} y={y - 16} width="32" height="32" clipPath="inset(0 round 50%)" className="db-pop" style={vars({ "--i": i, "--step": "120ms" })} />)}
        {grand.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill={chart(4)} opacity="0.6" className="db-pop" style={vars({ "--i": i + 8, "--step": "90ms" })} />)}
      </svg>
    </FxCard>
  );
}

/* 82 · Attribution · journey path. Overlapping action: touchpoints light in
   sequence; credit percentages appear as each one lands. */
export function Attribution() {
  const steps = [["Ad", 22, 3], ["Search", 18, 1], ["Email", 31, 4], ["Direct", 29, 2]] as const;
  return (
    <FxCard label="Attribution" className="flex flex-col gap-4 p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-body-semibold text-text-primary">Path to purchase</h3>
        <span className="text-caption-1-medium text-text-tertiary">Data-driven model</span>
      </div>
      <ol className="flex items-start">
        {steps.map(([l, v, t], i) => (
          <li key={l} className="flex flex-1 items-start last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <span className="db-pop grid size-12 place-items-center rounded-2xl text-caption-1-bold" style={{ ...vars({ "--i": i, "--step": "200ms" }), ...tint(t, 30) }}>{v}%</span>
              <span className="text-caption-1-semibold text-text-secondary">{l}</span>
            </div>
            {i < steps.length - 1 ? <span className="fx-bar mx-1 mt-6 h-0.5 flex-1 rounded-full bg-border-button-hover" style={vars({ "--i": i * 3 + 1 })} /> : null}
          </li>
        ))}
      </ol>
      <p className="text-caption-1-medium text-text-tertiary">Avg. 4.2 touches · 6.8 days from first touch</p>
    </FxCard>
  );
}

/* 83 · Social mentions · sentiment bar. Follow-through: the three segments
   push against each other and settle at their share. */
export function Sentiment() {
  const [src, setSrc] = useState<"all" | "x" | "reddit">("all");
  const data = { all: [64, 24, 12], x: [52, 28, 20], reddit: [71, 21, 8] }[src];
  return (
    <FxCard label="Brand sentiment" className="flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between gap-3">
        <Head title="Brand sentiment" sub="12,480 mentions" icon={RiMegaphoneLine} tone={1} />
        <Seg label="Source" value={src} onChange={setSrc} options={[["all", "All"], ["x", "X"], ["reddit", "Reddit"]]} />
      </div>
      <div className="flex h-10 overflow-hidden rounded-xl">
        {data.map((v, i) => (
          <span key={i} className="grid place-items-center text-caption-1-bold text-text-white transition-[flex-grow] duration-700" style={{ flexGrow: v, flexBasis: 0, background: chart([1, 4, 5][i]), transitionTimingFunction: "var(--fx-spring)" }}>{v}%</span>
        ))}
      </div>
      <div className="flex gap-4 text-caption-1-medium text-text-secondary">
        {["Positive", "Neutral", "Negative"].map((l, i) => <span key={l} className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: chart([1, 4, 5][i]) }} />{l}</span>)}
      </div>
    </FxCard>
  );
}

/* 84 · SEO keyword ranks. Slow in / out: rank lines fall toward position 1
   on a long ease — rising in rank reads as going up. */
export function SeoRanks() {
  const kws = [["dashboard templates", [18, 14, 9, 6, 4, 3], 1], ["react charts", [32, 26, 22, 15, 12, 8], 2], ["admin ui kit", [12, 11, 9, 9, 7, 5], 4]] as const;
  return (
    <FxCard label="Keyword rankings" className="flex flex-col gap-3 p-6">
      <h3 className="text-body-semibold text-text-primary">Keyword positions</h3>
      <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="h-32 w-full" aria-hidden>
        {[1, 10, 20, 30].map((g) => <line key={g} x1="0" x2="300" y1={(g / 34) * 120} y2={(g / 34) * 120} className="stroke-separator-border" strokeDasharray="2 4" />)}
        {kws.map(([k, pts, t], i) => {
          const d = pts.map((p, j) => `${j ? "L" : "M"}${(j / (pts.length - 1)) * 300},${(p / 34) * 120}`).join(" ");
          return <path key={k} d={d} fill="none" strokeWidth="2.5" strokeLinejoin="round" stroke={chart(t)} pathLength={1} className="fx-draw" style={{ ...vars({ "--len": 1, "--to": 0 }), animationDelay: `${200 + i * 200}ms` }} />;
        })}
      </svg>
      <ul className="grid gap-1.5">
        {kws.map(([k, pts, t]) => (
          <li key={k} className="flex items-center gap-2 text-caption-1-medium">
            <span className="size-2 rounded-full" style={{ background: chart(t) }} />
            <span className="flex-1 truncate text-text-primary">{k}</span>
            <span className="text-text-tertiary tabular-nums">#{pts[0]} →</span>
            <span className="text-body-2-semibold text-text-primary tabular-nums">#{pts[pts.length - 1]}</span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 85 · Promo code · ticket stub. Squash & stretch: copying the code squashes
   the button and the "Copied" label lands. */
export function PromoCode() {
  const [copied, setCopied] = useState(false);
  return (
    <FxCard label="Promo code" className="fx-ticket flex flex-col gap-4 p-6" lift={false}>
      <div className="flex items-center justify-between">
        <Head title="WINTER25" sub="25% off · ends Dec 31" icon={RiGiftLine} tone={5} />
        <Chip variant="caption" color="rose">Hot</Chip>
      </div>
      <div className="grid grid-cols-3 gap-3 border-y border-dashed border-separator-border-strong py-4">
        {[["Redeemed", "3,412"], ["Revenue", "$214K"], ["AOV", "$62.7"]].map(([l, v]) => (
          <div key={l}><p className="text-caption-1-medium text-text-tertiary">{l}</p><p className="text-headline-semibold text-text-primary tabular-nums">{v}</p></div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => { navigator.clipboard?.writeText("WINTER25"); setCopied(true); setTimeout(() => setCopied(false), 1600); }}
        className={cx("h-10 cursor-pointer rounded-xl bg-background-secondary-default text-body-2-semibold text-text-primary transition-transform active:scale-95", FOCUS)}
      >
        <span key={String(copied)} className="db-land inline-block">{copied ? "Copied ✓" : "Copy code"}</span>
      </button>
    </FxCard>
  );
}

/* 86 · Abandoned carts · skincare photo. Anticipation: the CTA arrow pulls
   back before it goes (fx-cta). */
export function AbandonedCarts() {
  return (
    <FxCard label="Abandoned carts" className="grid grid-cols-[2fr_3fr]">
      <Media slug="product-skincare" />
      <div className="flex flex-col justify-between gap-4 p-5">
        <div>
          <Eyebrow>Abandoned carts</Eyebrow>
          <p className="text-title-1-bold text-text-primary tabular-nums">1,284</p>
          <p className="text-caption-1-medium text-text-tertiary">{money(96300)} waiting · 21% recovered</p>
        </div>
        <a href="#" className={cx("fx-cta inline-flex items-center gap-1 self-start rounded-lg text-body-2-semibold text-accent-600", FOCUS)}>
          Send reminder <RiArrowRightUpLine className="fx-cta-arrow size-4" aria-hidden />
        </a>
      </div>
    </FxCard>
  );
}

/* 87 · Ad spend pacing · budget burn. Timing: the day marker and the spend
   fill move at different speeds — the gap is overspend. */
export function SpendPacing() {
  const days = series(14, 5, 3, 1.4, 0.15);
  const total = days.reduce((a, b) => a + b, 0);
  return (
    <FxCard label="Ad spend pacing" className="flex flex-col gap-4 p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-body-semibold text-text-primary">Daily spend</h3>
        <span className="text-caption-1-medium text-text-tertiary">{money(total * 1000)} of $60K budget</span>
      </div>
      <div className="flex h-28 items-end gap-1.5">
        {days.map((d, i) => (
          <span key={i} className="fx-bar-y flex-1 rounded-t-md" style={{ ...vars({ "--i": i }), height: `${(d / 6) * 100}%`, background: d > 4 ? chart(5) : chart(3) }} />
        ))}
      </div>
      <div className="flex items-center justify-between text-caption-1-medium">
        <span className="text-text-tertiary">Dec 1</span>
        <span className="rounded-md bg-status-orange-background px-1.5 text-status-orange-text">2 days over cap</span>
        <span className="text-text-tertiary">Dec 14</span>
      </div>
    </FxCard>
  );
}

/* 88 · Store traffic · 9:16 boutique. Secondary action: the footfall
   bars breathe gently while the conversion ring is the primary read. */
export function StoreTraffic() {
  const hours = [12, 18, 26, 40, 52, 48, 44, 58, 66, 50, 34, 20];
  return (
    <FxCard label="Store footfall" className="relative flex aspect-[9/16] max-h-[40rem] flex-col justify-end">
      <div className="db-photo-dim absolute inset-0"><Shot slug="store-front" /></div>
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative m-4 grid gap-3 rounded-3xl fx-glass-solid p-5">
        <div className="flex items-center justify-between">
          <div>
            <Eyebrow>Flagship · Today</Eyebrow>
            <p className="text-title-1-bold text-text-primary tabular-nums">1,842</p>
            <p className="text-caption-1-medium text-text-tertiary">visitors · 23% bought</p>
          </div>
          <RiShoppingBag3Line className="size-7 text-foreground-icon-secondary" aria-hidden />
        </div>
        <div className="flex h-16 items-end gap-1">
          {hours.map((h, i) => <span key={i} className="fx-bar-y flex-1 rounded-t-sm" style={{ ...vars({ "--i": i }), height: `${(h / 66) * 100}%`, background: i === 8 ? chart(1) : `color-mix(in srgb, ${chart(1)} 45%, var(--color-chart-track))` }} />)}
        </div>
        <div className="flex justify-between text-caption-2-medium text-text-tertiary"><span>9am</span><span>Peak 5pm</span><span>9pm</span></div>
      </div>
    </FxCard>
  );
}

/* 89 · Influencer roster. Overlapping action: creator rows stagger in; the
   engagement bar on each follows its row by a beat. */
export function Creators() {
  const rows = [[AVATARS.kianna, "@kianna.v", 482000, 6.2], [AVATARS.livia, "@livia.studio", 214000, 8.4], [AVATARS.aspen, "@aspenruns", 96000, 11.8]] as const;
  return (
    <FxCard label="Creator partnerships" className="flex flex-col gap-3 p-6">
      <h3 className="text-body-semibold text-text-primary">Creators this month</h3>
      <ul className="fx-stagger grid gap-2">
        {rows.map(([a, h, f, e], i) => (
          <li key={h} className="flex items-center gap-3 rounded-2xl bg-background-secondary-default p-2.5" style={vars({ "--i": i })}>
            <Img src={a} alt="" className="size-10 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-2-semibold text-text-primary">{h}</p>
              <p className="text-caption-1-medium text-text-tertiary">{num(f)} followers</p>
            </div>
            <div className="w-20">
              <p className="text-end text-caption-1-semibold text-text-primary tabular-nums">{e}%</p>
              <Meter value={(e / 12) * 100} tone={2} i={i + 3} />
            </div>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 90 · Growth loop · orbit. Arcs: four stages orbit a centre, each badge
   bobbing a half-beat behind the last (secondary action). */
export function GrowthLoop() {
  const stages = [["Acquire", "48K", 1], ["Activate", "41%", 2], ["Retain", "72%", 3], ["Refer", "1.3", 4]] as const;
  return (
    <FxCard label="Growth loop" className="flex flex-col gap-3 p-6">
      <div className="flex items-baseline justify-between">
        <h3 className="text-body-semibold text-text-primary">Growth loop</h3>
        <span className="text-caption-1-medium text-text-tertiary">k-factor 1.3</span>
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-[17rem]">
        <svg viewBox="-100 -100 200 200" className="absolute inset-0" aria-hidden>
          <circle r="70" fill="none" strokeWidth="2" className="stroke-separator-border" strokeDasharray="4 6" />
          <circle r="70" fill="none" strokeWidth="2.5" stroke={chart(1)} className="db-flow" strokeDasharray="30 410" style={{ animationDuration: "4s" }} />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-center">
          <div><p className="text-title-2-bold text-text-primary">{int(62400)}</p><p className="text-caption-1-medium text-text-tertiary">active users</p></div>
        </div>
        {stages.map(([l, v, t], i) => {
          const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
          return (
            <div key={l} className="db-bob absolute -translate-x-1/2 -translate-y-1/2" style={{ ...vars({ "--i": i }), left: `${(50 + Math.cos(a) * 35).toFixed(2)}%`, top: `${(50 + Math.sin(a) * 35).toFixed(2)}%` }}>
              <div className="rounded-2xl border border-border-button-default bg-background-primary-default px-2.5 py-1.5 text-center shadow-sm">
                <p className="text-caption-2-semibold" style={{ color: chart(t, true) }}>{l}</p>
                <p className="text-body-2-bold text-text-primary tabular-nums">{v}</p>
              </div>
            </div>
          );
        })}
      </div>
    </FxCard>
  );
}

