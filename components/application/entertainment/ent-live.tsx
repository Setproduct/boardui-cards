"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { RiArrowRightLine } from "@/components/foundations/icons/remix/RiArrowRightLine";
import { RiCalendarEventLine } from "@/components/foundations/icons/remix/RiCalendarEventLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiMapPin2Line } from "@/components/foundations/icons/remix/RiMapPin2Line";
import { RiMicFill } from "@/components/foundations/icons/remix/RiMicFill";
import { RiQrCodeLine } from "@/components/foundations/icons/remix/RiQrCodeLine";
import { RiStarLine } from "@/components/foundations/icons/remix/RiStarLine";
import { RiTicket2Line } from "@/components/foundations/icons/remix/RiTicket2Line";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Faces, Photo, vars } from "@/components/application/gallery/fx-kit";
import { ENT } from "./ent-art";
import { FOCUS } from "./ent-screen";

/* 27 — Festival lineup, 3:4. Overlapping action: headliners land first, then each
   tier below them a beat later, so the hierarchy is told in time as well as size. */
const DAYS = {
  Fri: [["MIRA VALE", "THE LOW LAMPS"], ["Okto & Rue", "Sun Archive", "Lowtide"], ["Paper Kites Club · Glasshouse · DJ Nadia · Halftone · Mint"]],
  Sat: [["SUN ARCHIVE", "HALFTONE"], ["Glasshouse", "Mira Vale (DJ set)", "Rue"], ["Overpass · Nightswim · Kora · Bleach Bloom · Moth"]],
  Sun: [["THE LOW LAMPS", "NIGHTSWIM"], ["Lowtide", "Moth", "Okto"], ["Closing ceremony · Sunrise set · Choir of Lisbon"]],
} as const;
type Day = keyof typeof DAYS;

export function FestivalLineup() {
  const [day, setDay] = useState<Day>("Fri");
  const tiers = DAYS[day];
  return (
    <FxCard label="Festival lineup: Golden Hour" className="flex aspect-[3/4] w-full flex-col text-center text-text-white">
      <Photo src={ENT.festival} alt="A summer festival at sunset with a ferris wheel" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--fx-scrim),transparent_30%,transparent_45%,var(--fx-scrim))]" />
      <div className="relative p-5">
        <p className="text-caption-1-semibold uppercase tracking-[0.35em] opacity-80">Lisbon · Jul 17–19</p>
        <h3 className="mt-1 font-serif text-display-4-regular italic">Golden Hour</h3>
      </div>
      <div key={day} className="relative mt-auto flex flex-col gap-1.5 px-5">
        <p className="ent-rise text-title-2-bold tracking-wide" style={vars({ "--i": 0 })}>{tiers[0].join(" · ")}</p>
        <p className="ent-rise text-body-semibold" style={vars({ "--i": 2 })}>{tiers[1].join(" · ")}</p>
        <p className="ent-rise text-caption-1-medium opacity-80" style={vars({ "--i": 4 })}>{tiers[2][0]}</p>
      </div>
      <div className="relative flex items-center gap-2 p-5">
        <div role="radiogroup" aria-label="Festival day" className="flex flex-1 gap-1 rounded-xl fx-glass p-1">
          {(Object.keys(DAYS) as Day[]).map((d) => (
            <button key={d} type="button" role="radio" aria-checked={d === day} onClick={() => setDay(d)} className={cx("ent-press flex-1 rounded-lg py-1.5 text-body-2-semibold", FOCUS, d === day && "ent-paper")}>
              {d}
            </button>
          ))}
        </div>
        <Button leadingIcon={RiTicket2Line}>Passes</Button>
      </div>
    </FxCard>
  );
}

/* 28 — Holographic pass. Solid drawing: the foil catches light where the cursor is and
   the card tilts toward it — a physical object, not a rectangle. */
