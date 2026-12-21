"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { MAPS_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import { CityHero, CoastalDrive, HikeSummary, LiveEta, RouteCompare, TransitLegs, TurnByTurn } from "@/components/application/maps/mp-route";
import { CheckIns, CityGuide, MapList, PlaceDetail, SavedLists, SearchRadius, StreetView } from "@/components/application/maps/mp-places";
import { BikeShare, Departures, EvCharging, FriendsLive, NoSignal, OfflineMaps, ParkingMeter } from "@/components/application/maps/mp-mobility";

const SECTION_IDS = MAPS_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function MapsPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Maps & Navigation" title="21 maps and navigation cards">
          Routes, places, transit, parking, charging and the moment GPS drops. Maps are vector and drawn with theme tokens, so they switch with the theme. Photos are high-key. Motion serves a purpose: a route draws before the pin drops, an arrow leans into the turn, a car eases off the kerb. Every caption names its Disney principle.
        </FxHeader>

        <FxSection id="mp-route" range="01–07" title="Routes and guidance" note="Getting from here to there. A map that scales with the route. An arrow that signals the turn before it comes. Three routes with one answer. A car that eases in like a car. One number that counts down.">
          <div className={GRID}>
            <FxTile n={1} name="City explore · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><CityHero /></FxTile>
            <FxTile n={2} name="Turn-by-turn · live" motion="Anticipation" className="xl:col-span-4"><TurnByTurn /></FxTile>
            <FxTile n={3} name="Route compare · tabs" motion="Staging" className="xl:col-span-4"><RouteCompare /></FxTile>
            <FxTile n={4} name="Driver ETA · 4:5" motion="Slow in / out" className="xl:col-span-4"><LiveEta /></FxTile>
            <FxTile n={5} name="Transit legs" motion="Timing" className="xl:col-span-4"><TransitLegs /></FxTile>
            <FxTile n={6} name="Scenic drive · 9:16" motion="Secondary action" className="xl:col-span-3"><CoastalDrive /></FxTile>
            <FxTile n={7} name="Hike summary · split" motion="Follow-through" className="md:col-span-2 xl:col-span-5"><HikeSummary /></FxTile>
          </div>
        </FxSection>

        <FxSection id="mp-places" range="08–14" title="Places and discovery" note="What is around you. A save heart. A list that lifts its pin on the map. A search radius that stretches. Postcards that fan out. A street view you can turn. A guide that stays still.">
          <div className={GRID}>
            <FxTile n={8} name="Place detail · 3:4" motion="Squash & stretch" className="xl:col-span-4"><PlaceDetail /></FxTile>
            <FxTile n={9} name="Map + list · hover" motion="Overlapping action" className="md:col-span-2 xl:col-span-8"><MapList /></FxTile>
            <FxTile n={10} name="Search radius · 1:1" motion="Squash & stretch" className="xl:col-span-4"><SearchRadius /></FxTile>
            <FxTile n={11} name="Saved lists · hover" motion="Arcs" className="xl:col-span-4"><SavedLists /></FxTile>
            <FxTile n={12} name="Guide · 4:5 editorial" motion="Static" className="xl:col-span-4"><CityGuide /></FxTile>
            <FxTile n={13} name="Street view · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><StreetView /></FxTile>
            <FxTile n={14} name="Check-ins · stamp" motion="Exaggeration" className="xl:col-span-4"><CheckIns /></FxTile>
          </div>
        </FxSection>

        <FxSection id="mp-move" range="15–21" title="Mobility and edges" note="Everything with a battery, a dock, a meter or a timetable. A charging status. A bike you hold to unlock. A departure board that flips. The no-signal state: still searching.">
          <div className={GRID}>
            <FxTile n={15} name="EV charging · 4:3" motion="Timing" className="xl:col-span-5"><EvCharging /></FxTile>
            <FxTile n={16} name="Bike share · hold" motion="Anticipation" className="xl:col-span-3"><BikeShare /></FxTile>
            <FxTile n={17} name="Parking · 1:1 ring" motion="Slow in / out" className="xl:col-span-4"><ParkingMeter /></FxTile>
            <FxTile n={18} name="Departures · split" motion="Pose to pose" className="md:col-span-2 xl:col-span-8"><Departures /></FxTile>
            <FxTile n={19} name="Friends live" motion="Secondary action" className="xl:col-span-4"><FriendsLive /></FxTile>
            <div className={`${COL} md:col-span-2 xl:col-span-12 xl:grid-cols-2`}>
              <FxTile n={20} name="Offline maps · download" motion="Follow-through"><OfflineMaps /></FxTile>
              <FxTile n={21} name="No GPS · edge" motion="Secondary action"><NoSignal /></FxTile>
            </div>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
