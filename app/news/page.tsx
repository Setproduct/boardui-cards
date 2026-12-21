"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { NEWS_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  BehindTheStory,
  BreakingTicker,
  Broadsheet,
  Columnist,
  FollowTopics,
  LeadStory,
  MorningBriefing,
  MostRead,
  PodiumQuote,
  SplitStory,
} from "@/components/application/news/nw-front";
import {
  AuroraAlert,
  ElectionSeats,
  FieldDispatch,
  LiveBlog,
  MarketsStrip,
  MatchCentre,
  RocketLaunch,
  StormWarning,
  TransitRain,
  WildfireTracker,
} from "@/components/application/news/nw-live";
import {
  ClimateNumber,
  EnergyMix,
  Explainer,
  FactCheck,
  KeyQuestions,
  MarketClose,
  OutputGauge,
  PollTracker,
  ScienceRow,
  TradeRoutes,
} from "@/components/application/news/nw-context";
import {
  CatchUpDeck,
  CaughtUp,
  ExhibitionReview,
  NewsletterSignup,
  OfflineSaved,
  OnThisDay,
  PhotoOfTheDay,
  PodcastEpisode,
  RedCarpetGallery,
  WebStory,
} from "@/components/application/news/nw-culture";

const SECTION_IDS = NEWS_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function NewsPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="News" title="40 news cards that show what changed">
          Front pages, live coverage, data, explainers, culture and the edge states. Photos are dramatic on purpose, with white type over a dark overlay. Motion has one job: point at what changed. A headline sets word by word, a live entry lands, a verdict stamps down. Every caption names its Disney principle.
        </FxHeader>

        <FxSection id="nw-front" range="01–10" title="Front page" note="The stories readers see first. A lead story settles in. A ticker flashes before it scrolls. A miniature broadsheet. An opinion, clearly marked as opinion. A briefing you can finish.">
          <div className={GRID}>
            <FxTile n={1} name="Lead story · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><LeadStory /></FxTile>
            <FxTile n={2} name="Breaking ticker" motion="Anticipation" className="md:col-span-2 xl:col-span-12"><BreakingTicker /></FxTile>
            <FxTile n={3} name="Most read · ranked" motion="Overlapping action" className="xl:col-span-4"><MostRead /></FxTile>
            <FxTile n={4} name="Broadsheet front" motion="Slow in / out" className="xl:col-span-4"><Broadsheet /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={5} name="Podium quote · 3:2" motion="Appeal"><PodiumQuote /></FxTile>
              <FxTile n={10} name="Follow topics · tap" motion="Squash & stretch"><FollowTopics /></FxTile>
            </div>
            <FxTile n={6} name="Split story · 16:9" motion="Overlapping action" className="md:col-span-2 xl:col-span-8"><SplitStory /></FxTile>
            <FxTile n={7} name="Columnist · 1:1" motion="Appeal" className="xl:col-span-4"><Columnist /></FxTile>
            <FxTile n={8} name="Morning briefing · 4:5" motion="Squash & stretch" className="xl:col-span-4"><MorningBriefing /></FxTile>
            <FxTile n={9} name="Behind the story · 16:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><BehindTheStory /></FxTile>
          </div>
        </FxSection>

        <FxSection id="nw-live" range="11–20" title="Live and breaking" note="News still happening. Entries drop in without moving your place. A launch tenses before it lifts. Seats fill along an arc. A goal lands with a slam. Lightning waits. Rain falls behind a list that stays still.">
          <div className={GRID}>
            <FxTile n={11} name="Live blog · auto" motion="Squash & stretch" className="xl:col-span-4"><LiveBlog /></FxTile>
            <FxTile n={12} name="Launch · 9:16 · tap" motion="Anticipation" className="xl:col-span-4"><RocketLaunch /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={13} name="Election seats" motion="Arcs"><ElectionSeats /></FxTile>
              <FxTile n={20} name="Field dispatch · 1:1" motion="Secondary action"><FieldDispatch /></FxTile>
            </div>
            <FxTile n={14} name="Match centre · 16:9" motion="Exaggeration" className="md:col-span-2 xl:col-span-8"><MatchCentre /></FxTile>
            <FxTile n={15} name="Storm warning · 3:2" motion="Timing" className="xl:col-span-4"><StormWarning /></FxTile>
            <FxTile n={16} name="Wildfire tracker · split" motion="Follow-through" className="md:col-span-2 xl:col-span-8"><WildfireTracker /></FxTile>
            <FxTile n={17} name="Aurora alert · 9:16" motion="Follow-through" className="xl:col-span-4 xl:row-span-2"><AuroraAlert /></FxTile>
            <FxTile n={18} name="Commute in the rain" motion="Secondary action" className="xl:col-span-4"><TransitRain /></FxTile>
            <FxTile n={19} name="Markets strip · live" motion="Timing" className="xl:col-span-4"><MarketsStrip /></FxTile>
          </div>
        </FxSection>

        <FxSection id="nw-context" range="21–30" title="Data and context" note="What the numbers mean. A verdict stamps after the claim. A figure counts up before its trend. An explainer plays out in key poses. Ships keep freight time. A needle overshoots the reading.">
          <div className={GRID}>
            <FxTile n={21} name="Fact-check · flip" motion="Exaggeration" className="xl:col-span-4"><FactCheck /></FxTile>
            <FxTile n={24} name="Climate number · 4:5" motion="Follow-through" className="xl:col-span-4"><ClimateNumber /></FxTile>
            <FxTile n={27} name="Poll tracker · 4:5" motion="Staging" className="xl:col-span-4"><PollTracker /></FxTile>
            <FxTile n={25} name="Energy mix · 21:9" motion="Follow-through" className="md:col-span-2 xl:col-span-12"><EnergyMix /></FxTile>
            <FxTile n={22} name="Market close · 3:2" motion="Slow in / out" className="xl:col-span-5"><MarketClose /></FxTile>
            <FxTile n={23} name="Explainer · steps" motion="Pose to pose" className="md:col-span-2 xl:col-span-7"><Explainer /></FxTile>
            <FxTile n={28} name="Key questions · 4:5" motion="Slow in / out" className="xl:col-span-4"><KeyQuestions /></FxTile>
            <FxTile n={29} name="Output gauge · 4:3" motion="Follow-through" className="md:col-span-2 xl:col-span-8"><OutputGauge /></FxTile>
            <FxTile n={26} name="Trade routes · 21:9" motion="Timing" className="md:col-span-2 xl:col-span-8"><TradeRoutes /></FxTile>
            <FxTile n={30} name="Science rail · row" motion="Anticipation" className="xl:col-span-4"><ScienceRow /></FxTile>
          </div>
        </FxSection>

        <FxSection id="nw-culture" range="31–40" title="Culture, formats and edges" note="The softer side of the paper and its formats: gallery, story, review and audio. Then the edge states people skip: subscribed, caught up, offline and loading.">
          <div className={GRID}>
            <FxTile n={31} name="Gallery · 3:2" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><RedCarpetGallery /></FxTile>
            <FxTile n={32} name="Web story · 9:16" motion="Timing" className="xl:col-span-4 xl:row-span-2"><WebStory /></FxTile>
            <FxTile n={33} name="Review · 4:3" motion="Staging" className="xl:col-span-4"><ExhibitionReview /></FxTile>
            <FxTile n={34} name="Podcast · 1:1" motion="Secondary action" className="xl:col-span-4"><PodcastEpisode /></FxTile>
            <FxTile n={35} name="Photo of the day · 16:9" motion="Staging" className="md:col-span-2 xl:col-span-8"><PhotoOfTheDay /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={36} name="Newsletter · send" motion="Anticipation"><NewsletterSignup /></FxTile>
            </div>
            <FxTile n={37} name="Catch-up deck" motion="Arcs" className="xl:col-span-4"><CatchUpDeck /></FxTile>
            <FxTile n={38} name="On this day" motion="Squash & stretch" className="xl:col-span-4"><OnThisDay /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={39} name="Empty · caught up" motion="Squash & stretch"><CaughtUp /></FxTile>
              <FxTile n={40} name="Offline · skeleton" motion="Static"><OfflineSaved /></FxTile>
            </div>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
