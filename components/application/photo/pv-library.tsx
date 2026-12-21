"use client";

import { useEffect, useState } from "react";
import { RiAlertLine } from "@/components/foundations/icons/remix/RiAlertLine";
import { RiCameraLine } from "@/components/foundations/icons/remix/RiCameraLine";
import { RiCloudLine } from "@/components/foundations/icons/remix/RiCloudLine";
import { RiImageAddLine } from "@/components/foundations/icons/remix/RiImageAddLine";
import { RiPlayFill } from "@/components/foundations/icons/remix/RiPlayFill";
import { RiRefreshLine } from "@/components/foundations/icons/remix/RiRefreshLine";
import { RiSdCardLine } from "@/components/foundations/icons/remix/RiSdCardLine";
import { RiUploadCloud2Line } from "@/components/foundations/icons/remix/RiUploadCloud2Line";
import { RiWifiLine } from "@/components/foundations/icons/remix/RiWifiLine";
import { Button } from "@/components/base/buttons/button";
import { Chip } from "@/components/base/badges/chip";
import { Skeleton } from "@/components/base/skeleton/skeleton";
import { cx } from "@/utils/cx";
import {
  CountUp,
  Eyebrow,
  FOCUS,
  FxCard,
  Readout,
  ROLL,
  Ring,
  Seg,
  img,
  vars,
} from "@/components/application/photo/pv-kit";
import { Img } from "@/components/foundations/image/img";

/* 31 · Memories · 4:5. Slow in / slow out: three photos crossfade with a
   settling zoom, a calm "this day, years ago" rhythm. */
