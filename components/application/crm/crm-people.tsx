"use client";

import { useState } from "react";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiFlashlightFill } from "@/components/foundations/icons/remix/RiFlashlightFill";
import { RiMailLine } from "@/components/foundations/icons/remix/RiMailLine";
import { RiMapPin2Line } from "@/components/foundations/icons/remix/RiMapPin2Line";
import { RiPhoneLine } from "@/components/foundations/icons/remix/RiPhoneLine";
import { RiRepeatLine } from "@/components/foundations/icons/remix/RiRepeatLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Faces, Photo, vars } from "@/components/application/gallery/fx-kit";
import { ART } from "./crm-art";
import { Img } from "@/components/foundations/image/img";

/* 01 — Portrait contact, 3:4. The photo is the card; facts ride on glass. */
export function ContactPortrait() {
  return (
    <FxCard label="Contact: Elena Hartmann" className="aspect-[3/4] text-text-white">
      <Photo src={ART.elena} alt="Elena Hartmann" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute start-4 top-4 flex items-center gap-1.5 rounded-full fx-glass px-2.5 py-1 text-caption-1-semibold">
        <span className="size-1.5 rounded-full bg-chart-3" aria-hidden />
        Decision maker
      </div>
      <div className="absolute inset-x-3 bottom-3 flex flex-col gap-3 rounded-2xl fx-glass p-4">
        <div>
          <p className="text-title-2-semibold">Elena Hartmann</p>
          <p className="text-body-regular opacity-80">Head of Procurement · Nordlicht AG</p>
        </div>
        <div className="flex items-center gap-2">
          {[RiMailLine, RiPhoneLine, RiChat3Line].map((Icon, index) => (
            <button
              key={index}
              type="button"
              aria-label={["Email", "Call", "Message"][index]}
              className="grid size-9 place-items-center rounded-full fx-glass outline-none transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:ring-2 focus-visible:ring-border-focus-ring"
            >
              <Icon className="size-4" aria-hidden />
            </button>
          ))}
          <span className="ms-auto text-caption-1-medium opacity-80">Last touch 2d ago</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 02 — Business card, 1.75:1, flips in 3D to show the back. */
export function ContactFlip() {
  const [flipped, setFlipped] = useState(false);
  return (
    <FxCard label="Contact card: Marcus Reed" lift={false} className="!overflow-visible !border-0 !bg-transparent">
      <div className="fx-flip aspect-[7/4]" data-flipped={flipped}>
        <div className="fx-flip-inner">
          {/* Only the visible side may be tabbed into. Both sides carry a button,
              so both need the rule; `inert` also keeps the hidden copy out of the
              accessibility tree, which `backface-visibility` does not do. */}
          <div className="fx-flip-face flex overflow-hidden rounded-3xl border border-border-button-default bg-background-primary-default" inert={flipped}>
            <div className="relative w-2/5 shrink-0">
              <Photo src={ART.marcus} alt="Marcus Reed" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col p-5">
              <p className="text-caption-1-semibold uppercase tracking-wider text-accent-600">Champion</p>
              <p className="mt-1 text-title-2-semibold text-text-primary">Marcus Reed</p>
              <p className="text-body-regular text-text-secondary">VP Operations, Harbor &amp; Co.</p>
              <div className="mt-auto flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-caption-1-medium text-text-tertiary">
                  <RiMapPin2Line className="size-3.5" aria-hidden /> Portland, OR
                </span>
                <Button size="xs" variant="secondary" leadingIcon={RiRepeatLine} onClick={() => setFlipped(true)}>
                  Flip
                </Button>
              </div>
            </div>
          </div>
          <div className="fx-flip-face fx-flip-back flex flex-col rounded-3xl bg-accent-950 p-5 text-text-white" inert={!flipped}>
            <div className="flex items-start justify-between">
              <p className="text-headline-semibold">Relationship</p>
              <Button size="xs" variant="ghost" className="!text-text-white" leadingIcon={RiRepeatLine} onClick={() => setFlipped(false)}>
                Back
              </Button>
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-3">
              {[
                ["Deals", "4"],
                ["Won", "$312k"],
                ["Reply", "1.2h"],
              ].map(([term, value]) => (
                <div key={term}>
                  <dt className="text-caption-1-medium opacity-70">{term}</dt>
                  <dd className="text-title-2-semibold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-auto text-body-2-regular opacity-80">
              Prefers calls before 10am PT. Golf on Fridays. Introduced by Ann Press.
            </p>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 03 — Event lanyard badge. Swings and settles on hover (follow-through). */
export function ContactBadge() {
  return (
    <div className="fx-swing-host flex flex-col items-center pt-8">
      <div className="relative">
        <span aria-hidden className="absolute -top-8 start-1/2 h-8 w-1.5 -translate-x-1/2 rounded-full bg-accent-500" />
        <FxCard label="Attendee badge: Aiko Tanaka" lift={false} className="fx-swing w-64 !rounded-[1.75rem]">
          <div className="flex justify-center pt-3">
            <span className="h-2 w-12 rounded-full bg-background-tertiary-default" aria-hidden />
          </div>
          <div className="flex flex-col items-center px-5 pb-5 pt-4 text-center">
            <div className="relative size-28 overflow-hidden rounded-full ring-4 ring-accent-100">
              <Photo src={ART.aiko} alt="Aiko Tanaka" />
            </div>
            <p className="mt-4 text-title-2-semibold text-text-primary">Aiko Tanaka</p>
            <p className="text-body-regular text-text-secondary">CTO · Kumo Robotics</p>
            <div className="mt-4 flex gap-1.5">
              <Chip color="purple" variant="caption">Speaker</Chip>
              <Chip color="lime" variant="caption">Hot lead</Chip>
            </div>
            <div className="mt-5 w-full border-t border-dashed border-separator-border pt-4">
              <div className="fx-dotgrid mx-auto grid h-10 w-full grid-cols-[repeat(28,1fr)] gap-px" aria-hidden>
                {Array.from({ length: 28 }, (_, i) => (
                  <span key={i} className={cx("bg-text-primary", (i * 7) % 3 === 0 ? "opacity-100" : (i * 5) % 4 === 0 ? "opacity-0" : "opacity-60")} />
                ))}
              </div>
              <p className="mt-2 font-mono text-caption-2-medium tracking-widest text-text-tertiary">SAASCONF · 2026 · A-0412</p>
            </div>
          </div>
        </FxCard>
      </div>
    </div>
  );
}

/* 04 — Lead score, 1:1. One big number, a ring and the three reasons why. */
export function LeadScore() {
  const score = 87;
  const radius = 52;
  const length = 2 * Math.PI * radius;
  return (
    <FxCard label="Lead score 87 for Kianna Vaccaro" className="aspect-square p-5">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2.5">
          <Img src={AVATARS.kianna} alt="" className="size-9 rounded-full object-cover" />
          <div className="min-w-0">
            <p className="truncate text-headline-semibold text-text-primary">Kianna Vaccaro</p>
            <p className="truncate text-caption-1-regular text-text-tertiary">Lumen Health · Inbound</p>
          </div>
        </div>
        <div className="relative mx-auto my-auto grid size-36 place-items-center">
          <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90" aria-hidden>
            <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="10" className="stroke-chart-track" />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              className="fx-draw stroke-accent-500"
              style={vars({ "--len": length, "--to": length * (1 - score / 100) })}
            />
          </svg>
          <div className="text-center">
            <p className="text-display-4-semibold text-text-primary tabular-nums">{score}</p>
            <p className="fx-fade-late inline-flex items-center gap-0.5 text-caption-1-semibold text-status-lime-text">
              <RiFlashlightFill className="size-3" aria-hidden /> Sales-ready
            </p>
          </div>
        </div>
        <ul className="fx-stagger flex flex-wrap gap-1.5" role="list">
          {["Pricing page ×4", "Opened 6 emails", "Team of 120"].map((reason, index) => (
            <li key={reason} style={vars({ "--i": index + 6 })}>
              <Chip color="soft" variant="caption">{reason}</Chip>
            </li>
          ))}
        </ul>
      </div>
    </FxCard>
  );
}

/* 05 — Team roster, wide 2:1. Avatars arc on hover; one line per role. */
export function TeamRoster() {
  const people = [
    { src: AVATARS.john, name: "John Clarkson", role: "Account exec", quota: 112 },
    { src: AVATARS.livia, name: "Livia Saris", role: "Solutions", quota: 96 },
    { src: AVATARS.jaydon, name: "Jaydon Aminoff", role: "SDR", quota: 134 },
  ];
  return (
    <FxCard label="Account team" className="fx-fan-host flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Account team</p>
          <p className="mt-1 text-title-3-semibold text-text-primary">Nordlicht AG</p>
        </div>
        <Faces people={[AVATARS.john, AVATARS.livia, AVATARS.jaydon, AVATARS.maria, AVATARS.michael]} />
      </div>
      <ul className="fx-stagger mt-4 flex flex-col divide-y divide-separator-border" role="list">
        {people.map((person, index) => (
          <li key={person.name} className="flex items-center gap-3 py-2.5" style={vars({ "--i": index })}>
            <Img src={person.src} alt="" className="size-8 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-medium text-text-primary">{person.name}</p>
              <p className="text-caption-1-regular text-text-tertiary">{person.role}</p>
            </div>
            <span className={cx("inline-flex items-center gap-0.5 text-caption-1-semibold tabular-nums", person.quota >= 100 ? "text-status-lime-text" : "text-text-secondary")}>
              {person.quota >= 120 ? <RiStarFill className="size-3" aria-hidden /> : null}
              {person.quota}% quota
            </span>
          </li>
        ))}
      </ul>
      <a href="#" className="fx-cta mt-auto inline-flex items-center gap-1 pt-2 text-body-medium text-accent-600 outline-none focus-visible:underline">
        Open org chart <RiArrowRightUpLine className="fx-cta-arrow size-4" aria-hidden />
      </a>
    </FxCard>
  );
}
