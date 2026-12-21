"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { TRAVEL_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  BaggageTracker,
  BoardingPass,
  CheckInCountdown,
  DeparturesBoard,
  FareCalendar,
  GateChange,
  JetHero,
  LiveFlight,
  LoungeAccess,
  SeatPicker,
  UpgradeBid,
  WindowSeat,
} from "@/components/application/travel/tr-flights";
import {
  AuroraForecast,
  BalloonRide,
  DesertCamp,
  GuestReviews,
  KyotoAutumn,
  MaldivesHero,
  MountainHut,
  PoolPass,
  SafariLog,
  SantoriniCover,
  StaySwitcher,
  SurpriseMe,
} from "@/components/application/travel/tr-stays";
import {
  BikeShare,
  BulletTrain,
  CoastRental,
  CruiseBoarding,
  EvCharging,
  FerryCrossing,
  GlacierExpress,
  MetroLine,
  ModeCompare,
  ScooterRent,
  SleeperBerth,
  TaxiArriving,
} from "@/components/application/travel/tr-ground";
import {
  CableCarWind,
  CarryOnCheck,
  CurrencyConverter,
  EmptyTrips,
  EntryChecklist,
  GroupBudget,
  NightMarket,
  OfflineTicket,
  PassportStamps,
  PriceAlert,
  RingRoadPlan,
  TrekProfile,
} from "@/components/application/travel/tr-tools";