export function HoloPass() {
  const [p, setP] = useState({ x: 0.5, y: 0.5, on: false });
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setP({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, on: true });
  };
  return (
    <div className="flex items-center justify-center rounded-3xl border border-border-button-default bg-background-secondary-default p-6">
      <div
        onPointerMove={move}
        onPointerLeave={() => setP({ x: 0.5, y: 0.5, on: false })}
        className="ent-holo relative aspect-[1/1.58] w-full max-w-[15rem] overflow-hidden rounded-2xl text-text-white shadow-[0_30px_60px_-30px_rgb(0_0_0/0.7)]"
        style={vars({ "--hx": p.x, "--hy": p.y, "--on": p.on ? 1 : 0 })}
        role="img"
        aria-label="All-access pass for Mira Vale, Arena Lisboa, Jan 24"
      >
        <Photo src={ENT.concert} />
        <div className="absolute inset-0 bg-[var(--fx-scrim)] opacity-70" />
        <div className="ent-foil absolute inset-0" aria-hidden />
        <div className="relative flex h-full flex-col p-4">
          <div className="flex items-center justify-between">
            <span className="text-caption-2-bold uppercase tracking-[0.3em]">All access</span>
            <RiMicFill className="size-4" aria-hidden />
          </div>
          <p className="mt-auto text-caption-1-semibold uppercase tracking-wider opacity-80">The Paper Moons tour</p>
          <p className="text-title-2-bold">Mira Vale</p>
          <div className="mt-3 grid grid-cols-2 gap-2 text-caption-2-semibold">
            <div><p className="opacity-60">Venue</p><p>Arena Lisboa</p></div>
            <div><p className="opacity-60">Date</p><p>Jan 24 · 20:00</p></div>
            <div><p className="opacity-60">Zone</p><p>Floor · GA+</p></div>
            <div><p className="opacity-60">Holder</p><p>L. Saris</p></div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-text-white/20 pt-3">
            <span className="font-mono text-caption-2-bold tracking-widest opacity-80">№ 004 218</span>
            <RiQrCodeLine className="size-8" aria-hidden />
          </div>
        </div>
      </div>
    </div>
  );
}

/* 29 — Comedy night, 4:5. Squash & stretch: every laugh squashes the emoji and pushes
   the meter; the meter overshoots and falls back like a real VU needle. */
export function LaughMeter() {
  const [laughs, setLaughs] = useState(0);
  const [level, setLevel] = useState(0);
  useEffect(() => {
    if (!level) return;
    const id = setTimeout(() => setLevel((l) => Math.max(0, l - 8)), 260);
    return () => clearTimeout(id);
  }, [level]);
  const laugh = () => {
    setLaughs((n) => n + 1);
    setLevel((l) => Math.min(100, l + 22));
  };
  return (
    <FxCard label="Comedy night: Dan Okafor" className="flex aspect-[4/5] w-full flex-col text-text-white">
      <Photo src={ENT.comedy} alt="A stand-up comedian under a spotlight" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex items-center justify-between p-4">
        <span className="rounded-full fx-glass px-2.5 py-1 text-caption-1-semibold">Thu · The Basement · 21:00</span>
      </div>
      <div className="relative mt-auto p-5">
        <p className="text-caption-1-semibold uppercase tracking-wider opacity-80">Stand-up · new hour</p>
        <h3 className="text-title-1-bold">Dan Okafor: Overthinker</h3>
        <div className="mt-4 flex items-center gap-3">
          <button type="button" onClick={laugh} aria-label="Laugh" className={cx("ent-press grid size-14 shrink-0 place-items-center rounded-2xl fx-glass text-3xl", FOCUS)}>
            <span key={laughs} className={laughs ? "ent-boing inline-block" : "inline-block"} aria-hidden>😂</span>
          </button>
          <div className="flex-1">
            <div className="flex justify-between text-caption-1-semibold">
              <span className="opacity-80">Laugh meter</span>
              <span className="tabular-nums" aria-live="polite">{laughs} laughs</span>
            </div>
            <div className="mt-1.5 flex h-3 gap-[3px]" aria-hidden>
              {Array.from({ length: 16 }, (_, i) => {
                const on = (i + 1) / 16 <= level / 100;
                return <span key={i} className={cx("flex-1 rounded-sm transition-colors duration-100", on ? (i > 12 ? "bg-status-rose-text" : i > 8 ? "bg-chart-8" : "bg-chart-2") : "bg-text-white/20")} />;
              })}
            </div>
          </div>
        </div>
        <Button className="mt-4 w-full" trailingIcon={RiArrowRightLine}>Tickets · $22</Button>
      </div>
    </FxCard>
  );
}

/* 30 — Opening night, 3:2. Follow-through: the curtains part on hover with a heavy
   ease and the fabric hems swing a moment after the curtain stops. */
