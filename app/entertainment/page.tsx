"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { ENTERTAINMENT_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  Documentary,
  NowShowing,
  PopcornCombo,
  RateIt,
  SeatPicker,
  TicketFlip,
  TopShelf,
  TrailerPlayer,
  UpNext,
} from "@/components/application/entertainment/ent-screen";
import {
  ArtistSpotlight,
  DjSet,
  KaraokeLyrics,
  Mixtape,
  NowPlaying,
  PlaylistStack,
  PodcastEpisode,
  Turntable,
  YearInSound,
} from "@/components/application/entertainment/ent-sound";
import {
  AchievementToast,
  ArcadeCabinet,
  CharacterCard,
  GameKeyArt,
  Leaderboard,
  LiveStream,
  MysteryDrop,
  SquadInvite,
} from "@/components/application/entertainment/ent-play";
import {
  CurtainCall,
  EncoreVote,
  FestivalLineup,
  FlapCountdown,
  HoloPass,
  LaughMeter,
  SeasonPass,
  WatchParty,
  WeekendAgenda,
} from "@/components/application/entertainment/ent-live";

const SECTION_IDS = ENTERTAINMENT_NAV.map((item) => item.id);

export default function EntertainmentPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Entertainment" title="35 entertainment cards you can play with">
          Film, music, games and live nights. Most cards respond to input: flip a ticket, drop the needle, open a loot chest, raise the curtain. Each caption names the Disney principle behind its motion.
        </FxHeader>

        <FxSection id="ent-screen" range="01–09" title="Film and series" note="One title on stage at a time. A wide marquee. A top-3 shelf that dims the rest. A poster that turns into a ticket. A trailer that letterboxes itself. An autoplay countdown, a rating, a seat map and a docuseries.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={1} name="Now showing · 21:9" motion="Staging · secondary action" className="md:col-span-2 xl:col-span-12"><NowShowing /></FxTile>
            <div className="grid content-start gap-6 md:col-span-2 md:grid-cols-2 xl:col-span-8">
              <FxTile n={2} name="Top 3 shelf · 2:3 posters" motion="Staging" className="md:col-span-2"><TopShelf /></FxTile>
              <FxTile n={5} name="Up next · autoplay" motion="Timing"><UpNext /></FxTile>
              <FxTile n={9} name="Popcorn combo · add" motion="Arcs"><PopcornCombo /></FxTile>
            </div>
            <div className="grid content-start gap-6 md:col-span-2 md:grid-cols-2 xl:col-span-4 xl:grid-cols-1">
              <FxTile n={3} name="Poster → ticket · 2:3 · flip" motion="Anticipation"><TicketFlip /></FxTile>
              <FxTile n={7} name="Seat map · pick seats" motion="Squash & stretch"><SeatPicker /></FxTile>
            </div>
            <FxTile n={4} name="Trailer · 16:9 · play" motion="Staging" className="md:col-span-2 xl:col-span-6"><TrailerPlayer /></FxTile>
            <FxTile n={6} name="Rate it" motion="Squash & stretch" className="xl:col-span-3"><RateIt /></FxTile>
            <FxTile n={8} name="Docuseries · 4:5" motion="Slow in / out" className="xl:col-span-3"><Documentary /></FxTile>
          </div>
        </FxSection>

        <FxSection id="ent-sound" range="10–18" title="Music and audio" note="Sound has a tempo, so these cards move in time. A needle drops before the record turns. Tape reels run at two speeds. A waveform speeds up at 2×. A DJ set pulses to its own tempo. Lyrics light up word by word.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={10} name="Turntable · 1:1" motion="Anticipation" className="xl:col-span-4"><Turntable /></FxTile>
            <FxTile n={12} name="Now playing · skip" motion="Follow-through" className="md:col-span-2 xl:col-span-5"><NowPlaying /></FxTile>
            <FxTile n={11} name="Artist story · 9:16" motion="Secondary action" className="xl:col-span-3 xl:row-span-2"><ArtistSpotlight /></FxTile>
            <FxTile n={13} name="Podcast · change speed" motion="Timing" className="md:col-span-2 xl:col-span-9"><PodcastEpisode /></FxTile>
            <FxTile n={14} name="Mixtape · play" motion="Follow-through" className="xl:col-span-4"><Mixtape /></FxTile>
            <FxTile n={15} name="Wrapped · 9:16" motion="Exaggeration" className="xl:col-span-3"><YearInSound /></FxTile>
            <FxTile n={16} name="Live DJ set · 4:5 · tempo" motion="Timing" className="xl:col-span-5"><DjSet /></FxTile>
            <FxTile n={17} name="Playlist · hover the covers" motion="Arcs" className="xl:col-span-5"><PlaylistStack /></FxTile>
            <FxTile n={18} name="Sing-along" motion="Timing · overlapping action" className="xl:col-span-7"><KaraokeLyrics /></FxTile>
          </div>
        </FxSection>

        <FxSection id="ent-play" range="19–26" title="Games and streams" note="Games can exaggerate. Key art with depth. An achievement that overshoots. A loot chest that shakes before it opens. A leaderboard that reorders itself. A live stream, a 1985 arcade screen, a character sheet and a squad lobby.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={19} name="Key art · 3:4 · move the cursor" motion="Solid drawing" className="xl:col-span-4"><GameKeyArt /></FxTile>
            <div className="grid content-start gap-6 xl:col-span-4">
              <FxTile n={20} name="Achievement toast" motion="Exaggeration"><AchievementToast /></FxTile>
              <FxTile n={21} name="Mystery drop · 1:1 · open" motion="Anticipation"><MysteryDrop /></FxTile>
            </div>
            <FxTile n={23} name="Live stream · 9:16" motion="Secondary action" className="md:col-span-2 xl:col-span-4"><LiveStream /></FxTile>
            <FxTile n={22} name="Leaderboard · play a round" motion="Follow-through" className="xl:col-span-4"><Leaderboard /></FxTile>
            <FxTile n={24} name="Arcade cabinet · 4:5" motion="Timing (steps)" className="xl:col-span-4"><ArcadeCabinet /></FxTile>
            <FxTile n={25} name="Character · switch class" motion="Follow-through" className="md:col-span-2 xl:col-span-4"><CharacterCard /></FxTile>
            <FxTile n={26} name="Squad invite · wide" motion="Overlapping action" className="md:col-span-2 xl:col-span-12"><SquadInvite /></FxTile>
          </div>
        </FxSection>

        <FxSection id="ent-live" range="27–35" title="Live and events" note="The night out, before and during. A lineup that lands by tier. A foil pass that catches the light. A laugh meter. A curtain you raise yourself. A split-flap countdown. A synced watch party, an encore vote and a weekend plan.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={27} name="Festival lineup · 3:4" motion="Overlapping action" className="xl:col-span-4"><FestivalLineup /></FxTile>
            <FxTile n={28} name="Foil pass · CR80 · move the cursor" motion="Solid drawing" className="xl:col-span-4"><HoloPass /></FxTile>
            <FxTile n={29} name="Comedy night · 4:5 · laugh" motion="Squash & stretch" className="md:col-span-2 xl:col-span-4"><LaughMeter /></FxTile>
            <FxTile n={30} name="Opening night · 3:2 · curtain" motion="Follow-through" className="md:col-span-2 xl:col-span-7"><CurtainCall /></FxTile>
            <div className="grid content-start gap-6 md:col-span-2 md:grid-cols-2 xl:col-span-5 xl:grid-cols-1">
              <FxTile n={31} name="Split-flap countdown · live" motion="Anticipation · timing"><FlapCountdown /></FxTile>
              <FxTile n={33} name="Encore vote" motion="Follow-through"><EncoreVote /></FxTile>
            </div>
            <FxTile n={32} name="Watch party · 3:2 · react" motion="Secondary action" className="md:col-span-2 xl:col-span-7"><WatchParty /></FxTile>
            <FxTile n={34} name="Weekend plan · tabs" motion="Pose to pose" className="md:col-span-2 xl:col-span-5"><WeekendAgenda /></FxTile>
            <FxTile n={35} name="Season pass · 21:9" motion="Secondary action · timing" className="md:col-span-2 xl:col-span-12"><SeasonPass /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
