"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { RiAlertLine } from "@/components/foundations/icons/remix/RiAlertLine";
import { RiAwardLine } from "@/components/foundations/icons/remix/RiAwardLine";
import { RiBookOpenLine } from "@/components/foundations/icons/remix/RiBookOpenLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiFileCopyLine } from "@/components/foundations/icons/remix/RiFileCopyLine";
import { RiLightbulbLine } from "@/components/foundations/icons/remix/RiLightbulbLine";
import { RiReplay5Line } from "@/components/foundations/icons/remix/RiReplay5Line";
import { RiRulerLine } from "@/components/foundations/icons/remix/RiRulerLine";
import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import { Switch } from "@/components/base/switch/switch";
import { Accordion, AccordionItem } from "@/components/base/accordion/accordion";
import {
  ANTI_PATTERNS,
  CHAPTERS,
  CHECKLIST,
  DISNEY,
  FAQ,
  GUIDE_IDS,
  PARTS,
  TWO_MINUTES,
  type Callout,
  type Chapter,
} from "@/components/application/guide/guide-content";
import { GuideStage } from "@/components/application/guide/guide-stage";
import { GuideTry } from "@/components/application/guide/guide-try";
import { useActiveChapter, useMedia, useStoredState } from "@/components/application/guide/guide-hooks";
import { SOURCE_ARTICLE } from "@/utils/site";

const CHAPTER_IDS = CHAPTERS.map((chapter) => chapter.id);

/* --- Inline markup: `code` and **strong**, nothing else ------------------- */

function Rich({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code key={index} className="guide-code-inline">
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
        return <Fragment key={index}>{part}</Fragment>;
      })}
    </>
  );
}

/* --- Code block with copy ------------------------------------------------- */

function CodeBlock({ lang, source }: { lang: string; source: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the code is still selectable */
    }
  };

  return (
    <div className="guide-code">
      <div className="guide-code__bar">
        <span className="text-caption-1-medium uppercase">{lang}</span>
        <Button size="xs" variant="ghost" className="rounded-[9px]" leadingIcon={copied ? RiCheckLine : RiFileCopyLine} onClick={copy}>
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
      <pre dir="ltr">
        <code>{source}</code>
      </pre>
    </div>
  );
}

function CalloutBlock({ callout }: { callout: Callout }) {
  if (callout.kind === "deviation") {
    return (
      <div className="guide-deviation text-body-2-regular">
        <div>
          <span className="text-caption-1-semibold text-text-tertiary">Article</span>
          <span className="text-text-secondary">{callout.article}</span>
        </div>
        <div>
          <span className="text-caption-1-semibold text-text-tertiary">This lab</span>
          <span className="text-text-primary">{callout.lab}</span>
        </div>
        <div>
          <span className="text-caption-1-semibold text-text-tertiary">Because</span>
          <span className="text-text-secondary">{callout.because}</span>
        </div>
      </div>
    );
  }
  const Icon = callout.kind === "rule" ? RiRulerLine : RiLightbulbLine;
  return (
    <p className="guide-callout text-body-2-regular" data-kind={callout.kind}>
      <Icon className="size-4 text-foreground-icon-secondary" aria-hidden="true" />
      <span>
        <span className="sr-only">{callout.kind === "rule" ? "Rule: " : "Tip: "}</span>
        {callout.text ? <Rich text={callout.text} /> : null}
      </span>
    </p>
  );
}

/* --- Chapter extras ------------------------------------------------------- */

function AntiPatterns() {
  return (
    <ol className="mt-4 grid list-none gap-3 p-0 sm:grid-cols-2" role="list">
      {ANTI_PATTERNS.map((item, index) => (
        <li key={item.title} className="rounded-2xl border border-border-button-default bg-background-primary-default p-4">
          <p className="m-0 flex items-center gap-2 text-body-2-semibold text-text-primary">
            <RiAlertLine className="size-4 shrink-0 text-text-error-primary" aria-hidden="true" />
            <span>
              {index + 1}. {item.title}
            </span>
          </p>
          <p className="m-0 mt-1.5 text-body-2-regular text-text-secondary">{item.fix}</p>
        </li>
      ))}
    </ol>
  );
}

