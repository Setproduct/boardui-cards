"use client";

import { useEffect, useState } from "react";
import { RiAddLine } from "@/components/foundations/icons/remix/RiAddLine";
import { RiAtLine } from "@/components/foundations/icons/remix/RiAtLine";
import { RiCameraLine } from "@/components/foundations/icons/remix/RiCameraLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiCheckDoubleLine } from "@/components/foundations/icons/remix/RiCheckDoubleLine";
import { RiCheckLine } from "@/components/foundations/icons/remix/RiCheckLine";
import { RiEmotionLine } from "@/components/foundations/icons/remix/RiEmotionLine";
import { RiErrorWarningFill } from "@/components/foundations/icons/remix/RiErrorWarningFill";
import { RiHeart3Fill } from "@/components/foundations/icons/remix/RiHeart3Fill";
import { RiMicLine } from "@/components/foundations/icons/remix/RiMicLine";
import { RiNotification3Line } from "@/components/foundations/icons/remix/RiNotification3Line";
import { RiPhoneLine } from "@/components/foundations/icons/remix/RiPhoneLine";
import { RiReplyLine } from "@/components/foundations/icons/remix/RiReplyLine";
import { RiSendPlane2Fill } from "@/components/foundations/icons/remix/RiSendPlane2Fill";
import { RiUserFollowLine } from "@/components/foundations/icons/remix/RiUserFollowLine";
import { RiVideoOnLine } from "@/components/foundations/icons/remix/RiVideoOnLine";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";
import {
  FOCUS,
  Face,
  FxCard,
  IconAct,
  PEOPLE,
  Shot,
  Who,
  vars,
  type PersonKey,
} from "@/components/application/social/sc-kit";
import { Img } from "@/components/foundations/image/img";

/** A bubble that lands from its own side. `mine` flips side and tone. */
function Bubble({ mine, children, i = 0, now, className }: { mine?: boolean; children: React.ReactNode; i?: number; now?: boolean; className?: string }) {
  return (
    <div
      className={cx(
        "sc-bubble max-w-[80%] px-3.5 py-2 text-body-2-regular",
        mine ? "self-end rounded-2xl rounded-br-md bg-button-primary text-text-white" : "self-start rounded-2xl rounded-bl-md bg-background-secondary-default text-text-primary",
        now && "sc-bubble--now",
        className,
      )}
      style={vars({ "--i": i, "--from": mine ? "100% 100%" : "0% 100%" })}
    >
      {children}
    </div>
  );
}

function Typing() {
  return (
    <span className="sc-typing inline-flex items-center gap-1 self-start rounded-2xl rounded-bl-md bg-background-secondary-default px-3.5 py-3" aria-label="Typing">
      <i /><i /><i />
    </span>
  );
}

/* 33 · DM conversation. Bubbles land from the side they were sent from, a
   beat apart; then the other person types — timing does the storytelling. */
export function DirectMessage() {
  const [sent, setSent] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  return (
    <FxCard label="Direct message" className="flex flex-col">
      <div className="flex items-center gap-3 border-b border-separator-border p-3 ps-4">
        <span className="relative">
          <Face who="zara" size="size-9" />
          <span className="absolute -end-0.5 bottom-0 size-3 rounded-full bg-status-lime-text ring-2 ring-background-primary-default" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-body-semibold text-text-primary">Zara Bell</p>
          <p className="text-caption-1-medium text-status-lime-text">Active now</p>
        </div>
        <IconAct icon={RiPhoneLine} label="Call" />
        <IconAct icon={RiVideoOnLine} label="Video call" />
      </div>
      <div className="flex min-h-72 flex-col gap-1.5 p-4">
        <p className="mb-2 self-center text-caption-2-semibold text-text-tertiary">Today 18:20</p>
        <Bubble i={0}>are you coming to the rooftop thing? 🌇</Bubble>
        <Bubble i={1} mine>yes!! bringing the film camera</Bubble>
        <Bubble i={2}>perfect, Leo is bringing snacks</Bubble>
        {sent.map((m, k) => <Bubble key={k} mine now>{m}</Bubble>)}
        <span className="sc-bubble" style={vars({ "--i": 3 })}><Typing /></span>
      </div>
      <form
        className="flex items-center gap-2 border-t border-separator-border p-3"
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.trim()) return;
          setSent((s) => [...s, draft.trim()]);
          setDraft("");
        }}
      >
        <IconAct icon={RiCameraLine} label="Send a photo" />
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Message…" aria-label="Message" className={cx("h-10 min-w-0 flex-1 rounded-full bg-background-secondary-default px-4 text-body-2-regular text-text-primary placeholder:text-text-placeholder", FOCUS)} />
        <button type="submit" aria-label="Send" className={cx("grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-button-primary text-text-white transition-transform duration-150 active:scale-90", FOCUS)}>
          <RiSendPlane2Fill className="size-4" aria-hidden />
        </button>
      </form>
    </FxCard>
  );
}

