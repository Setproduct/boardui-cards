"use client";

import { useEffect, useState, type PointerEvent } from "react";
import { RiArrowDownSLine } from "@/components/foundations/icons/remix/RiArrowDownSLine";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiArrowRightUpLine } from "@/components/foundations/icons/remix/RiArrowRightUpLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiPlayLine } from "@/components/foundations/icons/remix/RiPlayLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiTimeLine } from "@/components/foundations/icons/remix/RiTimeLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { SegmentedControl, SegmentedControlItem } from "@/components/base/segmented-control/segmented-control";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Faces, Photo, vars } from "@/components/application/gallery/fx-kit";
import { EDU } from "./edu-art";
import { Img } from "@/components/foundations/image/img";

export function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cx("fx-stagger inline-flex", className)} aria-label={`${value} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <RiStarFill
          key={i}
          aria-hidden
          className={cx("size-4", i < Math.round(value) ? "text-chart-8" : "opacity-30")}
          style={vars({ "--i": i + 3 })}
        />
      ))}
    </span>
  );
}

/* 01 — Course hero, 16:9. The room sells the course; copy sits in the calm left third. */
export function CourseHero() {
  return (
    <FxCard label="Course: Why people buy" className="flex aspect-[16/9] min-h-[22rem] text-text-white">
      <Photo src={EDU.lecture} alt="Students listening in a sunlit lecture hall" />
      <div className="fx-scrim-s absolute inset-0" />
      <div className="relative flex max-w-lg flex-col p-6 sm:p-8">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full fx-glass px-2.5 py-1 text-caption-1-semibold">
          <span className="size-1.5 rounded-full bg-chart-2" aria-hidden /> Cohort starts Jan 12 · 38 seats left
        </span>
        <div className="mt-auto">
          <p className="text-caption-1-semibold uppercase tracking-wider opacity-80">Seminar · 8 weeks · Certificate</p>
          <h3 className="mt-2 text-title-1-semibold text-balance sm:text-display-4-semibold">Why people buy: behavioural economics</h3>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-body-2-medium">
            <Stars value={4.9} />
            <span className="tabular-nums">4.9 · 12,480 learners</span>
            <Faces people={[AVATARS.ann, AVATARS.livia, AVATARS.john, AVATARS.kianna]} size="size-6" ring="ring-transparent" />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button className="fx-cta" trailingIcon={RiArrowRightLine}>Enroll — $249</Button>
            <Button variant="secondary" leadingIcon={RiPlayLine}>Watch trailer</Button>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 02 — Hardcover. The cover swings open on its spine to show the table of contents. */
export function CourseBook() {
  const chapters = ["Seeing in shapes", "Colour as meaning", "Composition rules", "Breaking them"];
  return (
    <FxCard label="Course book: Visual thinking" className="flex items-center gap-6 !bg-background-secondary-default p-6">
      <div
        tabIndex={0}
        aria-label="Open the book to read the contents"
        className="edu-book relative aspect-[3/4] w-36 shrink-0 rounded-e-xl outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
      >
        <ol className="absolute inset-0 flex flex-col gap-1.5 rounded-e-xl border border-border-button-default bg-background-primary-default p-3 ps-5 text-caption-2-medium text-text-secondary">
          <li className="text-caption-1-semibold text-text-primary">Contents</li>
          {chapters.map((chapter, i) => (
            <li key={chapter} className="flex gap-1.5">
              <span className="text-text-tertiary tabular-nums">{i + 1}</span> {chapter}
            </li>
          ))}
        </ol>
        <div className="edu-book-cover absolute inset-0 overflow-hidden rounded-e-xl rounded-s-sm text-text-white">
          <Photo src={EDU.art} />
          <div className="fx-scrim-b absolute inset-0" />
          <span className="absolute inset-y-0 start-2 w-px bg-text-white opacity-40" aria-hidden />
          <p className="absolute inset-x-4 bottom-3 text-headline-bold leading-tight">Visual thinking</p>
        </div>
      </div>
      <div className="min-w-0">
        <Chip color="purple" variant="caption">Self-paced</Chip>
        <p className="mt-2 text-title-3-semibold text-text-primary">Visual thinking for non-designers</p>
        <p className="mt-1 text-body-2-regular text-text-secondary">Ines Moreau · 4 chapters · 3h 20m</p>
        <p className="mt-3 text-caption-1-medium text-text-tertiary">Hover the book to open it</p>
      </div>
    </FxCard>
  );
}

/* 03 — Tilt poster, 3:4. Leans toward the cursor with a moving glare. */
export function TiltPoster() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 0 });
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    setTilt({ rx: (0.5 - y) * 10, ry: (x - 0.5) * 12, gx: x * 100, gy: y * 100 });
  };
  return (
    <div
      className="edu-tilt"
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0, gx: 50, gy: 0 })}
      style={vars({ "--rx": tilt.rx, "--ry": tilt.ry, "--gx": `${tilt.gx}%`, "--gy": `${tilt.gy}%` })}
    >
      <FxCard label="Masterclass: Brand identity" lift={false} className="aspect-[3/4] text-text-white">
        <Photo src={EDU.designer} alt="Design student drawing on a tablet" />
        <div className="fx-scrim-b absolute inset-0" />
        <div className="edu-tilt-glare pointer-events-none absolute inset-0" aria-hidden />
        <span className="absolute end-4 top-4 rotate-6 rounded-full bg-chart-8 px-3 py-1.5 text-caption-1-bold text-accent-950 shadow-lg">
          Spring ’27
        </span>
        <div className="absolute inset-x-5 bottom-5">
          <p className="text-display-3-bold leading-[0.95] tracking-tight">Design<br />is a verb.</p>
          <div className="mt-4 flex items-end justify-between gap-3 border-t border-text-white/30 pt-3">
            <div>
              <p className="text-headline-semibold">Brand identity masterclass</p>
              <p className="text-body-2-regular opacity-80">12 live sessions · portfolio review</p>
            </div>
            <RiArrowRightUpLine className="size-6 shrink-0" aria-hidden />
          </div>
        </div>
      </FxCard>
    </div>
  );
}

/* 04 — Video lesson, 16:9. Chapter scrubber: hover a chapter, click to jump. */
const CHAPTERS = [
  { at: 0, title: "The problem" },
  { at: 140, title: "Feedback loops" },
  { at: 320, title: "Stocks & flows" },
  { at: 510, title: "Leverage points" },
  { at: 640, title: "Recap" },
];
const LENGTH = 720;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function VideoLesson() {
  const [t, setT] = useState(212);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setT((s) => (s + 1 >= LENGTH ? 0 : s + 1)), 1000);
    return () => clearInterval(id);
  }, [playing]);
  const current = [...CHAPTERS].reverse().find((c) => t >= c.at) ?? CHAPTERS[0];
  return (
    <FxCard label="Video lesson: Systems thinking" className="aspect-[16/9] min-h-[18rem] text-text-white">
      <Photo src={EDU.video} alt="Teacher drawing diagrams on a glass board" />
      <div className="fx-scrim-call absolute inset-0" />
      <div className="absolute start-5 top-5">
        <p className="text-caption-1-semibold uppercase tracking-wider opacity-80">Lesson 4 of 9</p>
        <p className="text-title-3-semibold">Systems thinking on a whiteboard</p>
      </div>
      <button
        type="button"
        aria-label={playing ? "Pause" : "Play"}
        onClick={() => setPlaying((p) => !p)}
        className="edu-play absolute start-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full fx-glass outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
      >
        {playing ? <RiPauseFill className="size-7" aria-hidden /> : <RiPlayFill className="ms-0.5 size-7" aria-hidden />}
      </button>
      <div className="absolute inset-x-5 bottom-4">
        <div className="mb-2 flex items-center justify-between text-caption-1-semibold">
          <span>{current.title}</span>
          <span className="tabular-nums opacity-80">{clock(t)} / {clock(LENGTH)}</span>
        </div>
        <div className="flex gap-1">
          {CHAPTERS.map((chapter, i) => {
            const end = CHAPTERS[i + 1]?.at ?? LENGTH;
            const fill = Math.min(1, Math.max(0, (t - chapter.at) / (end - chapter.at)));
            return (
              <button
                key={chapter.title}
                type="button"
                aria-label={`Jump to ${chapter.title}`}
                onClick={() => setT(chapter.at)}
                className="edu-chapter-btn py-2 outline-none"
                style={{ flexGrow: end - chapter.at, flexBasis: 0 }}
              >
                <span className="edu-chapter relative block h-1 overflow-hidden rounded-full bg-text-white/30">
                  <span className="absolute inset-y-0 start-0 bg-text-white transition-[width] duration-300" style={{ width: `${fill * 100}%` }} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </FxCard>
  );
}

/* 05 — Pricing. Toggle the period: digits drop in and land with a squash. */
export function CoursePricing() {
  const [yearly, setYearly] = useState(true);
  const price = yearly ? 19 : 28;
  return (
    <FxCard label="Plan: Learner Plus" className="flex flex-col p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-headline-semibold text-text-primary">Learner Plus</p>
        <SegmentedControl
          aria-label="Billing period"
          selectedKeys={[yearly ? "y" : "m"]}
          onSelectionChange={(keys) => setYearly([...keys][0] === "y")}
        >
          <SegmentedControlItem id="m">Monthly</SegmentedControlItem>
          <SegmentedControlItem id="y">Yearly</SegmentedControlItem>
        </SegmentedControl>
      </div>
      <div className="mt-6 flex items-end gap-2" aria-live="polite">
        <p className="text-display-2-semibold text-text-primary tabular-nums">
          $<span key={price} className="edu-drop">{price}</span>
        </p>
        <p className="mb-2 text-body-regular text-text-secondary">/ month</p>
        {yearly ? <span className="fx-pop mb-3 ms-auto rounded-full bg-status-lime-background px-2 py-1 text-caption-1-bold text-status-lime-text">Save 32%</span> : null}
      </div>
      <p className="text-caption-1-regular text-text-tertiary">{yearly ? "$228 billed once a year" : "Billed monthly, cancel anytime"}</p>
      <ul className="fx-stagger mt-5 flex flex-col gap-2.5 border-t border-separator-border pt-5" role="list">
        {["All 640 courses and paths", "Offline lessons on mobile", "Graded projects with feedback", "Shareable certificates"].map((feature, i) => (
          <li key={feature} className="flex items-center gap-2.5 text-body-regular text-text-primary" style={vars({ "--i": i })}>
            <span className="grid size-5 place-items-center rounded-full bg-accent-100 text-accent-600"><RiCheckLine className="size-3.5" aria-hidden /></span>
            {feature}
          </li>
        ))}
      </ul>
      <Button className="mt-6 w-full">Start 7-day free trial</Button>
    </FxCard>
  );
}

/* 06 — Syllabus accordion. Lessons follow the header in, a beat late. */
const MODULES = [
  { title: "Foundations", done: 4, lessons: ["What a model is", "Variables & units", "Reading a chart", "Quiz: the basics"] },
  { title: "Probability", done: 2, lessons: ["Coins and dice", "Conditional odds", "Bayes in plain words", "Quiz: odds"] },
  { title: "Inference", done: 0, lessons: ["Samples lie", "Confidence intervals", "A/B tests done right"] },
];

export function SyllabusAccordion() {
  const [open, setOpen] = useState(1);
  return (
    <FxCard label="Syllabus: Statistics for humans" className="p-5">
      <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Syllabus</p>
      <p className="mt-1 text-title-3-semibold text-text-primary">Statistics for humans</p>
      <ul className="mt-4 flex flex-col gap-2" role="list">
        {MODULES.map((module, i) => {
          const isOpen = open === i;
          const pct = module.done / module.lessons.length;
          return (
            <li key={module.title} className="rounded-2xl border border-border-button-default">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-3 rounded-2xl p-3 text-start outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring"
              >
                <svg viewBox="0 0 24 24" className="size-7 shrink-0 -rotate-90" aria-hidden>
                  <circle cx="12" cy="12" r="9" fill="none" strokeWidth="3" className="stroke-chart-track" />
                  <circle cx="12" cy="12" r="9" fill="none" strokeWidth="3" strokeLinecap="round" className="stroke-accent-500" strokeDasharray={56.5} strokeDashoffset={56.5 * (1 - pct)} />
                </svg>
                <span className="flex-1">
                  <span className="block text-body-medium text-text-primary">Module {i + 1} · {module.title}</span>
                  <span className="block text-caption-1-regular text-text-tertiary tabular-nums">{module.done}/{module.lessons.length} lessons</span>
                </span>
                <RiArrowDownSLine className="edu-chev size-5 text-foreground-icon-secondary" data-open={isOpen} aria-hidden />
              </button>
              <div className="edu-acc" data-open={isOpen}>
                <div>
                  {module.lessons.map((lesson, j) => (
                    <p key={lesson} className="flex items-center gap-2 px-4 pb-2.5 ps-[3.25rem] text-body-2-regular text-text-secondary" style={vars({ "--i": j })}>
                      {j < module.done ? <RiCheckLine className="size-4 text-status-lime-text" aria-hidden /> : <RiPlayLine className="size-4 text-foreground-icon-tertiary" aria-hidden />}
                      {lesson}
                    </p>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 07 — Continue learning, a dense list. Bars fill one after another. */
export function ContinueList() {
  const rows = [
    { src: EDU.coding, title: "Python for analysts", lesson: "Lesson 7 · Pandas joins", left: "14 min", pct: 58 },
    { src: EDU.chemistry, title: "Organic chemistry I", lesson: "Lesson 3 · Functional groups", left: "22 min", pct: 24 },
    { src: EDU.music, title: "Music theory", lesson: "Lesson 11 · Cadences", left: "6 min", pct: 91 },
  ];
  return (
    <FxCard label="Continue learning" className="p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-3-semibold text-text-primary">Continue learning</p>
        <a href="#" className="fx-cta inline-flex items-center gap-1 text-body-2-medium text-accent-600 outline-none focus-visible:underline">
          All courses <RiArrowRightLine className="size-4" aria-hidden />
        </a>
      </div>
      <ul className="fx-stagger mt-3 flex flex-col divide-y divide-separator-border" role="list">
        {rows.map((row, i) => (
          <li key={row.title} className="group flex items-center gap-3 py-3" style={vars({ "--i": i })}>
            <div className="relative size-14 shrink-0 overflow-hidden rounded-xl">
              <Img src={row.src} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute inset-0 grid place-items-center bg-foreground-full/30 text-text-white opacity-0 transition-opacity group-hover:opacity-100">
                <RiPlayFill className="size-5" aria-hidden />
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-medium text-text-primary">{row.title}</p>
              <p className="truncate text-caption-1-regular text-text-tertiary">{row.lesson}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-chart-track">
                <div className="fx-bar h-full rounded-full bg-accent-500" style={vars({ "--i": i + 2, width: `${row.pct}%` })} />
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 text-caption-1-medium text-text-secondary tabular-nums">
              <RiTimeLine className="size-3.5" aria-hidden /> {row.left}
            </span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 08 — Subject mosaic, bento. Tiles arrive staggered; arrows anticipate on hover. */
export function SubjectMosaic() {
  const tiles = [
    { src: EDU.robotics, label: "Robotics", count: 42, className: "row-span-2" },
    { src: EDU.chemistry, label: "Chemistry", count: 87 },
    { src: EDU.coding, label: "Code", count: 214 },
    { src: EDU.art, label: "Art", count: 63 },
    { src: EDU.music, label: "Music", count: 58 },
  ];
  return (
    <FxCard label="Explore subjects" className="p-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-body-medium text-text-secondary">Explore</p>
          <p className="text-title-3-semibold text-text-primary">464 courses in 5 subjects</p>
        </div>
      </div>
      <ul className="fx-stagger mt-4 grid h-80 grid-cols-3 grid-rows-2 gap-2" role="list">
        {tiles.map((tile, i) => (
          <li key={tile.label} className={cx("relative overflow-hidden rounded-2xl", tile.className)} style={vars({ "--i": i })}>
            <a href="#" className="fx-cta group block size-full text-text-white outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-border-focus-ring">
              <Img src={tile.src} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="fx-scrim-b absolute inset-0" />
              <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-1">
                <span>
                  <span className="block text-headline-semibold">{tile.label}</span>
                  <span className="block text-caption-1-medium opacity-80 tabular-nums">{tile.count} courses</span>
                </span>
                <RiArrowRightLine className="size-4 shrink-0" aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

