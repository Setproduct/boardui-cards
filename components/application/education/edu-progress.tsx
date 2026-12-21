"use client";

import { useEffect, useRef, useState } from "react";
import { RiAwardFill } from "@/components/foundations/icons/remix/RiAwardFill";
import { RiBookOpenFill } from "@/components/foundations/icons/remix/RiBookOpenFill";
import { RiCodeSSlashFill } from "@/components/foundations/icons/remix/RiCodeSSlashFill";
import { RiDownload2Line } from "@/components/foundations/icons/remix/RiDownload2Line";
import { RiFlashlightFill } from "@/components/foundations/icons/remix/RiFlashlightFill";
import { RiLinkedinBoxFill } from "@/components/foundations/icons/remix/RiLinkedinBoxFill";
import { RiMedalFill } from "@/components/foundations/icons/remix/RiMedalFill";
import { RiMoonClearFill } from "@/components/foundations/icons/remix/RiMoonClearFill";
import { RiPauseFill } from "@/components/foundations/icons/remix/RiPauseFill";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRestartLine } from "@/components/foundations/icons/remix/RiRestartLine";
import { RiRocket2Fill } from "@/components/foundations/icons/remix/RiRocket2Fill";
import { RiShieldStarFill } from "@/components/foundations/icons/remix/RiShieldStarFill";
import { RiTrophyFill } from "@/components/foundations/icons/remix/RiTrophyFill";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, vars } from "@/components/application/gallery/fx-kit";
import { Img } from "@/components/foundations/image/img";

/* 17 — Streak, 1:1. A flame that never stands still; the week fills in order. */
export function StreakFlame() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const today = 4;
  return (
    <FxCard label="Learning streak: 47 days" className="flex aspect-square flex-col items-center p-5 text-center">
      <svg viewBox="0 0 64 80" className="h-16 shrink-0" aria-hidden>
        <path className="edu-flame fill-chart-8" d="M32 4c4 14 22 22 22 44a22 22 0 0 1-44 0c0-10 6-16 10-20 0 8 4 12 8 12-2-14 4-26 4-36z" />
        <path className="edu-flame-inner fill-text-white" style={{ opacity: 0.7 }} d="M32 36c2 8 12 12 12 24a12 12 0 0 1-24 0c0-6 4-10 6-12 1 4 3 6 5 6-1-6 1-12 1-18z" />
      </svg>
      <p className="mt-1 text-title-1-bold text-text-primary tabular-nums">47</p>
      <p className="text-body-2-medium text-text-secondary">day streak</p>
      <ol className="fx-stagger mt-auto flex w-full justify-between pt-3" role="list" aria-label="This week">
        {days.map((d, i) => (
          <li key={i} className="flex flex-col items-center gap-1.5" style={vars({ "--i": i })}>
            <span
              className={cx(
                "grid size-7 place-items-center rounded-full",
                i < today && "bg-status-orange-background text-status-orange-text",
                i === today && "bg-status-orange-text text-text-white ring-4 ring-status-orange-background",
                i > today && "border-2 border-dashed border-border-button-hover",
              )}
            >
              {i <= today ? <RiFlashlightFill className="size-4" aria-hidden /> : null}
            </span>
            <span className="text-caption-2-semibold text-text-tertiary">{d}</span>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 18 — Level up. The XP bar fills, then the badge punches out with exaggeration. */
export function LevelUp() {
  const [replay, setReplay] = useState(0);
  return (
    <FxCard label="Level up: level 12" className="relative flex flex-col items-center overflow-hidden !bg-accent-950 p-6 text-center text-text-white">
      <svg viewBox="0 0 200 200" className="edu-rays pointer-events-none absolute -top-16 start-1/2 -ms-[10rem] size-80 opacity-20" aria-hidden>
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} d="M100 100 L96 0 L104 0 Z" className="fill-chart-8" transform={`rotate(${i * 22.5} 100 100)`} />
        ))}
      </svg>
      <div key={replay} data-replay={replay ? "" : undefined} className="edu-levelup relative mt-2 grid size-24 place-items-center rounded-[1.75rem] bg-chart-8 text-accent-950 shadow-[0_12px_40px_-8px] shadow-chart-8">
        <span className="text-display-4-bold tabular-nums">12</span>
      </div>
      <p className="relative mt-5 text-title-2-semibold">Level up!</p>
      <p className="relative text-body-regular opacity-75">You unlocked “Data Detective” and 2 new paths.</p>
      <div className="relative mt-5 w-full">
        <div className="flex justify-between text-caption-1-semibold opacity-80">
          <span>Lv 12</span>
          <span className="tabular-nums">2,400 / 3,000 XP</span>
        </div>
        <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-text-white/15">
          <div key={replay} className="fx-bar h-full w-4/5 rounded-full bg-chart-8" />
        </div>
      </div>
      <Button size="small" variant="secondary" className="relative mt-5" onClick={() => setReplay((r) => r + 1)}>Replay</Button>
    </FxCard>
  );
}

