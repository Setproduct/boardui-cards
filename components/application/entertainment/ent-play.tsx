"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { RiCoinFill } from "@/components/foundations/icons/remix/RiCoinFill";
import { RiFireFill } from "@/components/foundations/icons/remix/RiFireFill";
import { RiFlashlightFill } from "@/components/foundations/icons/remix/RiFlashlightFill";
import { RiGamepadFill } from "@/components/foundations/icons/remix/RiGamepadFill";
import { RiGiftFill } from "@/components/foundations/icons/remix/RiGiftFill";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiShieldFill } from "@/components/foundations/icons/remix/RiShieldFill";
import { RiSwordFill } from "@/components/foundations/icons/remix/RiSwordFill";
import { RiTrophyFill } from "@/components/foundations/icons/remix/RiTrophyFill";
import { RiUserAddLine } from "@/components/foundations/icons/remix/RiUserAddLine";
import { RiVipCrownFill } from "@/components/foundations/icons/remix/RiVipCrownFill";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import { AVATARS, FxCard, Photo, vars } from "@/components/application/gallery/fx-kit";
import { ENT } from "./ent-art";
import { FOCUS } from "./ent-screen";
import { Img } from "@/components/foundations/image/img";

/* 19 — Game key art, 3:4. Solid drawing: three depth layers (sky, art, title) move at
   different rates under the cursor, so a flat card reads as a volume. */