const SECTION_IDS = TRAVEL_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function TravelPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Travel & Transportation" title="48 cards for getting somewhere">
          Flights, stays, trains, boats, cars and the tools in between. Photos are saturated, with turquoise, golden hour and signal red. Motion follows things that move: a split-flap board flips tile by tile, a gondola swings harder in wind, a ferry bobs a beat behind its wave. Every caption names its Disney principle.
        </FxHeader>

        <FxSection id="tr-flights" range="01–12" title="Flights and airports" note="From search to the gate. A departure board flips like the real thing. A boarding stub tears off. A flight path follows a great circle and stops at the plane's real position. A gate change shakes once.">
          <div className={GRID}>
            <FxTile n={1} name="Flight search hero · 21:9" motion="Overlapping action" className="md:col-span-2 xl:col-span-12"><JetHero /></FxTile>
            <FxTile n={2} name="Departures · split-flap" motion="Timing" className="md:col-span-2 xl:col-span-7"><DeparturesBoard /></FxTile>
            <FxTile n={3} name="Boarding pass · tear stub" motion="Anticipation" className="xl:col-span-5"><BoardingPass /></FxTile>
            <FxTile n={4} name="Live flight · great circle" motion="Arcs" className="xl:col-span-6"><LiveFlight /></FxTile>
            <FxTile n={5} name="Seat map · pick" motion="Squash & stretch" className="xl:col-span-6"><SeatPicker /></FxTile>
            <FxTile n={6} name="Window seat · 4:5" motion="Timing" className="xl:col-span-4"><WindowSeat /></FxTile>
            <FxTile n={7} name="Gate change · alert" motion="Exaggeration" className="xl:col-span-4"><GateChange /></FxTile>
            <FxTile n={8} name="Upgrade bid · 3:2 slider" motion="Slow in / out" className="xl:col-span-4"><UpgradeBid /></FxTile>
            <FxTile n={9} name="Baggage · belt" motion="Secondary action" className="xl:col-span-4"><BaggageTracker /></FxTile>
            <FxTile n={10} name="Fare calendar · bars" motion="Follow-through" className="xl:col-span-4"><FareCalendar /></FxTile>
            <FxTile n={11} name="Check-in · 3:4 odometer" motion="Timing" className="xl:col-span-4 xl:row-span-2"><CheckInCountdown /></FxTile>
            <FxTile n={12} name="Lounge · 16:9 hold to enter" motion="Anticipation" className="md:col-span-2 xl:col-span-8"><LoungeAccess /></FxTile>
          </div>
        </FxSection>

        <FxSection id="tr-stays" range="13–24" title="Stays and destinations" note="Where you wake up. A price tag drops on a string. Balloons drift out of step. Maple leaves fall in arcs. An aurora sways. A magazine cover stays almost still.">
          <div className={GRID}>
            <FxTile n={13} name="Overwater villa · 21:9" motion="Squash & stretch" className="md:col-span-2 xl:col-span-12"><MaldivesHero /></FxTile>
            <FxTile n={14} name="Balloon ride · 9:16" motion="Slow in / out" className="xl:col-span-3"><BalloonRide /></FxTile>
            <FxTile n={15} name="Guide cover · 4:5" motion="Staging" className="xl:col-span-4"><SantoriniCover /></FxTile>
            <FxTile n={16} name="Autumn forecast · 3:4" motion="Arcs" className="xl:col-span-5"><KyotoAutumn /></FxTile>
            <FxTile n={17} name="Pool pass · 1:1 hover" motion="Follow-through" className="xl:col-span-4"><PoolPass /></FxTile>
            <FxTile n={18} name="Aurora forecast · split" motion="Secondary action" className="md:col-span-2 xl:col-span-8"><AuroraForecast /></FxTile>
            <FxTile n={19} name="Desert · 9:16" motion="Secondary action" className="xl:col-span-3 xl:row-span-2"><DesertCamp /></FxTile>
            <FxTile n={20} name="Mountain hut · split" motion="Overlapping action" className="md:col-span-2 xl:col-span-9"><MountainHut /></FxTile>
            <FxTile n={21} name="Safari log · stamps" motion="Exaggeration" className="xl:col-span-4"><SafariLog /></FxTile>
            <FxTile n={22} name="Surprise me · reel" motion="Slow in / out" className="xl:col-span-5"><SurpriseMe /></FxTile>
            <FxTile n={23} name="Stay switcher · 4:3 tabs" motion="Staging" className="xl:col-span-7"><StaySwitcher /></FxTile>
            <FxTile n={24} name="Reviews · score" motion="Follow-through" className="xl:col-span-5"><GuestReviews /></FxTile>
          </div>
        </FxSection>

        <FxSection id="tr-ground" range="25–36" title="Rail, road and sea" note="Everything with wheels or a hull. A train follows its route over the Alps. Speed lines exaggerate motion. A ferry lags behind its wave. A battery fills at real pace. A metro waits at every station.">
          <div className={GRID}>
            <FxTile n={25} name="Glacier Express · 21:9" motion="Arcs" className="md:col-span-2 xl:col-span-12"><GlacierExpress /></FxTile>
            <FxTile n={26} name="Bullet train · 16:9" motion="Exaggeration" className="md:col-span-2 xl:col-span-8"><BulletTrain /></FxTile>
            <FxTile n={27} name="Sleeper · 4:5 dimmer" motion="Slow in / out" className="xl:col-span-4 xl:row-span-2"><SleeperBerth /></FxTile>
            <FxTile n={28} name="Ferry · waves" motion="Follow-through" className="xl:col-span-4"><FerryCrossing /></FxTile>
            <FxTile n={29} name="Coast rental · 4:3" motion="Anticipation" className="xl:col-span-4"><CoastRental /></FxTile>
            <FxTile n={30} name="EV charging · split" motion="Timing" className="md:col-span-2 xl:col-span-8"><EvCharging /></FxTile>
            <FxTile n={31} name="Bike share · 4:5" motion="Secondary action" className="xl:col-span-4"><BikeShare /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={32} name="Scooter · 1:1 hover" motion="Squash & stretch"><ScooterRent /></FxTile>
            </div>
            <FxTile n={33} name="Taxi · 9:16" motion="Slow in / out" className="xl:col-span-4 xl:row-span-2"><TaxiArriving /></FxTile>
            <FxTile n={34} name="Metro line · dwell" motion="Slow in / out" className="xl:col-span-4"><MetroLine /></FxTile>
            <FxTile n={35} name="Mode compare · CO₂" motion="Overlapping action" className="xl:col-span-4"><ModeCompare /></FxTile>
            <FxTile n={36} name="Cruise · hold to board" motion="Anticipation" className="md:col-span-2 xl:col-span-8"><CruiseBoarding /></FxTile>
          </div>
        </FxSection>

        <FxSection id="tr-tools" range="37–48" title="Trip tools and edges" note="The utility cards: documents, money, luggage weight, wind, plans and alerts. It ends on the edge states people skip: empty, loading and offline. A phone with no signal at the gate is when this matters most.">
          <div className={GRID}>
            <FxTile n={37} name="Passport · 1:1 stamps" motion="Exaggeration" className="xl:col-span-4"><PassportStamps /></FxTile>
            <FxTile n={38} name="Carry-on · scale" motion="Follow-through" className="xl:col-span-4"><CarryOnCheck /></FxTile>
            <FxTile n={39} name="Entry checklist" motion="Squash & stretch" className="xl:col-span-4"><EntryChecklist /></FxTile>
            <FxTile n={40} name="Currency · odometer" motion="Follow-through" className="xl:col-span-4"><CurrencyConverter /></FxTile>
            <FxTile n={41} name="Cable car · 3:4 wind" motion="Follow-through" className="xl:col-span-4"><CableCarWind /></FxTile>
            <FxTile n={42} name="Group budget · split" motion="Arcs" className="xl:col-span-4"><GroupBudget /></FxTile>
            <FxTile n={43} name="Ring Road · itinerary" motion="Overlapping action" className="md:col-span-2 xl:col-span-8"><RingRoadPlan /></FxTile>
            <FxTile n={44} name="Price alert · bell" motion="Anticipation" className="xl:col-span-4"><PriceAlert /></FxTile>
            <FxTile n={45} name="Night market · 4:3" motion="Secondary action" className="xl:col-span-5"><NightMarket /></FxTile>
            <FxTile n={46} name="Trek profile · 4:5" motion="Slow in / out" className="xl:col-span-4"><TrekProfile /></FxTile>
            <div className={`${COL} xl:col-span-3`}>
              <FxTile n={47} name="Empty · no trips" motion="Arcs"><EmptyTrips /></FxTile>
              <FxTile n={48} name="Loading → offline" motion="Staging"><OfflineTicket /></FxTile>
            </div>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