/* 19 — Learning path. The learner travels a real curve (offset-path) between nodes. */
const PATH = "M 30 250 C 30 170, 150 190, 150 130 S 270 70, 270 20";
const NODES = [
  { at: 0, x: 30, y: 250, label: "Basics" },
  { at: 34, x: 113, y: 179, label: "Loops" },
  { at: 52, x: 150, y: 130, label: "Functions" },
  { at: 74, x: 212, y: 69, label: "Objects" },
  { at: 100, x: 270, y: 20, label: "Project" },
];

export function LearningPath() {
  const [stop, setStop] = useState(2);
  const [moving, setMoving] = useState(false);
  const trackRef = useRef<SVGPathElement>(null);
  /* Snap the stop dots onto the curve itself so walker and dots always agree. */
  const [spots, setSpots] = useState(NODES.map((n) => ({ x: n.x, y: n.y })));
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const total = track.getTotalLength();
    setSpots(NODES.map((n) => {
      const p = track.getPointAtLength((total * n.at) / 100);
      return { x: p.x, y: p.y };
    }));
  }, []);
  const go = (i: number) => {
    setStop(i);
    setMoving(true);
    setTimeout(() => setMoving(false), 1100);
  };
  return (
    <FxCard label="Learning path: JavaScript" className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Path</p>
          <p className="mt-1 text-title-3-semibold text-text-primary">JavaScript from zero</p>
        </div>
        <span className="rounded-full bg-accent-50 px-2.5 py-1 text-caption-1-bold text-accent-600 tabular-nums">{stop + 1} / {NODES.length}</span>
      </div>
      {/* Fixed 300×270 field: offset-path is in px, so the walker and the SVG share one coordinate space.
          `.edu-path-frame` shrinks it below 400px — the card is 248px wide there and the
          drawing is 300. */}
      <div dir="ltr" className="edu-path-frame relative mx-auto mt-3 h-[270px] w-[300px] shrink-0">
        <svg viewBox="0 0 300 270" className="absolute inset-0 size-full overflow-visible" aria-hidden>
          <path ref={trackRef} d={PATH} fill="none" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 12" className="stroke-border-button-hover" />
          <path d={PATH} fill="none" strokeWidth="6" strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={100 - NODES[stop].at} className="stroke-accent-500 transition-[stroke-dashoffset] duration-[1100ms] [transition-timing-function:var(--fx-in-out)]" />
        </svg>
        <div className="edu-walker pointer-events-none absolute left-0 top-0 z-10" data-moving={moving} style={vars({ "--path": `path("${PATH}")`, "--at": `${NODES[stop].at}%` })}>
          <span>
            <Img src={AVATARS.kianna} alt="" className="size-9 -translate-y-5 rounded-full object-cover ring-4 ring-accent-500" />
          </span>
        </div>
        {NODES.map((node, i) => (
          <button
            key={node.label}
            type="button"
            aria-label={`Go to ${node.label}`}
            aria-current={i === stop ? "step" : undefined}
            onClick={() => go(i)}
            className="group absolute -ms-3 -mt-3 outline-none"
            style={{ left: spots[i].x, top: spots[i].y }}
          >
            <span className={cx("block size-6 rounded-full border-4 transition-transform group-hover:scale-125 group-focus-visible:ring-2 group-focus-visible:ring-border-focus-ring", i <= stop ? "border-accent-500 bg-background-primary-default" : "border-border-button-hover bg-background-primary-default")} />
            {/* Labels sit to the right of their dot, except for the last nodes:
                the curve ends at x=270 of a 300px field, so a right-hand label
                ran 2px past the card and got clipped. Those flip to the left. */}
            <span
              className={cx(
                "absolute top-0.5 whitespace-nowrap text-caption-1-semibold",
                spots[i].x > 200 ? "end-7 text-end" : "start-7",
                i === stop ? "text-text-primary" : "text-text-tertiary",
              )}
            >
              {node.label}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-2 text-caption-1-medium text-text-tertiary">Click a stop — the learner hops along the curve.</p>
    </FxCard>
  );
}

/* 20 — Badge shelf, wide. Badges fall in, squash on landing; locked ones wait. */
const BADGES = [
  { icon: RiRocket2Fill, label: "First launch", tone: "bg-status-blue-background text-status-blue-text" },
  { icon: RiMoonClearFill, label: "Night owl", tone: "bg-status-purple-background text-status-purple-text" },
  { icon: RiBookOpenFill, label: "Bookworm", tone: "bg-status-lime-background text-status-lime-text" },
  { icon: RiCodeSSlashFill, label: "100 commits", tone: "bg-status-cyan-background text-status-cyan-text" },
  { icon: RiTrophyFill, label: "Top 1%", tone: "bg-status-yellow-background text-status-yellow-text" },
  { icon: RiShieldStarFill, label: "Mentor", tone: "", locked: true },
];

export function BadgeShelf() {
  return (
    <FxCard label="Achievements" className="p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-3-semibold text-text-primary">Achievements</p>
        <p className="text-body-2-medium text-text-tertiary tabular-nums">5 of 24</p>
      </div>
      <ul className="mt-5 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-6" role="list">
        {BADGES.map((badge, i) => (
          <li key={badge.label} className="edu-land flex flex-col items-center gap-2 text-center" style={vars({ "--i": i })}>
            <span
              className={cx(
                "grid size-14 place-items-center rounded-2xl transition-transform duration-300 hover:-rotate-6 hover:scale-110",
                badge.locked ? "border-2 border-dashed border-border-button-hover text-foreground-icon-quaternary" : cx(badge.tone, "shadow-[inset_0_-4px_0_rgb(0_0_0/0.08)]"),
              )}
            >
              <badge.icon className="size-7" aria-hidden />
            </span>
            <span className={cx("text-caption-1-semibold", badge.locked ? "text-text-tertiary" : "text-text-primary")}>{badge.label}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 h-px bg-separator-border shadow-[0_6px_10px_rgb(0_0_0/0.06)]" aria-hidden />
    </FxCard>
  );
}

/* 21 — Weekly goal rings. Three concentric rings sweep in with slow-in/out. */
export function GoalRings() {
  const rings = [
    { r: 54, value: 0.82, color: "stroke-chart-3", label: "Minutes", text: "246 / 300" },
    { r: 41, value: 0.6, color: "stroke-chart-2", label: "Lessons", text: "9 / 15" },
    { r: 28, value: 1, color: "stroke-chart-4", label: "Quizzes", text: "5 / 5" },
  ];
  return (
    <FxCard label="Weekly goals" className="flex items-center gap-5 p-5">
      <svg viewBox="0 0 128 128" className="size-32 shrink-0 -rotate-90" aria-hidden>
        {rings.map((ring) => {
          const len = 2 * Math.PI * ring.r;
          return (
            <g key={ring.label}>
              <circle cx="64" cy="64" r={ring.r} fill="none" strokeWidth="10" className="stroke-chart-track" />
              <circle cx="64" cy="64" r={ring.r} fill="none" strokeWidth="10" strokeLinecap="round" className={cx("fx-draw", ring.color)} style={vars({ "--len": len, "--to": len * (1 - ring.value) })} />
            </g>
          );
        })}
      </svg>
      <dl className="flex flex-col gap-3">
        <p className="text-headline-semibold text-text-primary">This week</p>
        {rings.map((ring) => (
          <div key={ring.label} className="flex items-center gap-2">
            <span className={cx("size-2.5 rounded-full", ring.color.replace("stroke-", "bg-"))} aria-hidden />
            <dt className="text-body-2-regular text-text-secondary">{ring.label}</dt>
            <dd className="ms-auto ps-3 text-body-2-semibold text-text-primary tabular-nums">{ring.text}</dd>
          </div>
        ))}
      </dl>
    </FxCard>
  );
}

/* 22 — Skill radar. The polygon springs out from the centre. */
const SKILLS = [
  { label: "Listening", v: 0.85 },
  { label: "Speaking", v: 0.55 },
  { label: "Reading", v: 0.9 },
  { label: "Writing", v: 0.62 },
  { label: "Grammar", v: 0.74 },
];

export function SkillRadar() {
  const point = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / SKILLS.length - Math.PI / 2;
    return [100 + Math.cos(a) * 70 * v, 100 + Math.sin(a) * 70 * v] as const;
  };
  const poly = (v: (i: number) => number) => SKILLS.map((_, i) => point(i, v(i)).join(",")).join(" ");
  return (
    <FxCard label="Skill profile" className="p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-3-semibold text-text-primary">English · B2</p>
        <p className="text-caption-1-semibold text-status-lime-text">+8% this month</p>
      </div>
      <svg viewBox="0 0 200 200" className="mx-auto mt-2 w-full max-w-[16rem] overflow-visible" role="img" aria-label={SKILLS.map((s) => `${s.label} ${Math.round(s.v * 100)}%`).join(", ")}>
        {[0.33, 0.66, 1].map((r) => (
          <polygon key={r} points={poly(() => r)} fill="none" className="stroke-separator-border" />
        ))}
        {SKILLS.map((_, i) => {
          const [x, y] = point(i, 1);
          return <line key={i} x1="100" y1="100" x2={x} y2={y} className="stroke-separator-border" />;
        })}
        <g className="edu-radar" style={{ transformOrigin: "100px 100px" }}>
          <polygon points={poly((i) => SKILLS[i].v)} className="fill-accent-500/20 stroke-accent-500" strokeWidth="2" strokeLinejoin="round" />
          {SKILLS.map((s, i) => {
            const [x, y] = point(i, s.v);
            return <circle key={s.label} cx={x} cy={y} r="3.5" className="fill-accent-500" />;
          })}
        </g>
        {SKILLS.map((s, i) => {
          const [x, y] = point(i, 1.28);
          return <text key={s.label} x={x} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-text-secondary text-[9px] font-medium">{s.label}</text>;
        })}
      </svg>
    </FxCard>
  );
}

/* 23 — Focus timer. A real 25-minute pomodoro; the tomato squashes on start. */
const FOCUS = 25 * 60;

export function FocusTimer() {
  const [left, setLeft] = useState(FOCUS);
  const [running, setRunning] = useState(false);
  const [bump, setBump] = useState(0);
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => (s <= 1 ? FOCUS : s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);
  const r = 70;
  const len = 2 * Math.PI * r;
  return (
    <FxCard label="Focus timer" className="flex flex-col items-center !bg-status-rose-background p-5 text-center">
      <p className="text-caption-1-semibold uppercase tracking-wider text-status-rose-text">Deep focus · session 3 of 4</p>
      <div className="relative mt-4 grid size-44 place-items-center">
        <svg viewBox="0 0 160 160" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="80" cy="80" r={r} fill="none" strokeWidth="8" className="stroke-background-primary-default" />
          <circle cx="80" cy="80" r={r} fill="none" strokeWidth="8" strokeLinecap="round" className="edu-ring stroke-status-rose-text" strokeDasharray={len} strokeDashoffset={len * (1 - left / FOCUS)} />
        </svg>
        <div>
          <span key={bump} className={cx("block text-4xl", bump && "edu-squish")} aria-hidden>🍅</span>
          <p className="mt-1 text-title-1-semibold text-text-primary tabular-nums" role="timer" aria-live="off">
            {String(Math.floor(left / 60)).padStart(2, "0")}:{String(left % 60).padStart(2, "0")}
          </p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <Button
          leadingIcon={running ? RiPauseFill : RiPlayFill}
          onClick={() => {
            setRunning((v) => !v);
            setBump((b) => b + 1);
          }}
        >
          {running ? "Pause" : "Start focus"}
        </Button>
        <Button variant="secondary" aria-label="Reset" leadingIcon={RiRestartLine} onClick={() => { setRunning(false); setLeft(FOCUS); }} />
      </div>
    </FxCard>
  );
}

/* 24 — Certificate, landscape 1.414:1 (A-series). The ribbon drops on hover. */
export function Certificate() {
  return (
    <FxCard label="Certificate of completion" className="aspect-[1.414/1] min-h-[21.75rem] bg-background-primary-default p-2">
      <div className="relative flex h-full flex-col rounded-2xl border-2 border-double border-border-button-hover p-6 sm:p-8">
        <div className="edu-ribbon absolute end-8 top-0 w-12 bg-accent-600" aria-hidden />
        <RiMedalFill className="absolute end-[2.35rem] top-6 size-9 text-chart-8" aria-hidden />
        <p className="text-caption-1-semibold uppercase tracking-[0.2em] text-text-tertiary">Certificate of completion</p>
        <p className="mt-auto text-body-regular text-text-secondary">This certifies that</p>
        <p className="font-serif text-display-4-regular italic text-text-primary">Kianna Vaccaro</p>
        <p className="mt-1 max-w-md text-body-regular text-text-secondary">
          completed <span className="text-text-primary">UX Research Fundamentals</span> — 42 hours, 6 graded projects, with distinction.
        </p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-4">
          <div>
            <p className="font-serif text-title-3-regular italic text-text-primary">Dr. M. Ekström</p>
            <p className="border-t border-separator-border pt-1 text-caption-2-medium text-text-tertiary">Program director · Nov 28, 2026</p>
          </div>
          <div className="flex gap-1.5">
            <Button size="small" variant="secondary" aria-label="Download PDF" leadingIcon={RiDownload2Line} />
            <Button size="small" leadingIcon={RiLinkedinBoxFill}>Add to profile</Button>
          </div>
        </div>
        <RiAwardFill className="pointer-events-none absolute bottom-6 start-1/2 size-40 -translate-x-1/2 text-text-primary opacity-[0.03]" aria-hidden />
      </div>
    </FxCard>
  );
}