const MEMORIES = [
  { s: "family-picnic", year: 2023, place: "Sintra" },
  { s: "beach-friends", year: 2021, place: "Comporta" },
  { s: "sunflower", year: 2019, place: "Provence" },
] as const;
export function Memories() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % MEMORIES.length), 3800);
    return () => clearInterval(id);
  }, []);
  const m = MEMORIES[i];
  return (
    <FxCard label="Memories: on this day" className="relative aspect-[4/5] pv-dark">
      {MEMORIES.map((x, k) => (
        <Img key={x.s} src={img(x.s)} alt="" className="fx-look fx-photo" data-active={k === i} />
      ))}
      <div className="fx-scrim-b absolute inset-0" />
      <div className="absolute inset-x-0 top-0 flex gap-1 p-4" aria-hidden>
        {MEMORIES.map((x, k) => (
          <span key={x.s} className={cx("h-1 flex-1 rounded-full transition-colors duration-500", k === i ? "bg-text-white" : "bg-text-white/30")} />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <div aria-live="polite">
          <Eyebrow className="text-text-white/70">On this day</Eyebrow>
          <p className="text-display-4-bold text-text-white tabular-nums">{2026 - m.year} years ago</p>
          <p className="text-body-2-medium text-text-white/75">{m.place} · {m.year}</p>
        </div>
        <Button variant="secondary" leadingIcon={RiPlayFill}>Watch</Button>
      </div>
    </FxCard>
  );
}

/* 32 · Album masonry · 21:9. Overlapping action: hover a column and it opens
   while its neighbours give way on the same spring — one motion, many parts. */
export function AlbumStrip() {
  const cols = ["surfer", "skater", "kingfisher", "tokyo-story", "fox-snow", "hiker-ridge"] as const;
  return (
    <FxCard label="Album: Motion" className="flex flex-col">
      <div className="flex items-center justify-between gap-3 p-5 pb-3">
        <div>
          <Eyebrow>Album · Smart</Eyebrow>
          <p className="text-headline-semibold text-text-primary">Things that move</p>
        </div>
        <Chip color="soft" variant="caption">214 photos · 12 videos</Chip>
      </div>
      <div className="pv-masonry flex h-56 gap-1.5 px-5 pb-5 sm:h-72 xl:h-[22rem]">
        {cols.map((s) => (
          <button key={s} type="button" aria-label={`Open ${s.replace("-", " ")}`} className={cx("relative min-w-0 basis-0 cursor-pointer overflow-hidden rounded-xl focus-visible:grow-[2.4]", FOCUS)}>
            <Img src={img(s)} alt="" className="absolute inset-0 size-full object-cover" />
          </button>
        ))}
      </div>
    </FxCard>
  );
}

/* 33 · Camera · 1:1 product. Squash & stretch + timing: the body floats and
   its shadow shrinks as it rises — weight you can feel in a still image. */
export function CameraProduct() {
  const [kit, setKit] = useState<"body" | "kit">("kit");
  return (
    <FxCard label="Camera: Lumen X-2" className="flex aspect-square flex-col bg-[color-mix(in_srgb,var(--color-chart-7)_22%,var(--color-background-primary-default))]">
      <div className="flex items-start justify-between gap-3 p-5">
        <div>
          <Eyebrow>New · Lumen X-2</Eyebrow>
          <p className="text-title-3-semibold text-text-primary">Dials you can feel</p>
        </div>
        <p className="text-headline-semibold text-text-primary tabular-nums">${kit === "kit" ? "1,899" : "1,499"}</p>
      </div>
      <div className="relative flex-1">
        <div className="absolute inset-x-[18%] top-[6%] bottom-[16%]">
          <div className="pv-float relative size-full">
            <Img src={img("camera-body")} alt="Lumen X-2 camera" className="size-full rounded-3xl object-cover [mask-image:radial-gradient(closest-side,#000_70%,transparent)]" />
          </div>
        </div>
        <span className="pv-shadow absolute bottom-[8%] left-1/2 h-3 w-1/2 -translate-x-1/2 rounded-[50%] pv-ink-40 blur-md" aria-hidden />
      </div>
      <div className="flex items-center justify-between gap-3 p-4">
        <Seg label="Bundle" value={kit} onChange={setKit} options={[["body", "Body"], ["kit", "+ 23mm"]] as const} />
        <Button size="small">Pre-order</Button>
      </div>
    </FxCard>
  );
}

/* 34 · Card transfer · compact. Overlapping action: thumbnails import one
   after another while the ring keeps filling — two rhythms at once. */
export function CardImport() {
  const [n, setN] = useState(0);
  const total = 248;
  useEffect(() => {
    const id = setInterval(() => setN((v) => (v >= total ? 0 : v + 4)), 120);
    return () => clearInterval(id);
  }, []);
  const shown = Math.min(n, total);
  return (
    <FxCard label="Import from SD card" className="flex flex-col gap-4 p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-background-secondary-default"><RiSdCardLine className="size-5 text-foreground-icon-secondary" aria-hidden /></span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-body-semibold text-text-primary">LUMEN_X2 · 128 GB</p>
          <p className="text-caption-1-medium text-text-tertiary tabular-nums" aria-live="polite">{shown} of {total} · RAW + JPEG</p>
        </div>
        <Ring pct={shown / total} size={44} width={5} stroke="stroke-accent-500">
          <span className="text-caption-2-bold text-text-primary tabular-nums">{Math.round((shown / total) * 100)}</span>
        </Ring>
      </div>
      <div className="grid grid-cols-6 gap-1" aria-hidden>
        {ROLL.slice(0, 12).map((s, i) => {
          const ready = shown / total > i / 12;
          return (
            <span key={s} className="relative aspect-square overflow-hidden rounded-md bg-background-secondary-default">
              <Img src={img(s)} alt="" className={cx("size-full object-cover transition-[opacity,transform] duration-500 [transition-timing-function:var(--fx-spring)]", ready ? "scale-100 opacity-100" : "scale-75 opacity-0")} />
            </span>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 35 · Storage · compact stat. Follow-through: each category bar overshoots
   on reveal and settles a little later than the one before. */
const STORAGE = [
  { k: "Photos", v: 412, tone: 6 },
  { k: "Videos", v: 286, tone: 3 },
  { k: "RAW", v: 148, tone: 8 },
  { k: "Other", v: 38, tone: 7 },
] as const;
export function StorageCard() {
  const used = STORAGE.reduce((a, b) => a + b.v, 0);
  const cap = 1000;
  return (
    <FxCard label="Cloud storage" className="flex flex-col gap-4 p-5">
      {(play) => (
        <>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <RiCloudLine className="size-5 text-foreground-icon-secondary" aria-hidden />
              <p className="text-body-semibold text-text-primary">Lumen Cloud · 1 TB</p>
            </div>
            <Chip color="orange" variant="caption">88% full</Chip>
          </div>
          <p className="text-display-4-bold text-text-primary">
            <CountUp to={used} play={play} /> <span className="text-title-3-medium text-text-tertiary">GB of {cap.toLocaleString("en-US")}</span>
          </p>
          <div className="flex h-3 gap-0.5 overflow-hidden rounded-full bg-background-tertiary-default" aria-hidden>
            {STORAGE.map((s, i) => (
              <span key={s.k} className="fx-bar h-full first:rounded-s-full" style={{ width: `${(s.v / cap) * 100}%`, background: `var(--color-chart-${s.tone}-active)`, ...vars({ "--i": i }) }} />
            ))}
          </div>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {STORAGE.map((s) => (
              <li key={s.k} className="flex items-center gap-2 text-body-2-medium">
                <span className="size-2.5 rounded-full" style={{ background: `var(--color-chart-${s.tone}-active)` }} />
                <span className="text-text-secondary">{s.k}</span>
                <span className="ms-auto text-text-primary tabular-nums">{s.v} GB</span>
              </li>
            ))}
          </ul>
          <Button variant="secondary" className="w-full">Upgrade to 2 TB · $9.99/mo</Button>
        </>
      )}
    </FxCard>
  );
}

/* 36 · Contact sheet · 21:9 strip. Timing: a reel that never eases — film
   moves at a constant speed. Hover pauses it so you can actually look. */
export function ContactSheet() {
  const frames = [...ROLL, ...ROLL];
  return (
    <FxCard label="Contact sheet: Roll 03" className="overflow-hidden pv-dark">
      <div className="flex items-center justify-between gap-3 p-5 pb-3 text-text-white">
        <div>
          <Eyebrow className="text-text-white/60">Contact sheet · Roll 03</Eyebrow>
          <p className="text-headline-semibold text-text-white">Portugal, June</p>
        </div>
        <div className="flex gap-2">
          <Readout>36 exp.</Readout>
          <Readout>Portra 400</Readout>
        </div>
      </div>
      <div className="overflow-hidden pb-5" dir="ltr">
        <div className="pv-sprockets h-2.5 opacity-60" />
        <div className="pv-reel flex w-max gap-2 py-2">
          {frames.map((s, i) => (
            <figure key={i} className="relative w-40 shrink-0">
              <Img src={img(s)} alt="" className="aspect-[3/2] w-full rounded-sm object-cover" />
              <figcaption className="absolute bottom-1 left-1.5 text-caption-2-bold text-chart-8 tabular-nums">{String((i % ROLL.length) + 1).padStart(2, "0")}A</figcaption>
            </figure>
          ))}
        </div>
        <div className="pv-sprockets h-2.5 opacity-60" />
      </div>
    </FxCard>
  );
}

/* 37 · Empty library · 1:1. Squash & stretch: the camera hops — stretch on
   the way up, squash on landing — to make an empty state feel inviting. */
export function EmptyLibrary() {
  return (
    <FxCard label="Empty library" className="flex aspect-square flex-col items-center justify-center gap-5 p-6 text-center">
      <div className="relative grid h-24 place-items-end" aria-hidden>
        <span className="pv-hop grid size-16 place-items-center rounded-2xl bg-accent-500 text-text-white shadow-lg">
          <RiCameraLine className="size-8" />
        </span>
        <span className="pv-hop-shadow mx-auto mt-1 h-2 w-12 rounded-[50%] pv-ink-25" />
      </div>
      <div>
        <p className="text-title-3-semibold text-text-primary">No photos yet</p>
        <p className="mx-auto mt-1 max-w-[30ch] text-body-2-regular text-text-secondary">Import from a card, your phone, or drop a folder anywhere on this page.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Button leadingIcon={RiImageAddLine}>Import photos</Button>
        <Button variant="secondary">Connect camera</Button>
      </div>
    </FxCard>
  );
}

/* 38 · Upload failed · compact. Exaggeration: the error shakes its head
   harder than a person would, once, then gets out of the way. */
export function UploadFailed() {
  const [state, setState] = useState<"failed" | "retrying" | "done">("failed");
  const [shake, setShake] = useState(1);
  const retry = () => {
    setState("retrying");
    setTimeout(() => {
      setState((s) => (s === "retrying" && shake % 2 === 1 ? "failed" : "done"));
      setShake((n) => n + 1);
    }, 1400);
  };
  return (
    <FxCard label="Upload status" className="flex flex-col gap-4 p-5">
      <div key={shake} className={cx("flex items-center gap-3", state === "failed" && "pv-no")} data-replay={state === "failed" ? "" : undefined}>
        <span className="relative size-14 shrink-0 overflow-hidden rounded-xl">
          <Img src={img("aurora")} alt="" className={cx("size-full object-cover", state !== "done" && "grayscale")} />
          <span className={cx("absolute inset-0 grid place-items-center", state === "failed" ? "pv-ink-50" : "bg-transparent")}>
            {state === "failed" ? <RiAlertLine className="size-6 text-text-white" aria-hidden /> : null}
          </span>
        </span>
        <div className="min-w-0 flex-1" role="status" aria-live="polite">
          <p className="truncate text-body-semibold text-text-primary">DSC_0917.ARW · 61 MB</p>
          {state === "failed" ? (
            <p className="text-caption-1-medium text-text-error-primary">Upload stopped — connection dropped at 64%</p>
          ) : state === "retrying" ? (
            <p className="text-caption-1-medium text-text-tertiary">Retrying…</p>
          ) : (
            <p className="text-caption-1-medium text-status-lime-text">Uploaded to Aurora · Lofoten</p>
          )}
        </div>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-background-tertiary-default" aria-hidden>
        <span
          className={cx("block h-full rounded-full transition-[width] duration-[1400ms] ease-out", state === "failed" ? "bg-border-error-default" : "bg-accent-500")}
          style={{ width: state === "failed" ? "64%" : state === "retrying" ? "92%" : "100%" }}
        />
      </div>
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-1.5 text-caption-1-medium text-text-tertiary"><RiWifiLine className="size-4" aria-hidden />Hotel Wi-Fi · weak</span>
        {state === "done" ? (
          <Button size="small" variant="secondary" onClick={() => setState("failed")}>Reset demo</Button>
        ) : (
          <Button size="small" leadingIcon={state === "retrying" ? RiUploadCloud2Line : RiRefreshLine} disabled={state === "retrying"} onClick={retry}>
            {state === "retrying" ? "Uploading" : "Retry"}
          </Button>
        )}
      </div>
    </FxCard>
  );
}

/* 39 · Loading gallery · skeleton. Static by design: a loading state should
   be calm — only the shimmer moves, and it respects reduced motion. Toggle to
   see the content resolve in place, with no layout shift. */
export function GallerySkeleton() {
  const [loaded, setLoaded] = useState(false);
  return (
    <FxCard label="Gallery loading" className="flex flex-col gap-4 p-5">
      <div className="flex items-center justify-between gap-3">
        <Skeleton isLoaded={loaded} shape="text" className="w-40">
          <p className="text-body-semibold text-text-primary">Lisbon · 64 photos</p>
        </Skeleton>
        <button
          type="button"
          onClick={() => setLoaded((v) => !v)}
          className={cx("flex cursor-pointer items-center gap-1.5 rounded-full bg-background-secondary-default px-2.5 py-1 text-caption-1-semibold text-text-secondary", FOCUS)}
        >
          <RiRefreshLine className="size-3.5" aria-hidden />
          {loaded ? "Show loading" : "Finish loading"}
        </button>
      </div>
      <div className="grid grid-cols-3 gap-1.5 xl:grid-cols-6">
        {(["neon-street", "tokyo-story", "city-dusk", "still-life", "studio-portrait", "lone-beach"] as const).map((s) => (
          <Skeleton key={s} isLoaded={loaded} className="aspect-square overflow-hidden rounded-lg">
            <Img src={img(s)} alt="" className="aspect-square w-full rounded-lg object-cover" />
          </Skeleton>
        ))}
      </div>
    </FxCard>
  );
}
