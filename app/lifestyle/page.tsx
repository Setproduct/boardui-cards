"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { LIFESTYLE_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  BathRitual,
  CandleAd,
  DeclutterTracker,
  DeskFocus,
  HomeHero,
  LinenBed,
  MoodLighting,
  MorningRoutine,
  PlantCare,
  QuoteCard,
  ReadingNook,
  RoomPalette,
  ShelfHotspots,
  VaseProduct,
  WeeklyReset,
} from "@/components/application/lifestyle/lf-home";
import {
  BeachDay,
  BoardingPass,
  CabinStay,
  CityWalk,
  HotelRoom,
  Itinerary,
  NearbyCafes,
  PackingList,
  PicnicInvite,
  Postcard,
  RoadTrip,
  TimeZones,
  TripCountdown,
  VillaHero,
  WeekendWeather,
} from "@/components/application/lifestyle/lf-travel";
import {
  CapsuleWardrobe,
  ColourSeason,
  CreatorProfile,
  FragranceNotes,
  GiftBox,
  MembershipCard,
  OutfitOfTheDay,
  PortraitQuote,
  RatingSummary,
  SaleBanner,
  SalonBooking,
  SizeGuide,
  SkincareRoutine,
  SneakerDrop,
  SunglassesAd,
} from "@/components/application/lifestyle/lf-style";
import {
  BikeMarket,
  BouquetBuilder,
  DogWalk,
  EmptyPlans,
  GardenPlan,
  GratitudeJar,
  JournalPrompt,
  LoadingSkeleton,
  OfflineSaved,
  PhotoMemories,
  PotteryClass,
  PourOver,
  RecordPlayer,
  SupperClub,
} from "@/components/application/lifestyle/lf-rituals";