export function CurtainCall() {
  const [open, setOpen] = useState(false);
  return (
    <FxCard label="Opening night: La Traviata" className="aspect-[3/2] w-full text-text-white">
      <div className="ent-stage absolute inset-0" data-open={open}>
        <Photo src={ENT.theater} alt="An opera house with red velvet seats and a lit stage" />
        <div className="fx-scrim-b absolute inset-0" />
        <div inert={!open} className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5">
          <div>
            <p className="text-caption-1-semibold uppercase tracking-wider opacity-80">Opening night · Dec 20</p>
            <h3 className="font-serif text-title-1-regular italic">La Traviata</h3>
            <p className="text-caption-1-medium opacity-80">Teatro Nacional · 2h 50m · 2 intermissions</p>
          </div>
          <Button>Choose seats</Button>
        </div>
        <div className="ent-curtain ent-curtain-l" aria-hidden><span /></div>
        <div className="ent-curtain ent-curtain-r" aria-hidden><span /></div>
        <div className="ent-valance" aria-hidden />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-pressed={open}
          className={cx("ent-curtain-cta absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-chart-8 px-4 py-2 text-body-2-bold text-text-primary shadow-lg", FOCUS)}
        >
          {open ? "Close curtain" : "Raise the curtain"}
        </button>
      </div>
    </FxCard>
  );
}

/* 31 — Split-flap countdown. Anticipation + timing: each digit flap folds down on
   change; the seconds flap is the heartbeat of the card. */
function Flap({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex gap-1">
        {value.split("").map((d, i) => (
          <span key={i} className="ent-flap ent-ink relative grid h-14 w-10 place-items-center overflow-hidden rounded-lg text-title-1-bold tabular-nums">
            <span key={d} className="ent-flap-digit">{d}</span>
            <span className="absolute inset-x-0 top-1/2 h-px bg-black opacity-60" aria-hidden />
          </span>
        ))}
      </div>
      <span className="text-caption-2-semibold uppercase tracking-wider text-text-tertiary">{label}</span>
    </div>
  );
}

export function FlapCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const target = new Date("2026-12-31T23:59:59").getTime();
  const left = Math.max(0, Math.floor(((target - (now ?? target - 30 * 86400000)) / 1000)));
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <FxCard label="Countdown to New Year's Eve live" className="flex flex-col items-center p-6 text-center">
      <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Doors open in</p>
      <div dir="ltr" className="mt-4 flex flex-wrap justify-center gap-3" role="timer" aria-live="off">
        <Flap value={pad(Math.floor(left / 86400))} label="Days" />
        <Flap value={pad(Math.floor((left % 86400) / 3600))} label="Hrs" />
        <Flap value={pad(Math.floor((left % 3600) / 60))} label="Min" />
        <Flap value={pad(left % 60)} label="Sec" />
      </div>
      <p className="mt-5 text-title-3-semibold text-text-primary">NYE Live at the Docks</p>
      <p className="text-body-2-regular text-text-secondary">Okto · Mira Vale · fireworks at midnight</p>
      <Button className="mt-4" variant="secondary" leadingIcon={RiCalendarEventLine}>Add to calendar</Button>
    </FxCard>
  );
}

/* 32 — Watch party, 3:2. Secondary action: friends' reactions bubble up from their
   avatars while the film keeps playing; your own reaction pops largest. */
const REACTIONS = ["😂", "😱", "😭", "🔥", "👏"];

export function WatchParty() {
  const [pops, setPops] = useState<{ id: number; e: string; x: number }[]>([]);
  const seq = useRef(0);
  useEffect(() => {
    const id = setInterval(() => {
      const p = { id: seq.current++, e: REACTIONS[Math.floor(Math.random() * REACTIONS.length)], x: 10 + Math.random() * 30 };
      setPops((ps) => [...ps.slice(-6), p]);
    }, 1400);
    return () => clearInterval(id);
  }, []);
  const react = (e: string) => {
    const p = { id: seq.current++, e, x: 70 + Math.random() * 15 };
    setPops((ps) => [...ps.slice(-6), p]);
  };
  return (
    <FxCard label="Watch party: Mint Condition" className="flex aspect-[3/2] min-h-[13rem] w-full flex-col text-text-white">
      <Photo src={ENT.couch} alt="Friends watching a movie on a sofa at night" />
      <div className="fx-scrim-b absolute inset-0" />
      <div className="relative flex items-center gap-2 p-4">
        <span className="flex items-center gap-1.5 rounded-full fx-glass px-2.5 py-1 text-caption-1-semibold">
          <span className="ent-beat size-1.5 rounded-full bg-chart-2" style={vars({ "--beat": "1.2s" })} aria-hidden /> In sync · 1:02:14
        </span>
      </div>
      {pops.map((p) => (
        <span key={p.id} className="ent-bubble pointer-events-none absolute bottom-20 text-2xl" style={{ insetInlineStart: `${p.x}%` }} aria-hidden>{p.e}</span>
      ))}
      <div className="relative mt-auto flex flex-wrap items-end justify-between gap-3 p-4">
        <div className="fx-fan-host">
          <p className="mb-1.5 text-body-2-semibold">Mint Condition · watch party</p>
          <Faces people={[AVATARS.ann, AVATARS.john, AVATARS.kianna, AVATARS.michael]} size="size-7" ring="ring-transparent" />
        </div>
        <div className="flex gap-1 rounded-full fx-glass p-1">
          {REACTIONS.map((e) => (
            <button key={e} type="button" aria-label={`React ${e}`} onClick={() => react(e)} className={cx("ent-emoji emoji-badge size-8 rounded-full text-[1.25rem]", FOCUS)}>{e}</button>
          ))}
        </div>
      </div>
    </FxCard>
  );
}