/* 34 · Inbox list. Rows stagger in; unread counts pop with a squash. */
const INBOX: { who: PersonKey; text: string; t: string; unread?: number; typing?: boolean }[] = [
  { who: "zara", text: "perfect, Leo is bringing snacks", t: "now", unread: 2 },
  { who: "leo", text: "", t: "1m", typing: true },
  { who: "kenji", text: "Sent a photo", t: "12m", unread: 1 },
  { who: "amara", text: "You: see you thursday!", t: "2h" },
  { who: "maria", text: "haha that's so true", t: "Mon" },
];

export function InboxList() {
  return (
    <FxCard label="Inbox" className="flex flex-col p-2">
      <div className="flex items-center justify-between px-3 pb-1 pt-3">
        <p className="text-title-3-semibold text-text-primary">Messages</p>
        <IconAct icon={RiAddLine} label="New message" />
      </div>
      <ul className="fx-stagger">
        {INBOX.map((m, i) => (
          <li key={m.who} style={vars({ "--i": i })}>
            <button type="button" className={cx("flex w-full cursor-pointer items-center gap-3 rounded-2xl p-3 text-start hover:bg-background-secondary-default", FOCUS)}>
              <Face who={m.who} size="size-12" ring={!!m.unread} />
              <span className="min-w-0 flex-1">
                <span className={cx("block truncate text-body-2-semibold", m.unread ? "text-text-primary" : "text-text-secondary")}>{PEOPLE[m.who].name}</span>
                {m.typing ? (
                  <span className="sc-typing mt-1 inline-flex gap-1"><i /><i /><i /></span>
                ) : (
                  <span className={cx("block truncate text-caption-1-medium", m.unread ? "text-text-primary" : "text-text-tertiary")}>{m.text}</span>
                )}
              </span>
              <span className="flex flex-col items-end gap-1">
                <span className="text-caption-2-medium text-text-tertiary">{m.t}</span>
                {m.unread ? <span className="sc-pop grid size-5 place-items-center rounded-full bg-accent-500 text-caption-2-bold text-text-white" style={vars({ "--i": i + 3 })}>{m.unread}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </FxCard>
  );
}

/* 35 · Reaction picker. The tray grows from the button corner, each emoji
   pops a beat after the last, and the hovered one rises on an arc. */
const EMOJI = ["❤️", "😂", "😮", "😢", "🔥", "👏"] as const;

export function ReactionPicker() {
  const [open, setOpen] = useState(true);
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <FxCard label="Reaction picker" className="flex flex-col gap-3 p-5" lift={false}>
      <Who who="kianna" meta="20m" />
      <p className="text-body-regular text-text-primary">Just got the keys to the new studio!!! 🔑✨</p>
      <div className="relative flex items-center gap-2 pt-14">
        {open ? (
          <div className="sc-picker absolute bottom-12 start-0 flex gap-1 rounded-full border border-border-button-default bg-background-primary-default p-1.5 shadow-lg" role="group" aria-label="Reactions">
            {EMOJI.map((e, i) => (
              <button key={e} type="button" aria-label={`React ${e}`} onClick={() => { setPicked(e); setOpen(false); }} className={cx("sc-react emoji-badge size-10 cursor-pointer rounded-full text-[1.5rem]", FOCUS)} style={vars({ "--i": i })}>
                {e}
              </button>
            ))}
          </div>
        ) : null}
        <button type="button" onClick={() => setOpen((o) => !o)} className={cx("inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border-button-default px-3 text-body-2-semibold text-text-primary hover:border-border-button-hover", FOCUS)}>
          {picked ? <span key={picked} className="sc-boop text-headline-regular">{picked}</span> : <RiEmotionLine className="size-5" aria-hidden />}
          {picked ? "Reacted" : "React"}
        </button>
        <span className="text-caption-1-medium text-text-tertiary">❤️🔥😮 412</span>
      </div>
    </FxCard>
  );
}

/* 36 · Comments with replies. The reply nests under its parent with a drawn
   connector, and liking a comment squashes the small heart. */
export function CommentsCard() {
  const [replying, setReplying] = useState(false);
  return (
    <FxCard label="Comments" className="flex flex-col gap-4 p-5">
      <p className="text-headline-semibold text-text-primary">Comments <span className="text-text-tertiary">96</span></p>
      <div className="flex gap-3">
        <Face who="leo" size="size-8" />
        <div className="min-w-0 flex-1">
          <p className="text-body-2-regular text-text-primary"><span className="text-body-2-semibold">leo.m</span> the light in this is unreal. what film?</p>
          <div className="mt-1 flex items-center gap-3 text-caption-1-semibold text-text-tertiary">
            <span>2h</span><span>24 likes</span>
            <button type="button" onClick={() => setReplying((r) => !r)} className={cx("cursor-pointer rounded hover:text-text-primary", FOCUS)}>Reply</button>
          </div>
          <div className="relative mt-3 flex gap-3 ps-1">
            {/* The elbow reaches up behind the parent avatar to look attached to
                it, so it must paint *under* every avatar. It is a later sibling
                than leo's Face, and without `-z-10` it drew straight across his
                photo — a pale line through the portrait at every width, worst
                when the parent comment wrapped to one line and the line reached
                22px into the 32px avatar. `rounded-es` keeps the corner on the
                start edge in RTL, where the elbow has to curve the other way. */}
            <span className="sc-thread absolute -start-7 -top-10 -z-10 h-12 w-5 rounded-es-xl border-b-2 border-s-2 border-separator-border" aria-hidden />
            <Face who="zara" size="size-6" />
            <p className="text-body-2-regular text-text-primary"><span className="text-body-2-semibold">zarabell</span> Portra 400, pushed one stop 📸</p>
          </div>
          {replying ? (
            <div className="fx-pop mt-3 flex items-center gap-2 rounded-full bg-background-secondary-default py-1 ps-3 pe-1">
              <RiReplyLine className="size-4 text-foreground-icon-tertiary" aria-hidden />
              <input autoFocus placeholder="Reply to leo.m…" aria-label="Reply" className="h-8 min-w-0 flex-1 bg-transparent text-body-2-regular text-text-primary outline-none placeholder:text-text-placeholder" />
              <Button size="small">Post</Button>
            </div>
          ) : null}
        </div>
        <span className="pt-1"><HeartMini /></span>
      </div>
      <div className="flex gap-3">
        <Face who="amara" size="size-8" />
        <p className="min-w-0 flex-1 text-body-2-regular text-text-primary"><span className="text-body-2-semibold">amarastone</span> framing this for my wall, honestly 🖼️</p>
        <span className="pt-1"><HeartMini /></span>
      </div>
    </FxCard>
  );
}

function HeartMini() {
  const [on, setOn] = useState(false);
  return (
    <button type="button" aria-pressed={on} aria-label="Like comment" onClick={() => setOn((v) => !v)} className={cx("sc-like cursor-pointer rounded-full", FOCUS)}>
      <RiHeart3Fill key={String(on)} className={cx("sc-heart size-4", on ? "text-status-rose-text" : "text-foreground-icon-quaternary")} aria-hidden />
    </button>
  );
}

/* 37 · Notification stack. Collapsed, it is three cards deep; tap and they
   fan out one after another — overlapping action. */
const NOTIFS: { who: PersonKey; text: string; icon: typeof RiHeart3Fill; tone: string }[] = [
  { who: "zara", text: "liked your photo", icon: RiHeart3Fill, tone: "text-status-rose-text" },
  { who: "kenji", text: "started following you", icon: RiUserFollowLine, tone: "text-accent-500" },
  { who: "amara", text: "mentioned you in a comment", icon: RiAtLine, tone: "text-status-orange-text" },
  { who: "leo", text: "replied: “haha same”", icon: RiChat3Line, tone: "text-status-lime-text" },
];

export function NotificationStack() {
  const [open, setOpen] = useState(false);
  return (
    <FxCard label="Notifications" className="flex flex-col gap-3 p-5" lift={false}>
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-2 text-headline-semibold text-text-primary"><RiNotification3Line className="size-5" aria-hidden />Activity</p>
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className={cx("cursor-pointer rounded-md text-body-2-semibold text-accent-500", FOCUS)}>{open ? "Collapse" : "Show all"}</button>
      </div>
      <div className="sc-stack relative" style={{ height: open ? NOTIFS.length * 64 : 92, transition: "height 520ms var(--fx-spring)" }}>
        {NOTIFS.map((n, i) => {
          const Icon = n.icon;
          return (
            <div
              key={n.who}
              className="absolute inset-x-0 flex h-14 items-center gap-3 rounded-2xl border border-border-button-default bg-background-primary-default px-3 shadow-sm"
              style={{ ...vars({ "--i": i }), top: 0, zIndex: NOTIFS.length - i, transform: open ? `translateY(${i * 64}px)` : `translateY(${i * 10}px) scale(${1 - i * 0.05})`, opacity: open || i < 3 ? 1 : 0 }}
            >
              <span className="relative">
                <Face who={n.who} size="size-9" />
                <span className="absolute -bottom-1 -end-1 grid size-5 place-items-center rounded-full bg-background-primary-default"><Icon className={cx("size-3.5", n.tone)} aria-hidden /></span>
              </span>
              <p className="min-w-0 flex-1 truncate text-body-2-regular text-text-primary"><span className="text-body-2-semibold">{PEOPLE[n.who].handle}</span> {n.text}</p>
            </div>
          );
        })}
      </div>
    </FxCard>
  );
}

/* 38 · Voice note. The waveform fills left to right at constant speed —
   timing: playback is a clock, so it is linear. */
const WAVE = [6, 12, 18, 10, 22, 28, 16, 9, 20, 26, 14, 8, 18, 24, 12, 7, 15, 22, 10, 6, 14, 19, 9, 5];

export function VoiceNote() {
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setPos((p) => (p >= WAVE.length ? (setPlaying(false), 0) : p + 1)), 180);
    return () => clearInterval(t);
  }, [playing]);
  return (
    <FxCard label="Voice note" className="flex flex-col gap-3 p-5">
      <Who who="kenji" meta="Voice message · 0:12" size="size-8" />
      <div className="flex items-center gap-3 self-start rounded-2xl rounded-bl-md bg-background-secondary-default py-2.5 ps-2.5 pe-4">
        <button type="button" aria-label={playing ? "Pause" : "Play"} onClick={() => setPlaying((p) => !p)} className={cx("grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-button-primary text-text-white transition-transform active:scale-90", FOCUS)}>
          <span key={String(playing)} className="sc-boop text-body-semibold">{playing ? "❚❚" : "▶"}</span>
        </button>
        <span className="flex h-8 items-center gap-[3px]" aria-hidden>
          {WAVE.map((h, i) => (
            <span key={i} className={cx("w-[3px] rounded-full transition-colors duration-150", i < pos ? "bg-accent-500" : "bg-foreground-icon-quaternary")} style={{ height: h }} />
          ))}
        </span>
        <span className="text-caption-1-semibold text-text-secondary tabular-nums">0:{String(12 - Math.round((pos / WAVE.length) * 12)).padStart(2, "0")}</span>
      </div>
    </FxCard>
  );
}