function ShipChecklist() {
  const [done, setDone] = useStoredState<string[]>("boardui-card-guide-checklist", []);
  const all = done.length === CHECKLIST.length;

  return (
    <>
      <ul className="mt-4 flex list-none flex-col gap-2 p-0" role="list">
        {CHECKLIST.map((item) => (
          <li key={item.id} className="rounded-2xl border border-border-button-default bg-background-primary-default p-3.5">
            <Checkbox
              isSelected={done.includes(item.id)}
              onChange={(on) => setDone((prev) => (on ? [...prev, item.id] : prev.filter((id) => id !== item.id)))}
            >
              <span className="flex flex-col gap-0.5">
                <span className="text-body-2-semibold text-text-primary">{item.title}</span>
                <span className="text-body-2-regular text-text-secondary">{item.text}</span>
              </span>
            </Checkbox>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-caption-1-regular text-text-tertiary" aria-live="polite">
        {done.length} of {CHECKLIST.length} checks passed
        {done.length > 0 ? (
          <>
            {" · "}
            <button type="button" className="underline outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring" onClick={() => setDone([])}>
              Reset
            </button>
          </>
        ) : null}
      </p>
      {all ? (
        <div className="guide-cert" role="status">
          <p className="m-0 flex items-center gap-2 text-caption-1-semibold text-text-secondary">
            <RiAwardLine className="size-4" aria-hidden="true" />
            Card review
          </p>
          <p className="m-0 mt-2 text-title-2-semibold text-text-primary">Ready to ship</p>
          <p className="m-0 mt-1 text-body-2-regular text-text-secondary">
            All six checks passed on real data. Write the limits into the component docs before the next field is added.
          </p>
        </div>
      ) : null}
    </>
  );
}

function FaqList() {
  return (
    <>
      <Accordion className="mt-4">
        {FAQ.map((item) => (
          <AccordionItem key={item.q} title={item.q} headingLevel={3}>
            <p className="m-0 text-body-2-regular text-text-secondary">{item.a}</p>
          </AccordionItem>
        ))}
      </Accordion>
      <p className="mt-6 text-body-2-regular text-text-tertiary">
        Source: the guide follows{" "}
        <a
          href={SOURCE_ARTICLE.url}
          className="rounded-sm text-text-secondary underline underline-offset-2 outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-border-focus-ring"
        >
          {SOURCE_ARTICLE.title}
        </a>{" "}
        by {SOURCE_ARTICLE.author}, which has the full reasoning and 23 figures.
      </p>
    </>
  );
}

/* --- Chapter -------------------------------------------------------------- */

function ChapterSection({
  chapter,
  number,
  active,
  inlineStage,
  slowmo,
}: {
  chapter: Chapter;
  number: number;
  active: boolean;
  inlineStage: boolean;
  slowmo: boolean;
}) {
  return (
    <section
      id={chapter.id}
      className="guide-chapter gallery-anchor"
      data-active={active ? "true" : undefined}
      aria-labelledby={`${chapter.id}-title`}
    >
      <div className="flex items-start gap-3">
        <span className="guide-chapter__num text-caption-1-semibold" aria-hidden="true">
          {String(number).padStart(2, "0")}
        </span>
        <h2 id={`${chapter.id}-title`} className="m-0 text-title-2-semibold text-balance text-text-primary">
          {chapter.title}
        </h2>
      </div>
      <p className="guide-thesis text-headline-medium">{chapter.thesis}</p>

      {inlineStage ? (
        <div className="mt-5">
          <GuideStage scene={chapter.scene} active={active} inline slowmo={slowmo} />
        </div>
      ) : null}

      <div className="guide-prose text-body-regular">
        {chapter.body.map((paragraph) => (
          <p key={paragraph}>
            <Rich text={paragraph} />
          </p>
        ))}
        {chapter.bullets ? (
          <ul role="list">
            {chapter.bullets.map((bullet) => (
              <li key={bullet}>
                <Rich text={bullet} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {chapter.table ? (
        <div className="guide-table-wrap">
          <table className="guide-table text-body-2-regular">
            <thead>
              <tr>
                {chapter.table.head.map((cell) => (
                  <th key={cell} scope="col" className="text-caption-1-semibold">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chapter.table.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell, index) => (
                    <td key={index}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {chapter.code ? <CodeBlock lang={chapter.code.lang} source={chapter.code.source} /> : null}
      {chapter.callouts?.map((callout, index) => <CalloutBlock key={index} callout={callout} />)}

      {chapter.id === "s-anti" ? <AntiPatterns /> : null}
      {chapter.id === "s-checklist" ? <ShipChecklist /> : null}
      {chapter.id === "s-faq" ? <FaqList /> : null}
      {chapter.tryIt ? <GuideTry kind={chapter.tryIt} /> : null}
    </section>
  );
}

/* --- Disney bonus --------------------------------------------------------- */

function DisneyDemo({ id }: { id: (typeof DISNEY)[number]["id"] }) {
  switch (id) {
    case "staging":
    case "exaggeration":
      return (
        <div className="gd-row">
          <span className="gd__card" style={{ width: "2.75rem" }} />
          <span className="gd__card" style={{ width: "2.75rem" }} />
          <span className="gd__card" style={{ width: "2.75rem" }} />
        </div>
      );
    case "follow":
      return (
        <div className="gd-row">
          <span className="gd__card" />
          <span className="gd__card" />
          <span className="gd__card" />
          <span className="gd__card" />
        </div>
      );
    case "pose":
      return (
        <div className="gd-col" style={{ width: "6rem" }}>
          <span className="gd-pose" />
          <span className="gd-pose" />
          <span className="gd-pose" />
        </div>
      );
    case "slow":
      return (
        <div className="gd-col" style={{ "--lane": "11rem" } as CSSProperties}>
          <div className="gd-lane">
            <span className="gd__dot" />
          </div>
          <div className="gd-lane">
            <span className="gd__dot" />
          </div>
        </div>
      );
    case "arcs":
      return <span className="gd__dot" />;
    case "timing":
      return (
        <div className="gd-col">
          {[150, 300, 600].map((ms) => (
            <span key={ms} className="gd-timebar" style={{ "--d": `calc(${ms}ms * var(--motion-scale))` } as CSSProperties} />
          ))}
        </div>
      );
    case "appeal":
      return (
        <span className="gd__card">
          <span />
        </span>
      );
    default:
      return <span className="gd__card" />;
  }
}

const DISNEY_LEGEND: Partial<Record<(typeof DISNEY)[number]["id"], string>> = {
  slow: "Top: linear. Bottom: ease-in-out.",
  timing: "150ms · 300ms · 600ms",
  exaggeration: "Don't: the lift pushes its neighbour.",
};

function DisneyCard({ item, index }: { item: (typeof DISNEY)[number]; index: number }) {
  const [run, setRun] = useState(0);
  return (
    <li>
      <article className="gd">
        <div className="gd__stage" data-demo={item.id} key={run} aria-hidden="true">
          <DisneyDemo id={item.id} />
        </div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="m-0 text-body-2-semibold text-text-primary">
            <span className="text-text-tertiary">{String(index + 1).padStart(2, "0")} </span>
            {item.name}
          </h3>
          <IconButton icon={RiReplay5Line} size="small" aria-label={`Replay ${item.name}`} onClick={() => setRun((value) => value + 1)} />
        </div>
        <p className="m-0 text-body-2-regular text-text-secondary">{item.gist}</p>
        {DISNEY_LEGEND[item.id] ? <p className="m-0 text-caption-1-regular text-text-tertiary">{DISNEY_LEGEND[item.id]}</p> : null}
        <p className="m-0 mt-auto border-t border-separator-border pt-2 text-caption-1-regular text-text-tertiary">
          <span className="text-caption-1-semibold text-text-secondary">In this guide: </span>
          {item.where}
        </p>
      </article>
    </li>
  );
}

/* --- Page ----------------------------------------------------------------- */

export default function CardsPage() {
  const [slowmo, setSlowmo] = useState(false);
  const wide = useMedia("(min-width: 1280px)");
  const activeChapter = useActiveChapter(CHAPTER_IDS);
  const activeSection = useActiveSection(GUIDE_IDS);
  const progress = useRef<HTMLSpanElement>(null);

  /* Reading progress: written straight to the element, no re-render per frame. */
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current?.style.setProperty("--p", String(max > 0 ? Math.min(window.scrollY / max, 1) : 0));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  const stageScene = CHAPTERS.find((chapter) => chapter.id === activeChapter)?.scene ?? "intro";
  let number = 0;

  return (
    <GalleryShell activeFormat={activeSection}>
      <div className="guide" data-slowmo={slowmo ? "true" : undefined}>
        <div className="guide-progress" aria-hidden="true">
          <span ref={progress} />
        </div>

        <div className="guide-wrap">
          <header id="s-start" className="guide-hero gallery-anchor">
            <p className="guide-eyebrow text-caption-1-semibold">
              <RiBookOpenLine className="size-4" aria-hidden="true" />
              Fundamentals · an interactive guide to card UI
            </p>
            <h1 className="m-0 mt-3 max-w-[40rem] text-large-title-semibold text-balance text-text-primary">
              Cards, from eight zones to a grid that ships
            </h1>
            <p className="m-0 mt-3 max-w-[40rem] text-body-regular text-pretty text-text-secondary">
              {CHAPTERS.length} chapters. Each has a live demo, and most have a control you can test. Read in order or jump
              ahead. Short on time? These five numbers cover most of the guide.
            </p>
            <ul className="guide-numbers" role="list">
              {TWO_MINUTES.map((item) => (
                <li key={item.value}>
                  <a className="guide-number" href={`#${item.target}`}>
                    <span className="text-title-2-semibold text-text-primary tabular-nums">{item.value}</span>
                    <span className="text-caption-1-regular text-text-secondary">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </header>

          <div className="guide-body">
            <div className="guide-text">
              {PARTS.map((part) => {
                const chapters = CHAPTERS.filter((chapter) => chapter.part === part.id);
                return (
                  <Fragment key={part.id}>
                    <p className="guide-part text-caption-1-semibold uppercase">{part.label}</p>
                    {chapters.map((chapter) => {
                      number += 1;
                      return (
                        <ChapterSection
                          key={chapter.id}
                          chapter={chapter}
                          number={number}
                          active={chapter.id === activeChapter}
                          inlineStage={!wide}
                          slowmo={slowmo}
                        />
                      );
                    })}
                  </Fragment>
                );
              })}
            </div>

            {wide ? (
              <aside className="guide-stage-col" aria-label="Live stage">
                <GuideStage scene={stageScene} slowmo={slowmo} />
              </aside>
            ) : null}
          </div>

          <section id="s-motion" className="guide-chapter gallery-anchor pb-16" aria-labelledby="s-motion-title">
            <p className="guide-part text-caption-1-semibold uppercase">Bonus</p>
            <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-[40rem]">
                <h2 id="s-motion-title" className="m-0 text-title-2-semibold text-text-primary">
                  Twelve principles of motion, at card scale
                </h2>
                <p className="guide-thesis text-headline-medium">
                  Disney&apos;s twelve principles, applied to UI. Every effect in this guide uses one of them, and only transform
                  and opacity animate.
                </p>
              </div>
              <Switch isSelected={slowmo} onChange={setSlowmo} size="sm">
                <span className="text-caption-1-medium text-text-secondary">Slow motion ×4</span>
              </Switch>
            </div>
            <ul className="guide-disney" role="list">
              {DISNEY.map((item, index) => (
                <DisneyCard key={item.id} item={item} index={index} />
              ))}
            </ul>
          </section>
        </div>
      </div>
    </GalleryShell>
  );
}