const SECTION_IDS = LIFESTYLE_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function LifestylePage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Lifestyle" title="59 lifestyle cards for slower, good days">
          Home, travel, style and the small rituals in between. Photos are high-key in cream, sand and pastel, so the light theme stays soft. Motion is slow where life is slow: a can tips back before it pours, leaves sway after the water lands, a record spins up. Every caption names its Disney principle.
        </FxHeader>

        <FxSection id="lf-home" range="01–15" title="Home and interiors" note="Rooms, objects and the routines that keep them calm. A hero card. A bed that changes colour. A plant you can water. A dimmer that eases like a real one.">
          <div className={GRID}>
            <FxTile n={1} name="Home hero · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><HomeHero /></FxTile>
            <FxTile n={2} name="Bedding · 4:5 swatches" motion="Squash & stretch" className="xl:col-span-4"><LinenBed /></FxTile>
            <FxTile n={3} name="Object · 1:1" motion="Appeal" className="xl:col-span-4"><VaseProduct /></FxTile>
            <FxTile n={4} name="Currently reading" motion="Follow-through" className="xl:col-span-4"><ReadingNook /></FxTile>
            <FxTile n={5} name="Morning routine · checklist" motion="Squash & stretch" className="xl:col-span-4"><MorningRoutine /></FxTile>
            <FxTile n={6} name="Plant care · tap Water" motion="Anticipation" className="xl:col-span-4"><PlantCare /></FxTile>
            <FxTile n={7} name="Shop the shelf · hotspots" motion="Staging" className="xl:col-span-4"><ShelfHotspots /></FxTile>
            <FxTile n={8} name="Candle ad · 9:16" motion="Secondary action" className="xl:col-span-3"><CandleAd /></FxTile>
            <FxTile n={9} name="Bath ritual · 3:2" motion="Secondary action" className="xl:col-span-5"><BathRitual /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={10} name="Room palette · tap" motion="Overlapping action"><RoomPalette /></FxTile>
              <FxTile n={11} name="Quote · hover" motion="Overlapping action"><QuoteCard /></FxTile>
            </div>
            <FxTile n={12} name="Mood lighting · slider" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><MoodLighting /></FxTile>
            <FxTile n={13} name="Declutter tracker" motion="Follow-through" className="xl:col-span-4"><DeclutterTracker /></FxTile>
            <FxTile n={14} name="Focus block · split" motion="Follow-through" className="md:col-span-2 xl:col-span-7"><DeskFocus /></FxTile>
            <FxTile n={15} name="Weekly reset · tabs" motion="Overlapping action" className="xl:col-span-5"><WeeklyReset /></FxTile>
          </div>
        </FxSection>

        <FxSection id="lf-travel" range="16–30" title="Travel and weekends" note="Going somewhere, or just out. A plane that follows an arc. Map pins that squash on landing. A story that keeps real time. A postcard you turn over. A countdown that rolls like a departures board.">
          <div className={GRID}>
            <FxTile n={16} name="Villa hero · 21:9" motion="Staging" className="md:col-span-2 xl:col-span-12"><VillaHero /></FxTile>
            <FxTile n={17} name="Boarding pass" motion="Arcs" className="xl:col-span-5"><BoardingPass /></FxTile>
            <FxTile n={18} name="Weekend weather" motion="Secondary action" className="xl:col-span-3"><WeekendWeather /></FxTile>
            <FxTile n={19} name="Packing list · 4:5" motion="Squash & stretch" className="xl:col-span-4"><PackingList /></FxTile>
            <FxTile n={20} name="Road trip · split" motion="Squash & stretch" className="md:col-span-2 xl:col-span-8"><RoadTrip /></FxTile>
            <FxTile n={21} name="Cabin · stories 3:4" motion="Timing" className="xl:col-span-4"><CabinStay /></FxTile>
            <FxTile n={22} name="Picnic invite · 3:2" motion="Arcs" className="xl:col-span-4"><PicnicInvite /></FxTile>
            <FxTile n={23} name="Hotel · nights stepper" motion="Follow-through" className="xl:col-span-4"><HotelRoom /></FxTile>
            <FxTile n={24} name="Beach UV · 1:1" motion="Follow-through" className="xl:col-span-4"><BeachDay /></FxTile>
            <FxTile n={25} name="City walk · 9:16" motion="Static" className="xl:col-span-3"><CityWalk /></FxTile>
            <FxTile n={26} name="Cafés nearby · 16:9" motion="Overlapping action" className="xl:col-span-4"><NearbyCafes /></FxTile>
            <div className={`${COL} xl:col-span-5`}>
              <FxTile n={27} name="Postcard · tap to flip" motion="Exaggeration"><Postcard /></FxTile>
              <FxTile n={28} name="Day plan · timeline" motion="Overlapping action"><Itinerary /></FxTile>
            </div>
            <FxTile n={29} name="Time zones" motion="Slow in / out" className="xl:col-span-6"><TimeZones /></FxTile>
            <FxTile n={30} name="Trip countdown" motion="Timing" className="xl:col-span-6"><TripCountdown /></FxTile>
          </div>
        </FxSection>

        <FxSection id="lf-style" range="31–45" title="Style and self-care" note="What you wear and how you look after yourself. A sneaker with a breathing shadow. Mist from a bottle. A gift box that dips before it opens. A follow button that pops hearts. A size guide that stays still.">
          <div className={GRID}>
            <FxTile n={31} name="Capsule wardrobe · 3:4" motion="Slow in / out" className="xl:col-span-4"><CapsuleWardrobe /></FxTile>
            <FxTile n={32} name="Sneaker drop · sizes" motion="Squash & stretch" className="xl:col-span-4"><SneakerDrop /></FxTile>
            <FxTile n={33} name="Skincare · AM / PM" motion="Overlapping action" className="xl:col-span-4"><SkincareRoutine /></FxTile>
            <FxTile n={34} name="Fragrance · 3:4" motion="Secondary action" className="xl:col-span-4"><FragranceNotes /></FxTile>
            <FxTile n={35} name="Sunglasses ad · 16:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><SunglassesAd /></FxTile>
            <FxTile n={36} name="Gift box · hover" motion="Anticipation" className="xl:col-span-4"><GiftBox /></FxTile>
            <FxTile n={37} name="Creator · 4:5 follow" motion="Exaggeration" className="xl:col-span-4"><CreatorProfile /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={38} name="Outfit of the day" motion="Timing"><OutfitOfTheDay /></FxTile>
              <FxTile n={39} name="Portrait quote · 1:1" motion="Static"><PortraitQuote /></FxTile>
            </div>
            <FxTile n={40} name="Salon booking · split" motion="Squash & stretch" className="md:col-span-2 xl:col-span-8"><SalonBooking /></FxTile>
            <FxTile n={41} name="Reviews" motion="Follow-through" className="xl:col-span-4"><RatingSummary /></FxTile>
            <FxTile n={42} name="Colour season · quiz" motion="Squash & stretch" className="xl:col-span-4"><ColourSeason /></FxTile>
            <FxTile n={43} name="Membership · hold" motion="Anticipation" className="xl:col-span-4"><MembershipCard /></FxTile>
            <FxTile n={44} name="Size guide · table" motion="Static" className="xl:col-span-4"><SizeGuide /></FxTile>
            <FxTile n={45} name="Sale banner · marquee" motion="Secondary action" className="md:col-span-2 xl:col-span-12"><SaleBanner /></FxTile>
          </div>
        </FxSection>

        <FxSection id="lf-rituals" range="46–59" title="Rituals, hobbies and edges" note="Coffee, clay, flowers, records, a dog and a long table. It ends on the states people skip: empty, loading and offline. An empty weekend should still feel inviting.">
          <div className={GRID}>
            <FxTile n={46} name="Pour-over timer · 4:5" motion="Timing" className="xl:col-span-4"><PourOver /></FxTile>
            <FxTile n={47} name="Pottery class · 4:3" motion="Secondary action" className="xl:col-span-4"><PotteryClass /></FxTile>
            <FxTile n={48} name="Bouquet builder · 3:4" motion="Squash & stretch" className="xl:col-span-4"><BouquetBuilder /></FxTile>
            <FxTile n={49} name="Record player · 1:1" motion="Slow in / out" className="xl:col-span-4"><RecordPlayer /></FxTile>
            <FxTile n={50} name="Garden plan · split" motion="Overlapping action" className="md:col-span-2 xl:col-span-8"><GardenPlan /></FxTile>
            <FxTile n={51} name="Supper club · 21:9" motion="Arcs" className="md:col-span-2 xl:col-span-12"><SupperClub /></FxTile>
            <FxTile n={52} name="Dog walk · 4:5" motion="Timing" className="xl:col-span-4 xl:row-span-2"><DogWalk /></FxTile>
            <FxTile n={53} name="Journal prompt · split" motion="Staging" className="md:col-span-2 xl:col-span-8"><JournalPrompt /></FxTile>
            <FxTile n={54} name="Gratitude jar · tap" motion="Squash & stretch" className="xl:col-span-4"><GratitudeJar /></FxTile>
            <FxTile n={55} name="Memories · hover" motion="Arcs" className="xl:col-span-4"><PhotoMemories /></FxTile>
            <FxTile n={56} name="Market by bike · 9:16" motion="Secondary action" className="xl:col-span-3"><BikeMarket /></FxTile>
            <FxTile n={57} name="Empty · no plans" motion="Squash & stretch" className="xl:col-span-3"><EmptyPlans /></FxTile>
            <FxTile n={58} name="Skeleton · loading" motion="Static" className="xl:col-span-3"><LoadingSkeleton /></FxTile>
            <FxTile n={59} name="Offline · saved" motion="Static" className="xl:col-span-3"><OfflineSaved /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