/* 39 · Read receipts. Sent → delivered → seen, pose to pose; the seen avatars
   slide in beneath the message last. */
export function ReadReceipts() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (step >= 3) return;
    const t = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [step]);
  const label = ["Sending…", "Sent", "Delivered", "Seen by 3"][step];
  return (
    <FxCard label="Read receipts" className="flex min-h-56 flex-col justify-end gap-2 bg-background-secondary-default p-5">
      <div className="flex flex-col gap-1.5">
        <Bubble now className="!bg-background-primary-default">dinner at 8? I booked the long table 🍝</Bubble>
        <Bubble mine now>I&apos;m in! bringing wine</Bubble>
      </div>
      <div className="flex items-center justify-end gap-1.5">
        <span key={label} className="sc-roll text-caption-1-medium text-text-tertiary" aria-live="polite">{label}</span>
        {step >= 1 ? (step >= 2 ? <RiCheckDoubleLine className={cx("size-4", step >= 3 ? "text-accent-500" : "text-foreground-icon-tertiary")} aria-hidden /> : <RiCheckLine className="size-4 text-foreground-icon-tertiary" aria-hidden />) : null}
      </div>
      {step >= 3 ? (
        <div className="flex justify-end -space-x-1.5">
          {(["zara", "leo", "amara"] as PersonKey[]).map((w, i) => (
            <span key={w} className="sc-bubble sc-bubble--now" style={vars({ "--from": "100% 50%", animationDelay: `${i * 80}ms` })}><Face who={w} size="size-5" className="ring-2 ring-background-secondary-default" /></span>
          ))}
        </div>
      ) : null}
      <button type="button" onClick={() => setStep(0)} className={cx("cursor-pointer self-start rounded-md text-caption-1-semibold text-accent-500", FOCUS)}>Replay</button>
    </FxCard>
  );
}

