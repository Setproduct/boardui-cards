"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { UTILITIES_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  AppUpdates,
  BatteryHealth,
  ChargeSpeed,
  CleanupHero,
  DuplicatePhotos,
  FindKeys,
  Flashlight,
  StorageBreakdown,
} from "@/components/application/utilities/ut-device";
import {
  Authenticator,
  DataUsage,
  PasswordGenerator,
  QrScanner,
  SpeedTest,
  TrackersBlocked,
  VpnConnect,
  WifiSignal,
} from "@/components/application/utilities/ut-network";
import {
  CloudBackup,
  CompassStrip,
  EnergyFlow,
  HomeScenes,
  SpiritLevel,
  UnitConverter,
  WaterMonitor,
  WorldClock,
} from "@/components/application/utilities/ut-home";

const SECTION_IDS = UTILITIES_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";

export default function UtilitiesPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Utilities" title="24 cards that each do one job well">
          Cleaners, finders, meters, scanners, converters and the house itself. Each photo shows one object with plenty of empty space, and the screens stay blank so the card draws the interface. Motion shows the job in progress: a beam sweeps, a needle winds back before it moves, a bubble settles level. Every caption names its Disney principle.
        </FxHeader>

        <FxSection id="ut-device" range="01–08" title="Device care" note="The phone looks after itself. A scan that crosses the photo once. A battery that settles after a shake. A torch that flickers on like a real LED. Key-finder tags that ring louder than real ones.">
          <div className={GRID}>
            <FxTile n={1} name="Cleanup hero · 21:9" motion="Staging" className="md:col-span-2 xl:col-span-12"><CleanupHero /></FxTile>
            <FxTile n={2} name="Storage breakdown" motion="Overlapping action" className="xl:col-span-4"><StorageBreakdown /></FxTile>
            <FxTile n={3} name="Battery · 4:5" motion="Follow-through" className="xl:col-span-4"><BatteryHealth /></FxTile>
            <FxTile n={4} name="Find my keys · 9:16" motion="Timing" className="xl:col-span-4 xl:row-span-2"><FindKeys /></FxTile>
            <FxTile n={5} name="Fast charge · 3:2" motion="Anticipation" className="xl:col-span-8"><ChargeSpeed /></FxTile>
            <FxTile n={6} name="Flashlight · 3:4" motion="Squash & stretch" className="xl:col-span-4"><Flashlight /></FxTile>
            <FxTile n={7} name="Duplicates · 1:1 fan" motion="Arcs" className="xl:col-span-4"><DuplicatePhotos /></FxTile>
            <FxTile n={8} name="App updates · list" motion="Overlapping action" className="xl:col-span-4"><AppUpdates /></FxTile>
          </div>
        </FxSection>

        <FxSection id="ut-network" range="09–16" title="Network and security" note="Network and security, made visible. A speed needle that pulls back before it reads. Arcs that pulse behind the number. A one-time code that rolls over every 30 seconds. A stamp that lands slightly off-centre.">
          <div className={GRID}>
            <FxTile n={9} name="Speed test · 16:9" motion="Anticipation" className="md:col-span-2 xl:col-span-8"><SpeedTest /></FxTile>
            <FxTile n={10} name="QR scanner · 9:16" motion="Slow in / out" className="xl:col-span-4 xl:row-span-2"><QrScanner /></FxTile>
            <FxTile n={11} name="VPN · 1:1 hold" motion="Anticipation" className="xl:col-span-4"><VpnConnect /></FxTile>
            <FxTile n={12} name="Wi-Fi · 4:3 rooms" motion="Secondary action" className="xl:col-span-4"><WifiSignal /></FxTile>
            <FxTile n={13} name="Password generator" motion="Squash & stretch" className="xl:col-span-4"><PasswordGenerator /></FxTile>
            <FxTile n={14} name="Authenticator · TOTP" motion="Timing" className="xl:col-span-4"><Authenticator /></FxTile>
            <FxTile n={15} name="Data usage · 3:4" motion="Follow-through" className="xl:col-span-4 xl:row-span-2"><DataUsage /></FxTile>
            <FxTile n={16} name="Trackers blocked" motion="Exaggeration" className="xl:col-span-8"><TrackersBlocked /></FxTile>
          </div>
        </FxSection>

        <FxSection id="ut-home" range="17–24" title="Tools and the home" note="Tools and the house. A power meter that runs at its own speed. A level and a compass that swing past and settle. A water drop that squashes into a leak alert. Smart lights that fade, never snap.">
          <div className={GRID}>
            <FxTile n={17} name="Home energy · 21:9" motion="Timing" className="md:col-span-2 xl:col-span-12"><EnergyFlow /></FxTile>
            <FxTile n={18} name="Spirit level · 1:1" motion="Follow-through" className="xl:col-span-4"><SpiritLevel /></FxTile>
            <FxTile n={19} name="Water · 4:5 leak" motion="Squash & stretch" className="xl:col-span-4"><WaterMonitor /></FxTile>
            <FxTile n={20} name="Unit converter" motion="Follow-through" className="xl:col-span-4"><UnitConverter /></FxTile>
            <FxTile n={21} name="Compass · 21:9 tape" motion="Follow-through" className="md:col-span-2 xl:col-span-8"><CompassStrip /></FxTile>
            <FxTile n={22} name="World clock" motion="Follow-through" className="xl:col-span-4"><WorldClock /></FxTile>
            <FxTile n={23} name="Cloud backup · 16:9" motion="Arcs" className="xl:col-span-5"><CloudBackup /></FxTile>
            <FxTile n={24} name="Scenes · 4:3" motion="Slow in / out" className="md:col-span-2 xl:col-span-7"><HomeScenes /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