/* 33 — Encore vote. Follow-through: bars re-flow on every vote with a spring and the
   leader's crown hops to the new winner. */
const SONGS = [
  { id: "moons", title: "Paper Moons", votes: 412 },
  { id: "static", title: "Amber Static", votes: 388 },
  { id: "glass", title: "Glasshouse", votes: 241 },
  { id: "over", title: "Overpass", votes: 160 },
];

export function EncoreVote() {
  const [songs, setSongs] = useState(SONGS);
  const [mine, setMine] = useState<string | null>(null);
  const total = songs.reduce((s, x) => s + x.votes, 0);
  const lead = songs.reduce((a, b) => (b.votes > a.votes ? b : a));
  const vote = (id: string) => {
    setSongs((ss) => ss.map((s) => ({ ...s, votes: s.votes + (s.id === id ? 60 : 0) - (s.id === mine ? 60 : 0) })));
    setMine(id === mine ? null : id);
  };
  return (
    <FxCard label="Vote for the encore" className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <div className="relative size-12 shrink-0 overflow-hidden rounded-xl"><Photo src={ENT.concert} /></div>
        <div>
          <p className="text-title-3-semibold text-text-primary">Pick tonight's encore</p>
          <p className="text-caption-1-medium text-text-tertiary tabular-nums">{total.toLocaleString("en-US")} votes · closes at 22:30</p>
        </div>
      </div>
      <ul className="mt-4 flex flex-col gap-2" role="list">
        {songs.map((s, i) => {
          const pct = Math.round((s.votes / total) * 100);
          const picked = mine === s.id;
          return (
            <li key={s.id}>
              <button
                type="button"
                aria-pressed={picked}
                onClick={() => vote(s.id)}
                className={cx("relative flex w-full items-center gap-2 overflow-hidden rounded-xl border px-3 py-2.5 text-start", FOCUS, picked ? "border-accent-500" : "border-border-button-default hover:border-border-button-hover")}
              >
                <span className="fx-bar absolute inset-y-0 start-0 w-full" style={vars({ "--i": i })} aria-hidden>
                  <span className={cx("ent-vote block h-full", picked ? "bg-accent-100" : "bg-background-secondary-default")} style={{ width: `${pct}%` }} />
                </span>
                <span className="relative flex-1 text-body-2-semibold text-text-primary">{s.title}</span>
                {lead.id === s.id && <span key={lead.id} className="ent-boing relative text-base" aria-label="Leading">👑</span>}
                {picked && <RiCheckLine className="relative size-4 text-accent-600" aria-hidden />}
                <span className="relative w-10 text-end text-body-2-bold text-text-primary tabular-nums">{pct}%</span>
              </button>
            </li>
          );
        })}
      </ul>
    </FxCard>
  );
}

/* 34 — Weekend agenda. Pose to pose: the selected-day pill moves between two key
   poses with a stretch in the middle; the list re-staggers under it. */
const WEEKEND = [
  { day: "Fri", date: 12, items: [{ t: "19:00", what: "Halcyon Drift · IMAX", where: "Cinema City", src: ENT.scifi }, { t: "22:30", what: "Okto — Warehouse", where: "Docks 4", src: ENT.dj }] },
  { day: "Sat", date: 13, items: [{ t: "14:00", what: "Retro arcade night", where: "Pixel Bar", src: ENT.arcade }, { t: "20:00", what: "Dan Okafor stand-up", where: "The Basement", src: ENT.comedy }, { t: "23:40", what: "Keeper of Grey Point", where: "Hall 4", src: ENT.horror }] },
  { day: "Sun", date: 14, items: [{ t: "11:00", what: "Vinyl fair", where: "Market Hall", src: ENT.vinyl }, { t: "18:30", what: "La Traviata", where: "Teatro Nacional", src: ENT.theater }] },
];

