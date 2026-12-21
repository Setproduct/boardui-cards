"use client";

import { useState } from "react";
import { RiArrowRightSLine } from "@/components/foundations/icons/remix/RiArrowRightSLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiCodeLine } from "@/components/foundations/icons/remix/RiCodeLine";
import { RiFileCopyLine } from "@/components/foundations/icons/remix/RiFileCopyLine";
import { RiFolder3Fill } from "@/components/foundations/icons/remix/RiFolder3Fill";
import { RiH1 } from "@/components/foundations/icons/remix/RiH1";
import { RiImageLine } from "@/components/foundations/icons/remix/RiImageLine";
import { RiLink } from "@/components/foundations/icons/remix/RiLink";
import { RiListCheck2 } from "@/components/foundations/icons/remix/RiListCheck2";
import { RiLockLine } from "@/components/foundations/icons/remix/RiLockLine";
import { RiPushpinLine } from "@/components/foundations/icons/remix/RiPushpinLine";
import { RiQuoteText } from "@/components/foundations/icons/remix/RiQuoteText";
import { RiSearchLine } from "@/components/foundations/icons/remix/RiSearchLine";
import { RiStarFill } from "@/components/foundations/icons/remix/RiStarFill";
import { RiStarLine } from "@/components/foundations/icons/remix/RiStarLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Kbd } from "@/components/base/kbd/kbd";
import { cx } from "@/utils/cx";
import {
  AVATARS,
  Eyebrow,
  FOCUS,
  Faces,
  FileGlyph,
  FxCard,
  Paper,
  Shot,
  Tick,
  vars,
} from "@/components/application/productivity/pr-kit";
import { Img } from "@/components/foundations/image/img";

/* 25 · Doc cover · 3:2 editorial. Slow in / slow out: the cover settles from
   a slight zoom on hover, like a page being brought closer. */
export function DocCover() {
  const [starred, setStarred] = useState(false);
  return (
    <FxCard label="Doc: The 2025 operating plan" className="flex flex-col">
      <div className="relative aspect-[3/2] overflow-hidden">
        <Shot slug="planner-flatlay" />
        <span className="emoji-badge absolute start-5 bottom-0 size-14 translate-y-1/2 rounded-2xl border border-border-button-default bg-background-primary-default text-[2rem] shadow-sm" aria-hidden>🧭</span>
      </div>
      <div className="flex flex-col gap-3 p-5 pt-10">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-title-3-semibold text-text-primary text-balance">The 2025 operating plan</p>
            <p className="mt-1 text-caption-1-medium text-text-tertiary">Strategy · edited 2h ago by Mara</p>
          </div>
          <button
            type="button"
            aria-pressed={starred}
            aria-label={starred ? "Unstar" : "Star"}
            onClick={() => setStarred((v) => !v)}
            className={cx("lf-save grid size-9 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-background-secondary-default", FOCUS)}
          >
            {starred ? <RiStarFill className="size-5 text-status-yellow-text" aria-hidden /> : <RiStarLine className="size-5 text-foreground-icon-secondary" aria-hidden />}
          </button>
        </div>
        <p className="line-clamp-2 text-body-2-regular text-text-secondary">Three bets, one metric, and what we will stop doing. Read the summary first; the appendix is for the curious.</p>
        <div className="flex items-center gap-2 border-t border-separator-border pt-3">
          <span className="fx-fan-host"><Faces people={[AVATARS.maria, AVATARS.john, AVATARS.livia]} size="size-6" /></span>
          <span className="text-caption-1-medium text-text-tertiary">12 min read · 9 comments</span>
        </div>
      </div>
    </FxCard>
  );
}

/* 26 · Slash command · editor. Pose to pose: the menu grows from the caret
   that summoned it, and the chosen block replaces the slash in one step. */
