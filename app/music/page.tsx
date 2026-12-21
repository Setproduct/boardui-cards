"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { MUSIC_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  AlbumDrop,
  ArtistProfile,
  BuskerTip,
  ChordLesson,
  ConcertTicket,
  DjLive,
  DrumPads,
  FestivalLineup,
  JazzNight,
  Setlist,
  TourDates,
  TourHero,
} from "@/components/application/music/mu-stage";
import {
  BeatMaker,
  GuitarTuner,
  LoopPack,
  Metronome,
  MixerChannels,
  PianoPractice,
  PodcastEpisode,
  RhymeFinder,
  SynthPatch,
  UkuleleCourse,
  VocalBooth,
  VoiceMemo,
} from "@/components/application/music/mu-studio";
import {
  AlbumFlip,
  CarRadio,
  CrateDigging,
  EarbudsBattery,
  EmptyLibrary,
  HeadphonesAnc,
  ListeningWeek,
  MiniQueue,
  Mixtape,
  OfflineDownloads,
  PoolSpeaker,
  RunMix,
  SpatialAudio,
} from "@/components/application/music/mu-listen";

const SECTION_IDS = MUSIC_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function MusicPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Music & Audio" title="37 music and audio cards that keep time">
          Stage, studio and everyday listening. Cards also come in split and ticket layouts. Stage photos use loud light, and product shots stay quiet and pastel. Most motion follows a real tempo: the DJ card pulses at the BPM you tap, a metronome eases at the ends of its swing, a guitar string keeps ringing after you strum. Each caption names its Disney principle.
        </FxHeader>

        <FxSection id="mu-stage" range="01–12" title="Stage and artists" note="Concerts, tours and the people on stage. Stage beams sweep at different speeds. A ticket stub tears off. You tap your own tempo. Coins arc into a guitar case. The setlist moves with the band.">
          <div className={GRID}>
            <FxTile n={1} name="Tour hero · 21:9" motion="Staging" className="md:col-span-2 xl:col-span-12"><TourHero /></FxTile>
            <FxTile n={2} name="Artist profile · 4:5" motion="Exaggeration" className="xl:col-span-4"><ArtistProfile /></FxTile>
            <FxTile n={3} name="Chord lesson · 3:4" motion="Follow-through" className="xl:col-span-4"><ChordLesson /></FxTile>
            <FxTile n={4} name="DJ live · 9:16 tap tempo" motion="Timing" className="xl:col-span-4 xl:row-span-2"><DjLive /></FxTile>
            <div className={`${COL} md:col-span-2 xl:col-span-8`}>
              <FxTile n={5} name="Ticket · hold to check in" motion="Anticipation"><ConcertTicket /></FxTile>
              <FxTile n={6} name="Drum pads · split" motion="Squash & stretch"><DrumPads /></FxTile>
            </div>
            <FxTile n={7} name="Jazz night · 21:9 table map" motion="Secondary action" className="md:col-span-2 xl:col-span-12"><JazzNight /></FxTile>
            <FxTile n={8} name="Festival lineup · 16:9" motion="Overlapping action" className="md:col-span-2 xl:col-span-7"><FestivalLineup /></FxTile>
            <FxTile n={9} name="Tip the busker · 4:3" motion="Arcs" className="xl:col-span-5"><BuskerTip /></FxTile>
            <FxTile n={10} name="Album drop · 1:1" motion="Timing" className="xl:col-span-4"><AlbumDrop /></FxTile>
            <FxTile n={11} name="Setlist · follow live" motion="Timing" className="xl:col-span-4"><Setlist /></FxTile>
            <FxTile n={12} name="Tour dates · list" motion="Exaggeration" className="md:col-span-2 xl:col-span-4"><TourDates /></FxTile>
          </div>
        </FxSection>

        <FxSection id="mu-studio" range="13–24" title="Studio, practice and podcasts" note="Making the music. A count-in plays before the red light. A filter eases into shape. Keys squash under the finger. A pendulum slows at each end of its swing. A tuner needle overshoots. A voice memo draws bar by bar.">
          <div className={GRID}>
            <FxTile n={13} name="Vocal booth · 4:5" motion="Anticipation" className="xl:col-span-4"><VocalBooth /></FxTile>
            <FxTile n={14} name="Synth patch · split" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><SynthPatch /></FxTile>
            <FxTile n={15} name="Beat maker · split" motion="Timing" className="md:col-span-2 xl:col-span-8"><BeatMaker /></FxTile>
            <FxTile n={16} name="Metronome · 1:1" motion="Arcs" className="xl:col-span-4"><Metronome /></FxTile>
            <FxTile n={17} name="Piano practice · 3:2" motion="Squash & stretch" className="xl:col-span-4"><PianoPractice /></FxTile>
            <FxTile n={18} name="Podcast · chapters" motion="Timing" className="xl:col-span-4"><PodcastEpisode /></FxTile>
            <FxTile n={19} name="Ukulele course · 4:5" motion="Appeal" className="xl:col-span-4"><UkuleleCourse /></FxTile>
            <FxTile n={20} name="Guitar tuner" motion="Follow-through" className="xl:col-span-4"><GuitarTuner /></FxTile>
            <FxTile n={21} name="Mixer · M / S" motion="Overlapping action" className="xl:col-span-4"><MixerChannels /></FxTile>
            <FxTile n={22} name="Loop pack · preview" motion="Follow-through" className="xl:col-span-4"><LoopPack /></FxTile>
            <FxTile n={23} name="Voice memo · hold" motion="Straight ahead" className="xl:col-span-6"><VoiceMemo /></FxTile>
            <FxTile n={24} name="Rhyme finder · tap" motion="Overlapping action" className="xl:col-span-6"><RhymeFinder /></FxTile>
          </div>
        </FxSection>

        <FxSection id="mu-listen" range="25–37" title="Listening, gear and edges" note="Headphones, speakers, tapes and everyday players. Noise stops at the ear cup. A speaker cone moves harder as you turn it up. A sound circles your head. A radio dial turns like a real one. Empty and offline states stay still on purpose.">
          <div className={GRID}>
            <FxTile n={25} name="Headphones · 1:1 ANC" motion="Staging" className="xl:col-span-4"><HeadphonesAnc /></FxTile>
            <FxTile n={26} name="Earbuds battery · 1:1" motion="Follow-through" className="xl:col-span-4"><EarbudsBattery /></FxTile>
            <FxTile n={27} name="Pool speaker · 4:5" motion="Squash & stretch" className="xl:col-span-4"><PoolSpeaker /></FxTile>
            <div className={`${COL} md:col-span-2 xl:col-span-7`}>
              <FxTile n={28} name="Mixtape · split" motion="Secondary action"><Mixtape /></FxTile>
              <FxTile n={29} name="Spatial audio · split" motion="Arcs"><SpatialAudio /></FxTile>
            </div>
            <FxTile n={30} name="Crate digging · 4:5 hover" motion="Arcs" className="md:col-span-2 xl:col-span-5"><CrateDigging /></FxTile>
            <FxTile n={31} name="Car radio · 16:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><CarRadio /></FxTile>
            <FxTile n={32} name="Album · tap to flip" motion="Exaggeration" className="xl:col-span-4"><AlbumFlip /></FxTile>
            <FxTile n={33} name="Run mix · 9:16" motion="Timing" className="xl:col-span-4 xl:row-span-2"><RunMix /></FxTile>
            <FxTile n={34} name="Mini player + queue" motion="Overlapping action" className="xl:col-span-4"><MiniQueue /></FxTile>
            <FxTile n={35} name="Listening week · stats" motion="Follow-through" className="xl:col-span-4"><ListeningWeek /></FxTile>
            <FxTile n={36} name="Empty · library" motion="Squash & stretch" className="xl:col-span-4"><EmptyLibrary /></FxTile>
            <FxTile n={37} name="Offline · downloads" motion="Static" className="xl:col-span-4"><OfflineDownloads /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
