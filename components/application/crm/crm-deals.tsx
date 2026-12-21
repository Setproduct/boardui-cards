"use client";

import { useState } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiBuilding2Line } from "@/components/foundations/icons/remix/RiBuilding2Line";
import { RiCalendarCheckLine } from "@/components/foundations/icons/remix/RiCalendarCheckLine";
import { RiCheckboxCircleFill } from "@/components/foundations/icons/remix/RiCheckboxCircleFill";
import { RiGlobalLine } from "@/components/foundations/icons/remix/RiGlobalLine";
import { RiGroupLine } from "@/components/foundations/icons/remix/RiGroupLine";
import { RiMoneyDollarCircleLine } from "@/components/foundations/icons/remix/RiMoneyDollarCircleLine";
import { RiQuillPenLine } from "@/components/foundations/icons/remix/RiQuillPenLine";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiTimeLine } from "@/components/foundations/icons/remix/RiTimeLine";
import { Button } from "@/components/base/buttons/button";
import { Chip, type ChipColor } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Faces, Photo, usd, vars } from "@/components/application/gallery/fx-kit";
import { ART } from "./crm-art";
import { Img } from "@/components/foundations/image/img";

/* 06 — Deal hero, 16:9. A cinematic photo, the value and one CTA. */
export function DealHero() {
  return (
    <FxCard label="Deal: Nordlicht enterprise rollout" className="aspect-[16/9] min-h-[21.5rem] text-text-white">
      <Photo src={ART.handshake} />
      <div className="fx-scrim-s absolute inset-0" />
      <div className="relative flex h-full max-w-[60%] flex-col p-6">
        <span className="w-fit rounded-full fx-glass px-2.5 py-1 text-caption-1-semibold">Negotiation · 80%</span>
        <p className="mt-auto text-body-medium opacity-80">Nordlicht AG</p>
        <p className="text-title-1-semibold">Enterprise rollout, 1,200 seats</p>
        <p className="mt-2 text-display-4-semibold tabular-nums">{usd(486000)}</p>
        <div className="mt-4 flex items-center gap-3">
          <Button size="small" trailingIcon={RiArrowRightLine} className="fx-cta">
            Open deal
          </Button>
          <span className="text-caption-1-medium opacity-80">Close by Dec 19</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 07 — Stage tracker. The token hops between stages: squash on take-off and landing. */
const STAGES = ["Lead", "Qualified", "Demo", "Proposal", "Won"];

export function StageTracker() {
  const [stage, setStage] = useState(2);
  const [moving, setMoving] = useState(false);
  const go = (next: number) => {
    if (next === stage) return;
    setStage(next);
    setMoving(false);
    requestAnimationFrame(() => setMoving(true));
  };
  const pct = (stage / (STAGES.length - 1)) * 100;
  return (
    <FxCard label="Deal stage tracker" className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Harbor &amp; Co.</p>
          <p className="mt-1 text-title-3-semibold text-text-primary">Fleet analytics pilot</p>
        </div>
        <p className="text-title-3-semibold text-text-primary tabular-nums">{usd(72000)}</p>
      </div>
      <div className="relative mt-8 px-3">
        <div className="h-1.5 rounded-full bg-background-tertiary-default" />
        <div className="absolute inset-y-0 start-3 h-1.5 rounded-full bg-accent-500 transition-[width] duration-500 ease-[cubic-bezier(0.77,0,0.175,1)]" style={{ width: `calc((100% - 1.5rem) * ${pct / 100})` }} />
        <div
          className="fx-token absolute -top-[9px]"
          data-moving={moving}
          style={{ insetInlineStart: `calc(0.75rem + (100% - 1.5rem) * ${pct / 100} - 12px)` }}
          onAnimationEnd={() => setMoving(false)}
        >
          <span className="fx-token-dot block size-6 rounded-full border-4 border-background-primary-default bg-accent-500 shadow-md" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-5 gap-1" role="radiogroup" aria-label="Stage">
        {STAGES.map((name, index) => (
          <button
            key={name}
            type="button"
            role="radio"
            aria-checked={index === stage}
            onClick={() => go(index)}
            className={cx(
              "rounded-md py-1 text-caption-1-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-border-focus-ring",
              index === stage ? "text-text-primary" : index < stage ? "text-text-secondary" : "text-text-tertiary hover:text-text-secondary",
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="mt-3 border-t border-separator-border pt-3 text-body-2-regular text-text-secondary">
        Click a stage. The token squashes on take-off, stretches in the air, and squashes again on landing.
      </p>
    </FxCard>
  );
}

/* 08 — Closed-won celebration. Exaggerated stamp, confetti on arcs. */
const CONFETTI = Array.from({ length: 18 }, (_, i) => ({
  x: `${(i * 53) % 100}%`,
  c: `var(--color-chart-${(i % 5) + 1})`,
  drift: `${((i * 37) % 80) - 40}px`,
  spin: `${360 + ((i * 97) % 360)}deg`,
  delay: `${500 + ((i * 61) % 400)}ms`,
  d: `${1500 + ((i * 113) % 900)}ms`,
}));

export function DealWon() {
  const [round, setRound] = useState(0);
  return (
    <FxCard label="Deal won: Lumen Health" className="flex flex-col">
      <div className="relative aspect-[16/9] overflow-hidden">
        <Photo src={ART.team} />
        <div key={`c${round}`} className="fx-confetti pointer-events-none absolute inset-0" data-replay={round ? "" : undefined} aria-hidden>
          {CONFETTI.map((piece, index) => (
            <i key={index} style={vars({ "--x": piece.x, "--c": piece.c, "--drift": piece.drift, "--spin": piece.spin, "--delay": piece.delay, "--d": piece.d })} />
          ))}
        </div>
        <span
          key={`s${round}`}
          data-replay={round ? "" : undefined}
          className="fx-stamp absolute end-5 top-5 rounded-xl border-4 border-text-white px-3 py-1 text-title-1-bold uppercase tracking-widest text-text-white shadow-lg"
        >
          Won
        </span>
      </div>
      <div className="flex items-center gap-4 p-5">
        <RiCheckboxCircleFill className="size-10 shrink-0 text-status-lime-text" aria-hidden />
        <div className="min-w-0 flex-1">
          <p className="text-headline-semibold text-text-primary">Lumen Health signed</p>
          <p className="text-body-regular text-text-secondary">{usd(214000)} ARR · 3-year term · 41 days to close</p>
        </div>
        <Button size="small" variant="secondary" leadingIcon={RiRefreshLine} onClick={() => setRound((r) => r + 1)}>
          Replay
        </Button>
      </div>
    </FxCard>
  );
}

/* 09 — Contract as a ticket, 4:5. Perforation via mask, a signature checklist. */
export function ContractTicket() {
  const signers = [
    { name: "Elena Hartmann", done: true },
    { name: "Marcus Reed", done: true },
    { name: "Legal, Nordlicht", done: false },
  ];
  return (
    <FxCard label="Contract awaiting signatures" lift={false} className="fx-ticket !rounded-3xl" >
      <div className="relative aspect-[4/3]">
        <Photo src={ART.contract} />
        <span className="absolute start-4 top-4 inline-flex items-center gap-1 rounded-full fx-glass-solid px-2.5 py-1 text-caption-1-semibold text-text-primary">
          <RiQuillPenLine className="size-3.5" aria-hidden /> 2 of 3 signed
        </span>
      </div>
      <div className="mx-5 border-t-2 border-dashed border-separator-border" aria-hidden />
      <div className="p-5">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">MSA · NL-2026-118</p>
        <p className="mt-1 text-title-3-semibold text-text-primary">Master services agreement</p>
        <ul className="fx-stagger mt-3 flex flex-col gap-2" role="list">
          {signers.map((signer, index) => (
            <li key={signer.name} className="flex items-center gap-2 text-body-regular" style={vars({ "--i": index })}>
              <span className={cx("grid size-5 place-items-center rounded-full", signer.done ? "bg-status-lime-background text-status-lime-text" : "border-2 border-dashed border-border-button-hover")}>
                {signer.done ? <RiCheckboxCircleFill className="size-4" aria-hidden /> : null}
              </span>
              <span className={signer.done ? "text-text-secondary" : "text-text-primary"}>{signer.name}</span>
              <span className="ms-auto text-caption-1-medium text-text-tertiary">{signer.done ? "Signed" : "Pending"}</span>
            </li>
          ))}
        </ul>
        <Button size="small" className="mt-4 w-full">Send reminder</Button>
      </div>
    </FxCard>
  );
}

/* 10 — Mini kanban column. Three deals stacked like a hand of cards. */
const COLUMN: { name: string; company: string; value: number; tag: string; color: ChipColor; avatar: string; age: string }[] = [
  { name: "Seat expansion", company: "Kumo Robotics", value: 38000, tag: "Hot", color: "rose", avatar: AVATARS.ann, age: "2d" },
  { name: "EU data residency", company: "Nordlicht AG", value: 124000, tag: "Legal", color: "purple", avatar: AVATARS.michael, age: "6d" },
  { name: "Pilot → annual", company: "Bloom & Stem", value: 12500, tag: "Upsell", color: "cyan", avatar: AVATARS.maria, age: "11d" },
];

export function KanbanColumn() {
  const total = COLUMN.reduce((sum, deal) => sum + deal.value, 0);
  return (
    <FxCard label="Proposal column" className="bg-background-secondary-default p-3">
      <div className="flex items-center justify-between px-2 pb-3 pt-1">
        <p className="inline-flex items-center gap-2 text-headline-semibold text-text-primary">
          <span className="size-2 rounded-full bg-chart-4" aria-hidden /> Proposal
          <span className="text-body-regular text-text-tertiary">{COLUMN.length}</span>
        </p>
        <span className="text-body-medium text-text-secondary tabular-nums">{usd(total, true)}</span>
      </div>
      <ul className="fx-stagger flex flex-col gap-2" role="list">
        {COLUMN.map((deal, index) => (
          <li
            key={deal.name}
            style={vars({ "--i": index })}
            className="group rounded-2xl border border-border-button-default bg-background-primary-default p-3.5 shadow-xs transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:rotate-[-0.6deg] hover:shadow-md"
          >
            <div className="flex items-center justify-between gap-2">
              <Chip color={deal.color} variant="caption">{deal.tag}</Chip>
              <span className="inline-flex items-center gap-0.5 text-caption-1-medium text-text-tertiary">
                <RiTimeLine className="size-3.5" aria-hidden /> {deal.age}
              </span>
            </div>
            <p className="mt-2 text-body-medium text-text-primary">{deal.name}</p>
            <div className="mt-2 flex items-center gap-2">
              <Img src={deal.avatar} alt="" className="size-5 rounded-full object-cover" />
              <span className="truncate text-caption-1-regular text-text-secondary">{deal.company}</span>
              <span className="ms-auto text-body-2-semibold text-text-primary tabular-nums">{usd(deal.value, true)}</span>
            </div>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 11 — Company cover, wide. Firmographics as a bento under a skyline. */
export function CompanyCover() {
  const facts = [
    { icon: RiGroupLine, label: "Employees", value: "4,800" },
    { icon: RiMoneyDollarCircleLine, label: "Revenue", value: "$1.2B" },
    { icon: RiGlobalLine, label: "HQ", value: "Hamburg" },
    { icon: RiBuilding2Line, label: "Industry", value: "Energy" },
  ];
  return (
    <FxCard label="Account: Nordlicht AG" className="fx-fan-host">
      <div className="relative h-40">
        <Photo src={ART.hq} />
        <div className="fx-scrim-b absolute inset-0 opacity-60" />
      </div>
      <div className="relative px-5 pb-5">
        <div className="-mt-8 flex items-end justify-between gap-3">
          <span className="grid size-16 place-items-center rounded-2xl border-4 border-background-primary-default bg-accent-600 text-title-1-bold text-text-white shadow-md">N</span>
          <Faces people={[AVATARS.john, AVATARS.livia, AVATARS.jaydon]} size="size-7" />
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <p className="text-title-2-semibold text-text-primary">Nordlicht AG</p>
          <Chip color="blue" variant="caption">Enterprise</Chip>
        </div>
        <p className="mt-1 text-body-regular text-text-secondary">Grid-scale storage for northern Europe. Customer since 2023.</p>
        <dl className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-xl bg-background-secondary-default p-3">
              <dt className="inline-flex items-center gap-1 text-caption-1-medium text-text-tertiary">
                <Icon className="size-3.5" aria-hidden /> {label}
              </dt>
              <dd className="mt-1 text-headline-semibold text-text-primary">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </FxCard>
  );
}

/* 12 — Renewal countdown. A big tear-off calendar leaf and the health behind it. */
export function RenewalCountdown() {
  return (
    <FxCard label="Renewal in 23 days" className="flex aspect-square flex-col p-5">
      <div className="flex items-center justify-between">
        <p className="inline-flex items-center gap-1.5 text-body-medium text-text-secondary">
          <RiCalendarCheckLine className="size-4" aria-hidden /> Renewal
        </p>
        <Chip color="yellow" variant="caption">At risk</Chip>
      </div>
      <div className="fx-float mx-auto my-auto w-32 overflow-hidden rounded-2xl border border-border-button-default bg-background-primary-default text-center shadow-lg">
        <p className="bg-status-rose-text py-1.5 text-caption-1-bold uppercase tracking-widest text-text-white">Days left</p>
        <p className="py-3 text-display-2-bold text-text-primary tabular-nums">23</p>
      </div>
      <p className="text-headline-semibold text-text-primary">Bloom &amp; Stem · {usd(48000)}</p>
      <div className="mt-2 flex gap-1" aria-label="Health: usage down, 2 tickets open, champion left">
        {["bg-status-rose-text", "bg-status-yellow-text", "bg-status-yellow-text", "bg-status-lime-text", "bg-background-tertiary-default"].map((tone, index) => (
          <span key={index} className={cx("fx-bar h-1.5 flex-1 rounded-full", tone)} style={vars({ "--i": index })} />
        ))}
      </div>
      <p className="mt-2 text-caption-1-regular text-text-tertiary">Usage −18% · Champion left in Oct</p>
    </FxCard>
  );
}