const BLOCKS = [
  { k: "heading", label: "Heading", hint: "Big section title", icon: RiH1 },
  { k: "todo", label: "To-do list", hint: "Track tasks", icon: RiListCheck2 },
  { k: "quote", label: "Quote", hint: "Pull something out", icon: RiQuoteText },
  { k: "code", label: "Code", hint: "Monospaced snippet", icon: RiCodeLine },
  { k: "image", label: "Image", hint: "Upload or embed", icon: RiImageLine },
] as const;
export function SlashCommand() {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState<(typeof BLOCKS)[number]["k"] | null>(null);
  const [active, setActive] = useState(1);
  return (
    <FxCard label="Slash command editor" className="flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <Eyebrow>Meeting notes · Oct 14</Eyebrow>
        <button type="button" onClick={() => { setOpen(true); setPicked(null); }} className={cx("cursor-pointer rounded-md px-1.5 text-caption-1-semibold text-text-tertiary hover:text-text-secondary", FOCUS)}>Replay</button>
      </div>
      <p className="text-title-3-semibold text-text-primary">Design review</p>
      <p className="text-body-2-regular text-text-secondary">Agreed to ship the nav behind a flag and collect a week of data.</p>
      <div className="relative min-h-[17.5rem]">
        {picked === "todo" ? (
          <div className="pr-token flex flex-col gap-1.5">
            {["Flag the new nav", "Set up the dashboard"].map((t, i) => (
              <p key={t} className="flex items-center gap-2 text-body-2-medium text-text-primary"><Tick on={i === 0} />{t}</p>
            ))}
          </div>
        ) : picked ? (
          <p className="pr-token text-body-2-medium text-text-primary">✓ {BLOCKS.find((b) => b.k === picked)?.label} block added</p>
        ) : (
          <p className="text-body-2-medium text-text-primary">
            <span className="text-text-tertiary">/</span>
            <span className="fx-caret">to</span>
          </p>
        )}
        {open && !picked ? (
          <div role="listbox" aria-label="Insert block" className="pr-menu absolute start-0 top-7 z-10 w-64 rounded-xl border border-border-button-default bg-background-primary-default p-1 shadow-dropdown">
            <p className="px-2 pb-1 pt-1.5 text-caption-2-semibold uppercase tracking-wider text-text-tertiary">Basic blocks</p>
            {BLOCKS.map((b, i) => (
              <button
                key={b.k}
                type="button"
                role="option"
                aria-selected={i === active}
                onMouseEnter={() => setActive(i)}
                onClick={() => { setPicked(b.k); setOpen(false); }}
                className={cx("flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-start", i === active && "bg-background-secondary-default", FOCUS)}
              >
                <span className="grid size-8 place-items-center rounded-md border border-border-button-default bg-background-primary-default"><b.icon className="size-4 text-foreground-icon-secondary" aria-hidden /></span>
                <span className="min-w-0">
                  <span className="block text-body-2-semibold text-text-primary">{b.label}</span>
                  <span className="block text-caption-2-medium text-text-tertiary">{b.hint}</span>
                </span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </FxCard>
  );
}

/* 27 · Index card · 4:3 paper. Follow-through: the card lifts on hover and
   its corner curls a beat later. Paper stays paper in dark mode. */
export function IndexCard() {
  return (
    <FxCard label="Idea: weekly written updates" className="fx-dotgrid grid aspect-[4/3] min-h-[19rem] place-items-center p-6">
      <div className="pr-note-host w-full max-w-sm">
        <Paper tone="blue" className="pr-note flex flex-col gap-3 rounded-lg p-5" style={vars({ "--tilt": "-1.5deg" })}>
          <div className="flex items-center justify-between">
            <span className="pr-paper-muted text-caption-2-bold uppercase tracking-widest">Idea #42</span>
            <RiPushpinLine className="pr-paper-muted size-4" aria-hidden />
          </div>
          <p className="text-title-3-semibold text-balance">Replace Monday status meeting with a written update</p>
          <div className="border-t border-current/15 pt-2">
            <p className="pr-paper-muted text-body-2-regular">Saves 6 people × 45 min. Async, searchable, and the quiet folks get a voice.</p>
          </div>
          <p className="pr-paper-muted text-caption-1-semibold">— Livia, via #ideas</p>
        </Paper>
      </div>
    </FxCard>
  );
}

/* 28 · File grid · 3:2 photo header. Overlapping action: hovering the grid
   ripples the tiles up one after another instead of all at once. */
const FILES = [
  { n: "Q4-plan", ext: "pdf", tone: 3, size: "2.4 MB" },
  { n: "Roadmap", ext: "key", tone: 1, size: "18 MB" },
  { n: "Budget", ext: "xls", tone: 2, size: "640 KB" },
  { n: "Brand", ext: "fig", tone: 6, size: "32 MB" },
  { n: "Notes", ext: "md", tone: 4, size: "12 KB" },
  { n: "Demo", ext: "mp4", tone: 5, size: "210 MB" },
];
export function FileGrid() {
  return (
    <FxCard label="Folder: Q4 planning" className="flex flex-col">
      <div className="relative aspect-[3/1] overflow-hidden">
        <Shot slug="paper-files" />
        <div className="lf-veil-b absolute inset-0" />
        <div className="absolute inset-x-5 bottom-3 flex items-end justify-between gap-3">
          <p className="flex items-center gap-2 text-headline-semibold text-text-primary"><RiFolder3Fill className="size-5 text-status-yellow-text" aria-hidden />Q4 planning</p>
          <span className="text-caption-1-medium text-text-secondary">6 files · 264 MB</span>
        </div>
      </div>
      <ul className="pr-ripple grid grid-cols-3 gap-3 p-5">
        {FILES.map((f, i) => (
          <li key={f.n} style={vars({ "--i": i })} className="flex flex-col items-center gap-2 rounded-xl p-2 text-center hover:bg-background-secondary-default">
            <FileGlyph ext={f.ext} tone={f.tone} />
            <span className="w-full min-w-0">
              <span className="block truncate text-caption-1-semibold text-text-primary">{f.n}.{f.ext}</span>
              <span className="block text-caption-2-medium text-text-tertiary">{f.size}</span>
            </span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 29 · Upload queue · compact. Timing: each bar moves at its own pace —
   small files snap, big ones crawl — and finished rows tick with a squash. */
const UPLOADS = [
  { n: "Interview-07.m4a", ext: "m4a", tone: 4, pct: 100 },
  { n: "Wireframes-v3.fig", ext: "fig", tone: 6, pct: 72 },
  { n: "Launch-cut.mp4", ext: "mp4", tone: 5, pct: 31 },
];
export function UploadQueue() {
  return (
    <FxCard label="Uploads" className="flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Uploading 3 files</p>
        <span className="text-caption-1-medium text-text-tertiary tabular-nums">~ 1 min left</span>
      </div>
      <ul className="flex flex-col gap-3">
        {UPLOADS.map((u, i) => (
          <li key={u.n} className="flex items-center gap-3">
            <FileGlyph ext={u.ext} tone={u.tone} className="h-10 w-8" />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-body-2-semibold text-text-primary">{u.n}</p>
                <span className="text-caption-1-medium text-text-tertiary tabular-nums">{u.pct}%</span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-background-tertiary-default" aria-hidden>
                <span className={cx("fx-bar block h-full rounded-full", u.pct === 100 ? "bg-status-lime-text" : "bg-accent-500")} style={{ width: `${u.pct}%`, ...vars({ "--i": i * 3 }) }} />
              </div>
            </div>
            <span className="fx-check" data-checked={u.pct === 100}>
              <Tick on={u.pct === 100} round tone="lime" />
            </span>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 30 · Wiki article · long read. Staging: the table of contents highlights
   one heading at a time; nothing else on the card moves. */
const TOC = ["Why we write", "How to propose", "Review & sign-off", "Where it lives"];
export function WikiArticle() {
  const [at, setAt] = useState(1);
  return (
    <FxCard label="Wiki: How we make decisions" className="grid gap-5 p-6 md:grid-cols-[11rem_1fr]">
      <nav aria-label="On this page" className="flex flex-col gap-1 md:border-e md:border-separator-border md:pe-4">
        <p className="mb-1 text-caption-2-semibold uppercase tracking-wider text-text-tertiary">On this page</p>
        {TOC.map((t, i) => (
          <button
            key={t}
            type="button"
            onClick={() => setAt(i)}
            aria-current={at === i ? "true" : undefined}
            className={cx("relative cursor-pointer rounded-md py-1 ps-3 text-start text-body-2-medium transition-colors", at === i ? "text-text-primary" : "text-text-tertiary hover:text-text-secondary", FOCUS)}
          >
            <span className={cx("absolute inset-y-1 start-0 w-0.5 rounded-full transition-[background-color,transform] duration-300", at === i ? "scale-y-100 bg-accent-500" : "scale-y-50 bg-transparent")} />
            {t}
          </button>
        ))}
      </nav>
      <article className="flex min-w-0 flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Chip variant="caption" color="blue">Handbook</Chip>
          <Chip variant="caption" color="soft" className="gap-1"><RiLockLine className="size-3" aria-hidden />Team only</Chip>
        </div>
        <h3 className="text-title-2-bold text-text-primary">How we make decisions</h3>
        <p key={at} className="pr-token max-w-[60ch] text-body-regular text-text-secondary">
          {[
            "Writing forces clarity. A one-page proposal beats a one-hour meeting because everyone reads the same thing, and the reasoning outlives the room.",
            "Start with the problem, not the solution. State what changes for the customer, what it costs, and what you will stop doing to make room.",
            "Two reviewers, one approver. Reviewers leave comments within 48 hours; silence counts as a yes, and the approver writes the final call at the top.",
            "Every decision gets a page under /decisions with a date, an owner and a link to the discussion, so the next person can find out why.",
          ][at]}
        </p>
        <div className="mt-auto flex items-center gap-2 pt-2 text-caption-1-medium text-text-tertiary">
          <Img src={AVATARS.michael} alt="" className="size-6 rounded-full object-cover" />
          Michael Ekström · updated Oct 2 · 4 min read
        </div>
      </article>
    </FxCard>
  );
}

/* 31 · Search everywhere · command. Anticipation: matching characters are
   marked before the list re-sorts, so you see why a result moved. */
const INDEX = [
  { t: "Q4 operating plan", kind: "Doc", where: "Strategy" },
  { t: "Quarterly review deck", kind: "Slides", where: "Leadership" },
  { t: "Quick add shortcuts", kind: "Wiki", where: "Handbook" },
  { t: "Interview questions", kind: "Doc", where: "Hiring" },
  { t: "Q3 retro notes", kind: "Note", where: "Team" },
];
export function SearchEverywhere() {
  const [q, setQ] = useState("q pla");
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = INDEX.map((r) => ({ ...r, score: terms.reduce((s, t) => s + (r.t.toLowerCase().includes(t) ? 1 : 0), 0) }))
    .filter((r) => !terms.length || r.score > 0)
    .sort((a, b) => b.score - a.score);
  const mark = (text: string) => {
    if (!terms.length) return text;
    const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "ig");
    return text.split(re).map((part, i) => (i % 2 ? <mark key={i} className="rounded-sm bg-status-yellow-background text-text-primary">{part}</mark> : part));
  };
  return (
    <FxCard label="Search" className="flex flex-col gap-3 p-4">
      <label className="flex h-11 items-center gap-2 rounded-xl border border-border-button-default bg-background-primary-default px-3 transition-colors focus-within:ring-2 focus-within:ring-border-focus-ring hover:border-border-button-hover">
        <RiSearchLine className="size-4 text-foreground-icon-tertiary" aria-hidden />
        <span className="sr-only">Search everything</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search docs, tasks, people…" className="min-w-0 flex-1 bg-transparent text-body-medium text-text-primary outline-none placeholder:text-text-placeholder" />
        <Kbd>⌘K</Kbd>
      </label>
      <ul className="flex min-h-[13rem] flex-col gap-0.5" aria-live="polite">
        {results.map((r, i) => (
          <li key={r.t} className={cx("flex items-center gap-3 rounded-lg px-2 py-2 transition-colors", i === 0 && "bg-background-secondary-default")}>
            <span className="w-12 shrink-0 text-caption-2-semibold text-text-tertiary">{r.kind}</span>
            <span className="min-w-0 flex-1 truncate text-body-2-medium text-text-primary">{mark(r.t)}</span>
            <span className="text-caption-2-medium text-text-tertiary">{r.where}</span>
          </li>
        ))}
        {results.length === 0 ? <li className="px-2 py-6 text-center text-body-2-medium text-text-tertiary">No matches for “{q}”</li> : null}
      </ul>
      <div className="flex items-center gap-3 border-t border-separator-border pt-3 text-caption-2-medium text-text-tertiary">
        <span className="flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd>move</span>
        <span className="flex items-center gap-1"><Kbd>↵</Kbd>open</span>
      </div>
    </FxCard>
  );
}

/* 32 · Version history · timeline. Squash & stretch: the selected version's
   dot squashes as the marker lands on it. */
const VERSIONS = [
  { at: "Today, 11:40", who: AVATARS.maria, n: "Mara", d: "Rewrote the summary", add: 120, del: 64 },
  { at: "Yesterday", who: AVATARS.john, n: "John", d: "Added budget table", add: 38, del: 2 },
  { at: "Oct 9", who: AVATARS.livia, n: "Livia", d: "Comments resolved", add: 4, del: 11 },
  { at: "Oct 7", who: AVATARS.maria, n: "Mara", d: "First draft", add: 412, del: 0 },
];
export function VersionHistory() {
  const [sel, setSel] = useState(0);
  return (
    <FxCard label="Version history" className="flex flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <p className="text-headline-semibold text-text-primary">Version history</p>
        <Button size="small" variant="secondary" disabled={sel === 0}>Restore</Button>
      </div>
      <ol className="relative flex flex-col">
        <span className="absolute inset-y-3 start-[0.6875rem] w-px bg-separator-border" aria-hidden />
        {VERSIONS.map((v, i) => (
          <li key={v.at}>
            <button
              type="button"
              aria-pressed={sel === i}
              onClick={() => setSel(i)}
              className={cx("fx-check relative flex w-full cursor-pointer items-center gap-3 rounded-xl py-2 pe-2 text-start transition-colors", sel === i ? "bg-background-secondary-default" : "hover:bg-background-secondary-default", FOCUS)}
              data-checked={sel === i}
            >
              <span className={cx("fx-check-box relative z-10 ms-1 size-4 shrink-0 rounded-full border-2 transition-colors", sel === i ? "border-accent-500 bg-accent-500" : "border-border-checkbox-default bg-background-primary-default")} />
              <Img src={v.who} alt="" className="size-7 rounded-full object-cover" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-body-2-semibold text-text-primary">{v.d}</span>
                <span className="block text-caption-2-medium text-text-tertiary">{v.n} · {v.at}</span>
              </span>
              <span className="text-caption-2-semibold tabular-nums">
                <span className="text-status-lime-text">+{v.add}</span> <span className="text-status-rose-text">−{v.del}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 33 · Share doc · compact. Morph: "Copy link" blurs out upward as "Copied"
   rises in, so the button changes state without changing place. */
export function ShareDoc() {
  const [copied, setCopied] = useState(false);
  const [access, setAccess] = useState<"team" | "link">("team");
  const copy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <FxCard label="Share doc" className="flex flex-col gap-4 p-5">
      <div>
        <p className="text-headline-semibold text-text-primary">Share “Q4 operating plan”</p>
        <p className="text-caption-1-medium text-text-tertiary">4 people have access</p>
      </div>
      <ul className="flex flex-col gap-2">
        {[
          [AVATARS.maria, "Mara Ilić", "Owner"],
          [AVATARS.john, "John Clarkson", "Can edit"],
          [AVATARS.ann, "Ann Press", "Can comment"],
        ].map(([src, n, r]) => (
          <li key={n} className="flex items-center gap-3">
            <Img src={src} alt="" className="size-8 rounded-full object-cover" />
            <span className="flex-1 text-body-2-semibold text-text-primary">{n}</span>
            <span className="text-caption-1-medium text-text-tertiary">{r}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-2 rounded-xl bg-background-secondary-default p-3">
        <div role="radiogroup" aria-label="General access" className="flex gap-1">
          {([["team", "Team only"], ["link", "Anyone with link"]] as const).map(([k, l]) => (
            <button key={k} type="button" role="radio" aria-checked={access === k} onClick={() => setAccess(k)} className={cx("flex-1 cursor-pointer rounded-lg px-2 py-1.5 text-caption-1-semibold transition-colors", access === k ? "bg-background-primary-default text-text-primary shadow-xs" : "text-text-tertiary hover:text-text-secondary", FOCUS)}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="min-w-0 flex-1 truncate text-caption-1-medium text-text-secondary" dir="ltr">board.app/d/q4-operating-plan</span>
          <button type="button" onClick={copy} className={cx("button-press-motion relative grid h-8 w-24 cursor-pointer place-items-center overflow-hidden rounded-lg bg-background-primary-default text-caption-1-semibold text-text-primary shadow-xs", FOCUS)}>
            <span className="pr-swap grid [&>*]:col-start-1 [&>*]:row-start-1" aria-live="polite">
              <span data-on={!copied} className="flex items-center gap-1"><RiLink className="size-3.5" aria-hidden />Copy link</span>
              <span data-on={copied} className="flex items-center gap-1 text-status-lime-text"><RiCheckLine className="size-3.5" aria-hidden />Copied</span>
            </span>
          </button>
        </div>
      </div>
    </FxCard>
  );
}

/* 34 · Quote · 4:5 photo. Static by design: a quote should hold still and
   let you read it — the only motion is the card's own entrance. */
export function QuoteCard() {
  return (
    <FxCard label="Quote of the week" className="relative aspect-[4/5]">
      <Shot slug="calm-reading" />
      <div className="lf-veil-b absolute inset-0" />
      <figure className="relative flex h-full flex-col justify-end gap-3 p-6">
        <RiQuoteText className="size-8 text-accent-500" aria-hidden />
        <blockquote className="text-title-2-semibold text-balance text-text-primary">Focus is saying no to a hundred good ideas.</blockquote>
        <figcaption className="text-body-2-medium text-text-secondary">Read in “Deep Work” · saved by Livia</figcaption>
      </figure>
    </FxCard>
  );
}

/* 35 · Template gallery · horizontal shelf. Overlapping action: the shelf
   rises in a cascade, and the hovered template lifts above its neighbours. */
const TEMPLATES = [
  { n: "Weekly review", d: "Reflect, plan, reset", slug: "pen-notebook" },
  { n: "Project brief", d: "One page, one owner", slug: "team-whiteboard" },
  { n: "1:1 agenda", d: "Shared, running notes", slug: "coffee-laptop" },
  { n: "Meeting notes", d: "Decisions & actions", slug: "standup" },
  { n: "OKR tracker", d: "Goals that ladder up", slug: "wall-calendar" },
];
export function TemplateShelf() {
  return (
    <FxCard label="Templates" className="flex flex-col gap-4 py-5">
      <div className="flex items-center justify-between gap-3 px-5">
        <div>
          <p className="text-headline-semibold text-text-primary">Start from a template</p>
          <p className="text-caption-1-medium text-text-tertiary">Used by 2,400 teams this week</p>
        </div>
        <Button size="small" variant="secondary" trailingIcon={RiArrowRightSLine} className="fx-cta">Browse all</Button>
      </div>
      <ul className="fx-stagger pr-ripple flex snap-x gap-3 overflow-x-auto px-5 pb-1 [scrollbar-width:none]">
        {TEMPLATES.map((t, i) => (
          <li key={t.n} style={vars({ "--i": i })} className="w-48 shrink-0 snap-start">
            <button type="button" className={cx("flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-border-button-default bg-background-primary-default text-start", FOCUS)}>
              <span className="relative block aspect-[4/3] overflow-hidden">
                <Img src={`/productivity/${t.slug}.webp`} alt="" className="size-full object-cover" />
                <span className="absolute end-2 top-2 grid size-7 place-items-center rounded-full bg-background-primary-default/90"><RiFileCopyLine className="size-3.5 text-foreground-icon-secondary" aria-hidden /></span>
              </span>
              <span className="block p-3">
                <span className="block text-body-2-semibold text-text-primary">{t.n}</span>
                <span className="block text-caption-2-medium text-text-tertiary">{t.d}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