export function GameKeyArt() {
  const [p, setP] = useState({ x: 0, y: 0 });
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setP({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
  };
  return (
    <FxCard label="Game: Skyreach" className="aspect-[3/4] w-full text-text-white" lift={false}>
      <div
        className="ent-parallax absolute inset-0"
        onPointerMove={onMove}
        onPointerLeave={() => setP({ x: 0, y: 0 })}
        style={vars({ "--px": p.x, "--py": p.y })}
      >
        <div className="ent-layer absolute -inset-6" style={vars({ "--depth": 18 })}>
          <Photo src={ENT.gameWorld} alt="Floating islands and a crystal castle at sunrise" />
        </div>
        <div className="fx-scrim-b absolute inset-0" />
        <div className="ent-layer ent-motes absolute inset-0" style={vars({ "--depth": -30 })} aria-hidden>
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} style={vars({ "--x": `${(i * 37) % 100}%`, "--y": `${(i * 53) % 80}%`, "--i": i })} />
          ))}
        </div>
        <div className="ent-layer relative flex h-full flex-col p-5" style={vars({ "--depth": -10 })}>
          <span className="w-fit rounded-md fx-glass px-2 py-1 text-caption-1-bold">Early access · PC / Console</span>
          <div className="mt-auto">
            <p className="text-caption-1-semibold uppercase tracking-[0.3em] opacity-80">Open-world adventure</p>
            <h3 className="mt-1 text-display-3-bold tracking-tight">SKYREACH</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {["Co-op", "Crafting", "Exploration"].map((t) => (
                <span key={t} className="rounded-full fx-glass px-2 py-0.5 text-caption-1-semibold">{t}</span>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2">
              <Button className="flex-1" leadingIcon={RiGamepadFill}>Wishlist</Button>
              <span className="rounded-xl fx-glass px-3 py-2 text-body-2-bold tabular-nums">$29.99</span>
            </div>
          </div>
        </div>
      </div>
    </FxCard>
  );
}

/* 20 — Achievement unlocked. Exaggeration: the toast slides in, the trophy overshoots
   to 1.4× and a ring of sparks bursts, then everything settles to rest. */
export function AchievementToast() {
  const [n, setN] = useState(0);
  return (
    <FxCard label="Achievement unlocked" className="flex flex-col gap-4 !bg-background-secondary-default p-5">
      <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Toast · system overlay</p>
      <div key={n} className="ent-toast ent-ink flex items-center gap-3 rounded-2xl p-3 pe-4 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)]">
        {/* The toast is `ent-ink` — a physical object, black in both themes — and
            `chart-8` is yellow-400 in both themes too. So the gold has to be a
            solid fill with fixed dark ink, the way `edu-levelup` and the `Spring
            '27` badge already do it. A translucent wash was wrong twice over: 24%
            of yellow over neutral-950 composites to rgb(69 56 8), a 15% olive that
            reads as dirt rather than gold, and it left the ink on a
            theme-following token, so in light mode it painted near-black text on
            that olive — 1.71:1, invisible. Solid fill measures 9.31:1. */}
        <span className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-chart-8 text-accent-950">
          <RiTrophyFill className="ent-trophy size-6" aria-hidden />
          <span className="ent-sparks absolute inset-0" aria-hidden>
            {Array.from({ length: 8 }, (_, i) => <i key={i} style={vars({ "--a": `${i * 45}deg` })} />)}
          </span>
        </span>
        <div className="min-w-0">
          <p className="text-caption-1-semibold uppercase tracking-wider opacity-60">Achievement unlocked</p>
          <p className="truncate text-body-semibold">Cloud Walker</p>
          <p className="text-caption-1-medium opacity-60">Glide for 1 km without landing · 2.1% of players</p>
        </div>
        <span className="ms-auto shrink-0 rounded-md bg-chart-8 px-1.5 py-0.5 text-caption-1-bold text-accent-950 tabular-nums">+50G</span>
      </div>
      <Button variant="secondary" onClick={() => setN((v) => v + 1)}>Unlock again</Button>
    </FxCard>
  );
}

/* 21 — Mystery drop, 1:1. Anticipation: the chest shakes harder and harder before it
   opens; the reward pops with squash & stretch. */
const LOOT = [
  { name: "Aurora glider", rarity: "Legendary", tone: "text-status-yellow-text bg-status-yellow-background" },
  { name: "Ember cape", rarity: "Epic", tone: "text-status-purple-text bg-status-purple-background" },
  { name: "Sky compass", rarity: "Rare", tone: "text-status-blue-text bg-status-blue-background" },
];

export function MysteryDrop() {
  const [state, setState] = useState<"idle" | "shaking" | "open">("idle");
  const [loot, setLoot] = useState(0);
  const open = () => {
    if (state === "shaking") return;
    if (state === "open") return setState("idle");
    setState("shaking");
    setTimeout(() => {
      setLoot((v) => (v + 1) % LOOT.length);
      setState("open");
    }, 900);
  };
  const item = LOOT[loot];
  return (
    <FxCard label="Daily mystery drop" className="flex aspect-square flex-col items-center p-5 text-center">
      <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Daily drop · 1 left</p>
      <div className="relative my-auto grid size-32 place-items-center">
        <span className={cx("ent-halo absolute inset-0 rounded-full", state === "open" && "ent-halo-on")} aria-hidden />
        {state === "open" ? (
          <div className="ent-reward flex flex-col items-center">
            <span className={cx("grid size-20 place-items-center rounded-3xl", item.tone)}><RiVipCrownFill className="size-10" aria-hidden /></span>
          </div>
        ) : (
          <span data-state={state} className="ent-chest grid size-24 place-items-center rounded-3xl bg-accent-500 text-text-white shadow-[inset_0_-6px_0_rgb(0_0_0/0.15)]">
            <RiGiftFill className="size-12" aria-hidden />
          </span>
        )}
      </div>
      <div className="min-h-12" aria-live="polite">
        {state === "open" ? (
          <>
            <p className={cx("ent-drop mx-auto w-fit rounded-full px-2 py-0.5 text-caption-1-bold", item.tone)}>{item.rarity}</p>
            <p className="ent-drop mt-1 text-headline-semibold text-text-primary">{item.name}</p>
          </>
        ) : (
          <p className="text-body-2-medium text-text-secondary">{state === "shaking" ? "Something's moving…" : "What's inside today?"}</p>
        )}
      </div>
      <Button className="mt-3 w-full" onClick={open} disabled={state === "shaking"}>{state === "open" ? "Close" : "Open drop"}</Button>
    </FxCard>
  );
}

/* 22 — Leaderboard. Follow-through: when scores change, rows glide to their new rank
   (FLIP) and overshoot slightly; your row gets a brief glow. */
const PLAYERS = [
  { id: "kianna", name: "Kianna", src: AVATARS.kianna, score: 18420 },
  { id: "john", name: "John", src: AVATARS.john, score: 17990 },
  { id: "you", name: "You", src: AVATARS.livia, score: 17310 },
  { id: "aspen", name: "Aspen", src: AVATARS.aspen, score: 16880 },
  { id: "michael", name: "Michael", src: AVATARS.michael, score: 15020 },
];

export function Leaderboard() {
  const [players, setPlayers] = useState(PLAYERS);
  const rows = useRef(new Map<string, HTMLLIElement>());
  const before = useRef(new Map<string, number>());
  const sorted = [...players].sort((a, b) => b.score - a.score);

  const score = () => {
    sorted.forEach((p) => {
      const el = rows.current.get(p.id);
      if (el) before.current.set(p.id, el.getBoundingClientRect().top);
    });
    setPlayers((ps) => ps.map((p) => (p.id === "you" ? { ...p, score: p.score + 700 + Math.round(Math.random() * 400) } : { ...p, score: p.score + Math.round(Math.random() * 300) })));
  };

  useEffect(() => {
    rows.current.forEach((el, id) => {
      const prev = before.current.get(id);
      if (prev === undefined) return;
      const dy = prev - el.getBoundingClientRect().top;
      if (!dy) return;
      el.animate([{ transform: `translateY(${dy}px)` }, { transform: "none" }], { duration: 620, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" });
    });
    before.current.clear();
  }, [players]);

  return (
    <FxCard label="Weekly leaderboard" className="flex flex-col p-5">
      <div className="flex items-baseline justify-between">
        <p className="text-title-3-semibold text-text-primary">Weekly leaderboard</p>
        <p className="text-caption-1-medium text-text-tertiary">Resets in 2d 14h</p>
      </div>
      <ol className="mt-4 flex flex-col gap-1.5" role="list">
        {sorted.map((p, rank) => (
          <li
            key={p.id}
            ref={(el) => { if (el) rows.current.set(p.id, el); else rows.current.delete(p.id); }}
            className={cx("flex items-center gap-3 rounded-xl px-3 py-2", p.id === "you" ? "bg-accent-50 ring-1 ring-accent-200" : "bg-background-secondary-default")}
          >
            <span className={cx("grid size-6 place-items-center rounded-full text-caption-1-bold tabular-nums", rank === 0 ? "bg-chart-8 text-text-primary" : "text-text-tertiary")}>
              {rank === 0 ? <RiVipCrownFill className="size-3.5" aria-hidden /> : rank + 1}
            </span>
            <Img src={p.src} alt="" className="size-8 rounded-full object-cover" />
            <span className={cx("flex-1 text-body-2-semibold", p.id === "you" ? "text-accent-600" : "text-text-primary")}>{p.name}</span>
            <span key={p.score} className="ent-drop text-body-2-bold text-text-primary tabular-nums">{p.score.toLocaleString("en-US")}</span>
          </li>
        ))}
      </ol>
      <Button className="mt-4" leadingIcon={RiFlashlightFill} onClick={score}>Play a round</Button>
    </FxCard>
  );
}

/* 23 — Live stream, 9:16. Secondary action: chat keeps scrolling and hearts float up
   while the viewer's attention stays on the streamer. */
const CHAT = [
  { who: "pixelpete", text: "THAT JUMP 😱", tone: "text-chart-2" },
  { who: "mara.v", text: "how is he this calm", tone: "text-chart-3" },
  { who: "okto", text: "clip it clip it", tone: "text-chart-4" },
  { who: "rue", text: "gg go next", tone: "text-chart-8" },
  { who: "lowtide", text: "first time here, this is wild", tone: "text-chart-5" },
  { who: "sun", text: "W streamer", tone: "text-chart-1" },
];

export function LiveStream() {
  const [hearts, setHearts] = useState<number[]>([]);
  const [lines, setLines] = useState(CHAT.slice(0, 3).map((c, i) => ({ ...c, id: i })));
  const seq = useRef(3);
  useEffect(() => {
    const id = setInterval(() => {
      const k = seq.current++;
      setLines((l) => [...l.slice(-3), { ...CHAT[k % CHAT.length], id: k }]);
    }, 1600);
    return () => clearInterval(id);
  }, []);
  const love = () => {
    const id = seq.current++;
    setHearts((h) => [...h.slice(-8), id]);
    setTimeout(() => setHearts((h) => h.filter((x) => x !== id)), 2400);
  };
  return (
    <FxCard label="Live stream: Jaydon plays Skyreach" className="flex aspect-[9/16] w-full flex-col text-text-white">
      <Photo src={ENT.streamer} alt="A streamer reacting at his desk" />
      <div className="fx-scrim-call absolute inset-0" />
      <div className="relative flex items-center gap-2 p-4">
        <Img src={AVATARS.jaydon} alt="" className="size-9 rounded-full object-cover ring-2 ring-text-error-primary" />
        <div className="min-w-0">
          <p className="truncate text-body-2-semibold">jaydon_plays</p>
          <p className="text-caption-2-medium opacity-80">Skyreach · speedrun any%</p>
        </div>
        <span className="ms-auto rounded-md bg-text-error-primary px-1.5 py-0.5 text-caption-1-bold">LIVE</span>
      </div>
      <span className="relative ms-4 w-fit rounded-md fx-glass px-1.5 py-0.5 text-caption-1-bold tabular-nums">👁 8.2K</span>
      <div className="relative mt-auto p-4">
        <ul className="flex flex-col gap-1.5" aria-live="off">
          {lines.map((l) => (
            <li key={l.id} className="ent-chat w-fit max-w-[85%] rounded-xl bg-[var(--fx-scrim)] px-2.5 py-1 text-caption-1-medium">
              <span className={cx("font-semibold", l.tone)}>{l.who}</span> {l.text}
            </li>
          ))}
        </ul>
        <div className="mt-3 flex items-center gap-2">
          <span className="flex-1 rounded-full fx-glass px-3 py-2 text-caption-1-medium opacity-80">Say something…</span>
          <button type="button" aria-label="Send a heart" onClick={love} className={cx("ent-press grid size-9 place-items-center rounded-full bg-status-rose-text", FOCUS)}>
            <RiHeart3Fill className="size-5" aria-hidden />
          </button>
        </div>
      </div>
      {hearts.map((h, i) => (
        <RiHeart3Fill key={h} className="ent-float-heart size-6 text-status-rose-text" style={vars({ "--dx": `${(i % 3) * 10 - 10}px` })} aria-hidden />
      ))}
    </FxCard>
  );
}

/* 24 — Arcade cabinet, 4:5. Timing (steps): the CRT blinks INSERT COIN on hard steps,
   because that's how a 1985 screen moved. The coin drops on an arc. */
export function ArcadeCabinet() {
  const [credits, setCredits] = useState(0);
  const [drop, setDrop] = useState(0);
  return (
    <FxCard label="Arcade: Neon Rally" className="flex aspect-[4/5] w-full flex-col text-text-white">
      <Photo src={ENT.arcade} alt="Retro arcade cabinets glowing in neon" />
      <div className="absolute inset-0 bg-[var(--fx-scrim)] opacity-60" />
      <div className="relative m-5 flex flex-1 flex-col items-center justify-center rounded-[2rem] border-4 border-text-white/20 bg-[var(--fx-scrim)] p-5 text-center ent-crt">
        <p className="font-mono text-caption-1-bold uppercase tracking-[0.3em] text-chart-3">Hi-score 0098420</p>
        <p className="mt-3 font-mono text-display-4-bold tracking-tight text-chart-4">NEON<br />RALLY</p>
        <p className={cx("mt-4 font-mono text-body-2-bold tracking-[0.2em]", credits ? "text-chart-2" : "ent-blink text-chart-8")}>
          {credits ? "PRESS START" : "INSERT COIN"}
        </p>
        <p className="mt-1 font-mono text-caption-1-bold text-text-white/70 tabular-nums">CREDITS {String(credits).padStart(2, "0")}</p>
        <span key={drop} className={cx("pointer-events-none absolute -top-6 end-8", drop > 0 && "ent-coin")} aria-hidden>
          {drop > 0 && <RiCoinFill className="size-7 text-chart-8" />}
        </span>
      </div>
      <div className="relative flex gap-2 px-5 pb-5">
        <Button className="flex-1" variant="secondary" leadingIcon={RiCoinFill} onClick={() => { setDrop((d) => d + 1); setTimeout(() => setCredits((c) => Math.min(99, c + 1)), 520); }}>Insert coin</Button>
        <Button className="flex-1" disabled={!credits} onClick={() => setCredits((c) => c - 1)}>Start</Button>
      </div>
    </FxCard>
  );
}

/* 25 — Character card. Follow-through: stat bars overshoot and settle; switching class
   lets each bar spring to its new value with a little lag between them. */
const CLASSES = {
  Ranger: { icon: RiFlashlightFill, stats: [62, 88, 74, 40], tone: "bg-chart-2" },
  Knight: { icon: RiShieldFill, stats: [92, 38, 55, 70], tone: "bg-chart-4" },
  Mage: { icon: RiFireFill, stats: [44, 60, 96, 82], tone: "bg-chart-5" },
} as const;
type ClassName = keyof typeof CLASSES;
const STATS = ["Vitality", "Agility", "Power", "Focus"];

export function CharacterCard() {
  const [cls, setCls] = useState<ClassName>("Ranger");
  const c = CLASSES[cls];
  return (
    <FxCard label={`Character: Ilya the ${cls}`} className="flex flex-col p-5">
      <div className="flex items-center gap-3">
        <span key={cls} className={cx("ent-boing grid size-14 place-items-center rounded-2xl text-text-primary", c.tone)}>
          <c.icon className="size-7" aria-hidden />
        </span>
        <div>
          <p className="text-title-3-semibold text-text-primary">Ilya · Lv 34</p>
          <p className="text-body-2-medium text-text-secondary">{cls} · Skyreach</p>
        </div>
        <span className="ms-auto flex items-center gap-1 text-body-2-bold text-text-primary tabular-nums"><RiSwordFill className="size-4 text-foreground-icon-tertiary" aria-hidden /> 1,284</span>
      </div>
      <div role="radiogroup" aria-label="Class" className="mt-4 flex gap-1 rounded-xl bg-background-secondary-default p-1">
        {(Object.keys(CLASSES) as ClassName[]).map((name) => (
          <button key={name} type="button" role="radio" aria-checked={name === cls} onClick={() => setCls(name)} className={cx("ent-press flex-1 rounded-lg py-1.5 text-body-2-semibold", FOCUS, name === cls ? "bg-background-primary-default text-text-primary shadow-xs" : "text-text-secondary")}>
            {name}
          </button>
        ))}
      </div>
      <dl className="mt-4 flex flex-col gap-3">
        {STATS.map((label, i) => (
          <div key={label}>
            <div className="flex justify-between text-caption-1-semibold">
              <dt className="text-text-secondary">{label}</dt>
              <dd className="text-text-primary tabular-nums">{c.stats[i]}</dd>
            </div>
            <div className="mt-1 h-2 overflow-hidden rounded-full bg-background-tertiary-default">
              <div className="fx-bar h-full" style={vars({ "--i": i })}>
                <div className={cx("ent-stat h-full rounded-full", c.tone)} style={vars({ width: `${c.stats[i]}%`, "--i": i })} />
              </div>
            </div>
          </div>
        ))}
      </dl>
    </FxCard>
  );
}

/* 26 — Squad invite, wide. Overlapping action: the empty slots wobble like they're
   waiting; accepting slides a player in with a hop. */
const SQUAD = [
  { name: "Kianna", src: AVATARS.kianna, role: "Leader" },
  { name: "John", src: AVATARS.john, role: "Support" },
];

export function SquadInvite() {
  const [joined, setJoined] = useState(false);
  const slots = joined ? [...SQUAD, { name: "You", src: AVATARS.livia, role: "Scout" }] : SQUAD;
  return (
    <FxCard label="Squad invite from Kianna" className="relative flex flex-col gap-5 overflow-hidden p-5 sm:flex-row sm:items-center">
      <div className="absolute inset-0 -z-10 opacity-10"><Photo src={ENT.gamer} /></div>
      <div className="min-w-0 flex-1">
        <p className="text-caption-1-semibold uppercase tracking-wider text-text-tertiary">Squad invite · Ranked</p>
        <p className="mt-1 text-title-3-semibold text-text-primary">Kianna wants you in the squad</p>
        <p className="mt-1 text-body-2-regular text-text-secondary">Skyreach · Floating Isles · starts in 2 min</p>
      </div>
      <ul className="flex gap-3" role="list">
        {Array.from({ length: 4 }, (_, i) => {
          const p = slots[i];
          return (
            <li key={i} className="flex w-16 flex-col items-center gap-1 text-center">
              {p ? (
                <Img src={p.src} alt="" className={cx("size-14 rounded-2xl object-cover", i === 2 && joined && "ent-hopin")} />
              ) : (
                <span className="ent-wait grid size-14 place-items-center rounded-2xl border-2 border-dashed border-border-button-hover text-foreground-icon-quaternary" style={vars({ "--i": i })}>
                  <RiUserAddLine className="size-5" aria-hidden />
                </span>
              )}
              <span className="text-caption-2-semibold text-text-primary">{p?.name ?? "Open"}</span>
              <span className="text-caption-2-medium text-text-tertiary">{p?.role ?? "—"}</span>
            </li>
          );
        })}
      </ul>
      <div className="flex gap-2 sm:flex-col">
        <Button onClick={() => setJoined(true)} disabled={joined}>{joined ? "Joined" : "Accept"}</Button>
        <Button variant="secondary" onClick={() => setJoined(false)}>{joined ? "Leave" : "Decline"}</Button>
      </div>
    </FxCard>
  );
}