/* 40 · Group chat. Members in a mosaic header; messages carry their sender's
   face only at the start of each run — staging the conversation. */
export function GroupChat() {
  return (
    <FxCard label="Group chat" className="flex flex-col">
      <div className="flex items-center gap-3 border-b border-separator-border p-4">
        <span className="grid size-11 shrink-0 grid-cols-2 overflow-hidden rounded-2xl">
          {(["zara", "leo", "kenji", "amara"] as PersonKey[]).map((w) => <Img key={w} src={PEOPLE[w].src} alt="" className="size-full object-cover" />)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-body-semibold text-text-primary">Rooftop crew 🌇</p>
          <p className="truncate text-caption-1-medium text-text-tertiary">Zara, Leo, Kenji, Amara + you</p>
        </div>
      </div>
      <div className="flex flex-col gap-3 p-4">
        {([
          ["leo", ["who's got the speaker?", "mine died 🥲"]],
          ["kenji", ["I do! also bringing fairy lights"]],
          ["amara", ["icon 🫶"]],
        ] as [PersonKey, string[]][]).map(([w, msgs], k) => (
          <div key={w} className="flex items-end gap-2">
            <Face who={w} size="size-7" />
            <div className="flex min-w-0 flex-col gap-1">
              <span className="ms-1 text-caption-2-semibold text-text-tertiary">{PEOPLE[w].name.split(" ")[0]}</span>
              {msgs.map((m, j) => <Bubble key={m} i={k * 2 + j} className="!max-w-full">{m}</Bubble>)}
            </div>
          </div>
        ))}
      </div>
    </FxCard>
  );
}

/* 41 · Mention / @ autocomplete. The suggestion list rolls up under the
   caret, filtered as you type — pose to pose on each keystroke. */
export function MentionComposer() {
  const [q, setQ] = useState("@z");
  const term = q.split("@").pop()?.toLowerCase() ?? "";
  const list = (Object.keys(PEOPLE) as PersonKey[]).filter((k) => q.includes("@") && (PEOPLE[k].handle.includes(term) || PEOPLE[k].name.toLowerCase().includes(term))).slice(0, 4);
  return (
    <FxCard label="Mention composer" className="flex flex-col gap-3 p-5" lift={false}>
      <p className="text-headline-semibold text-text-primary">New post</p>
      <div className="relative">
        <textarea value={q} onChange={(e) => setQ(e.target.value)} rows={3} aria-label="Write a post" className={cx("w-full resize-none rounded-2xl bg-background-secondary-default p-3.5 text-body-regular text-text-primary", FOCUS)} />
        {list.length && !q.endsWith(" ") ? (
          <ul key={term} className="fx-pop absolute inset-x-2 top-full z-10 mt-1 rounded-2xl border border-border-button-default bg-background-primary-default p-1 shadow-lg" role="listbox" aria-label="Mention suggestions">
            {list.map((k) => (
              <li key={k} role="option" aria-selected={false}>
                <button type="button" onClick={() => setQ(q.replace(/@\w*$/, `@${PEOPLE[k].handle} `))} className={cx("flex w-full cursor-pointer items-center gap-2.5 rounded-xl p-2 text-start hover:bg-background-secondary-default", FOCUS)}>
                  <Who who={k} size="size-7" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <div className="mt-auto flex items-center gap-1 pt-28">
        <IconAct icon={RiCameraLine} label="Add photo" />
        <IconAct icon={RiMicLine} label="Add voice" />
        <IconAct icon={RiEmotionLine} label="Add emoji" />
        <Button size="small" className="ms-auto">Post</Button>
      </div>
    </FxCard>
  );
}

/* 42 · Failed to send. The bubble shakes "no" once — anticipation in
   reverse — then waits with a clear retry. */
export function SendFailed() {
  const [state, setState] = useState<"failed" | "sending" | "sent">("failed");
  const [shake, setShake] = useState(1);
  return (
    <FxCard label="Message failed" className="flex min-h-48 flex-col justify-end gap-2 p-5">
      <Bubble now>send me the playlist pls 🎶</Bubble>
      <div className="flex items-center justify-end gap-2">
        {state === "failed" ? <RiErrorWarningFill className="size-5 shrink-0 text-text-error-primary" aria-hidden /> : null}
        <Bubble mine now className={cx(state === "failed" && "sc-shake !bg-background-secondary-default !text-text-primary ring-1 ring-border-error-default")} key={shake}>
          here you go → Sunday Slow Jams
        </Bubble>
      </div>
      <p className={cx("self-end text-caption-1-medium", state === "failed" ? "text-text-error-primary" : "text-text-tertiary")} aria-live="polite">
        {state === "failed" ? "Not delivered. " : state === "sending" ? "Sending…" : "Delivered"}
        {state === "failed" ? (
          <button type="button" onClick={() => { setState("sending"); setTimeout(() => setState("sent"), 900); }} className={cx("cursor-pointer rounded text-caption-1-semibold underline underline-offset-2", FOCUS)}>Tap to retry</button>
        ) : null}
      </p>
      {state === "sent" ? <button type="button" onClick={() => { setState("failed"); setShake((s) => s + 1); }} className={cx("cursor-pointer self-start rounded-md text-caption-1-semibold text-accent-500", FOCUS)}>Fail again</button> : null}
    </FxCard>
  );
}

/* 43 · Photo message. The image unblurs as it "downloads" — slow out — while
   a ring fills around the download glyph. */
export function PhotoMessage() {
  const [loaded, setLoaded] = useState(false);
  return (
    <FxCard label="Photo message" className="flex flex-col gap-2 p-5">
      <Who who="amara" meta="sent a photo" size="size-8" />
      <button type="button" onClick={() => setLoaded(true)} aria-label={loaded ? "Photo" : "Download photo"} className={cx("relative aspect-[4/3] w-4/5 cursor-pointer overflow-hidden rounded-2xl rounded-bl-md", FOCUS)}>
        <Shot slug="dinner-party" className={cx("transition-[filter,scale] duration-1000 [transition-timing-function:var(--fx-out)]", loaded ? "blur-0 scale-100" : "scale-110 blur-xl")} />
        {!loaded ? <span className="fx-glass absolute inset-0 m-auto grid size-14 place-items-center rounded-full text-caption-1-bold text-text-white">2.4 MB</span> : null}
      </button>
      <Bubble i={1}>last night was the best 🥹</Bubble>
    </FxCard>
  );
}

/* 44 · Quick replies. Suggestion chips slide up in sequence; picking one
   sends a bubble from that chip's side. */
export function QuickReplies() {
  const [sent, setSent] = useState<string | null>(null);
  const options = ["Sounds great! 🙌", "Can't make it 😢", "What time?"];
  return (
    <FxCard label="Quick replies" className="flex min-h-64 flex-col justify-end gap-2 bg-background-secondary-default p-5">
      <Bubble now className="!bg-background-primary-default">Climbing at 7 tonight? 🧗</Bubble>
      {sent ? <Bubble mine now key={sent}>{sent}</Bubble> : null}
      {!sent ? (
        <div className="fx-stagger mt-2 flex flex-wrap justify-end gap-2" data-play="">
          {options.map((o, i) => (
            <button key={o} type="button" onClick={() => setSent(o)} style={vars({ "--i": i })} className={cx("cursor-pointer rounded-full border border-accent-500 bg-background-primary-default px-3 py-1.5 text-body-2-semibold text-accent-500 transition-transform active:scale-95", FOCUS)}>{o}</button>
          ))}
        </div>
      ) : (
        <button type="button" onClick={() => setSent(null)} className={cx("cursor-pointer self-start rounded-md text-caption-1-semibold text-accent-500", FOCUS)}>Reset</button>
      )}
    </FxCard>
  );
}

/* 45 · Incoming video call, 9:16. Rings pulse out of the caller — secondary
   action — while accept and decline wait. */
export function IncomingCall() {
  const [state, setState] = useState<"ring" | "on" | "off">("ring");
  return (
    <FxCard label="Incoming video call" className="relative aspect-[9/16] max-h-[36rem]">
      <Shot slug="video-call" className={cx("transition-[filter] duration-700", state === "ring" && "blur-md brightness-75")} />
      <div className="fx-scrim-call absolute inset-0" />
      <div className="relative flex h-full flex-col items-center justify-between p-6 text-center">
        <div className="mt-6 flex flex-col items-center gap-3">
          {state === "ring" ? <span className="fx-pulse grid rounded-full text-text-white"><Face who="leo" size="size-20" /></span> : null}
          <p className="text-title-2-semibold text-text-white">Leo Marchetti</p>
          <p className="text-body-2-medium text-text-white/75" aria-live="polite">{state === "ring" ? "Video call…" : state === "on" ? "00:04" : "Call declined"}</p>
        </div>
        {state === "ring" ? (
          <div className="flex gap-12">
            <span className="flex flex-col items-center gap-2">
              <button type="button" aria-label="Decline" onClick={() => setState("off")} className={cx("grid size-14 cursor-pointer place-items-center rounded-full bg-button-danger text-text-white transition-transform active:scale-90", FOCUS)}><RiPhoneLine className="size-6 rotate-[135deg]" aria-hidden /></button>
              <span className="text-caption-1-medium text-text-white">Decline</span>
            </span>
            <span className="flex flex-col items-center gap-2">
              <button type="button" aria-label="Accept" onClick={() => setState("on")} className={cx("fx-wiggle grid size-14 cursor-pointer place-items-center rounded-full bg-status-lime-text text-text-white transition-transform active:scale-90", FOCUS)}><RiVideoOnLine className="size-6" aria-hidden /></button>
              <span className="text-caption-1-medium text-text-white">Accept</span>
            </span>
          </div>
        ) : (
          <Button variant="secondary" onClick={() => setState("ring")}>Call again</Button>
        )}
      </div>
    </FxCard>
  );
}

/* 46 · Emoji reaction bar under a message. Counts squash when they change;
   your own reactions get an accent outline. */
export function ReactionBar() {
  const [mine, setMine] = useState<Record<string, boolean>>({ "🔥": true });
  const base: Record<string, number> = { "❤️": 12, "😂": 8, "🔥": 5, "👏": 3 };
  return (
    <FxCard label="Message reactions" className="flex flex-col gap-3 p-5">
      <Bubble now>we hit 10K members today!!! thank you all 🥳</Bubble>
      <div className="flex flex-wrap gap-1.5">
        {Object.entries(base).map(([e, n]) => {
          const on = !!mine[e];
          return (
            <button key={e} type="button" aria-pressed={on} onClick={() => setMine((m) => ({ ...m, [e]: !on }))} className={cx("inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-caption-1-semibold transition-colors", on ? "border-accent-500 bg-status-blue-background text-text-primary" : "border-border-button-default text-text-secondary hover:border-border-button-hover", FOCUS)}>
              <span>{e}</span>
              <span key={String(on)} className="sc-boop tabular-nums">{n + (on ? 1 : 0)}</span>
            </button>
          );
        })}
        <IconAct icon={RiEmotionLine} label="Add reaction" className="!size-8" />
      </div>
    </FxCard>
  );
}

/* 47 · Story reply. A reply to a story keeps the story as a tile beside it,
   so the context travels with the message. */
export function StoryReply() {
  return (
    <FxCard label="Story reply" className="flex flex-col gap-2 p-5">
      <p className="text-caption-1-medium text-text-tertiary">You replied to their story</p>
      <div className="flex items-end justify-end gap-2">
        <div className="relative aspect-[9/16] w-20 shrink-0 overflow-hidden rounded-xl">
          <Shot slug="story-surf" />
        </div>
      </div>
      <Bubble mine i={0}>how is the water this early?? 🌊</Bubble>
      <Bubble i={1}>freezing but WORTH IT</Bubble>
      <span className="sc-bubble ms-1 self-start text-title-3-regular" style={vars({ "--i": 2 })}>🥶🏄‍♀️</span>
    </FxCard>
  );
}