export function WeekendAgenda() {
  const [d, setD] = useState(1);
  const day = WEEKEND[d];
  return (
    <FxCard label="Your weekend plan" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-3-semibold text-text-primary">Your weekend</p>
        <p className="text-caption-1-medium text-text-tertiary">Dec 12–14</p>
      </div>
      <div role="tablist" aria-label="Day" className="relative mt-4 grid grid-cols-3 rounded-2xl bg-background-secondary-default p-1">
        <span className="ent-daypill absolute inset-y-1 start-1 w-[calc((100%-0.5rem)/3)] rounded-xl bg-background-primary-default shadow-xs" style={vars({ "--d": d })} aria-hidden />
        {WEEKEND.map((w, i) => (
          <button key={w.day} type="button" role="tab" aria-selected={i === d} onClick={() => setD(i)} className={cx("relative flex flex-col items-center rounded-xl py-1.5", FOCUS)}>
            <span className={cx("text-caption-1-semibold", i === d ? "text-accent-600" : "text-text-tertiary")}>{w.day}</span>
            <span className={cx("text-title-3-bold tabular-nums", i === d ? "text-text-primary" : "text-text-secondary")}>{w.date}</span>
          </button>
        ))}
      </div>
      <ol key={d} className="mt-4 flex flex-col gap-2" role="tabpanel" aria-label={`${day.day} plans`}>
        {day.items.map((it, i) => (
          <li key={it.what} className="ent-rise flex items-center gap-3 rounded-2xl border border-border-button-default p-2 pe-3" style={vars({ "--i": i })}>
            <div className="relative size-12 shrink-0 overflow-hidden rounded-xl"><Photo src={it.src} /></div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-body-2-semibold text-text-primary">{it.what}</p>
              <p className="flex items-center gap-1 text-caption-1-medium text-text-tertiary"><RiMapPin2Line className="size-3.5" aria-hidden />{it.where}</p>
            </div>
            <span className="text-body-2-bold text-text-primary tabular-nums">{it.t}</span>
          </li>
        ))}
      </ol>
    </FxCard>
  );
}

/* 35 — Season pass, 21:9. Secondary action + timing: stage beams sweep on a slow
   loop and an endless ticker of upcoming shows runs linear underneath. */
const TICKER = ["Mira Vale · Jan 24", "Golden Hour Fest · Jul 17", "La Traviata · Dec 20", "NYE at the Docks · Dec 31", "Dan Okafor · every Thu", "Okto — Warehouse · Fri"];

export function SeasonPass() {
  return (
    <FxCard label="Season pass 2027" className="flex aspect-[21/9] min-h-[22rem] w-full flex-col text-text-white">
      <Photo src={ENT.concert} alt="A huge concert crowd under violet and orange stage lights" />
      <div className="fx-scrim-s absolute inset-0" />
      <div className="ent-beams pointer-events-none absolute inset-0" aria-hidden>
        <i /><i /><i />
      </div>
      <div className="relative flex max-w-xl flex-1 flex-col justify-center p-6 sm:p-8">
        <span className="w-fit rounded-full bg-chart-8 px-2.5 py-1 text-caption-1-bold text-text-primary">Season pass 2027</span>
        <h3 className="mt-3 text-title-1-bold text-balance sm:text-display-3-bold">Every show. One pass.</h3>
        <p className="mt-2 max-w-md text-body-regular opacity-85">Concerts, comedy, cinema premieres and festivals — 40+ nights across the city, with priority entry.</p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button className="fx-cta" trailingIcon={RiArrowRightLine}>Get the pass · $39/mo</Button>
          <span className="flex items-center gap-1 text-body-2-medium opacity-85"><RiStarLine className="size-4" aria-hidden /> 18,400 members</span>
        </div>
      </div>
      <div className="relative overflow-hidden border-t border-text-white/15 bg-[var(--fx-scrim)] py-2.5" aria-label="Upcoming shows">
        <div className="fx-marquee flex w-max gap-8 whitespace-nowrap ps-8 text-body-2-semibold">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-8" aria-hidden={i >= TICKER.length}>
              {t}<span className="text-chart-8">✦</span>
            </span>
          ))}
        </div>
      </div>
    </FxCard>
  );
}
