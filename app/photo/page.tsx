"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { PHOTO_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  DroneFlight,
  FilmRoll,
  GoldenHour,
  InstantPrint,
  LensCard,
  LightingSetup,
  ShutterSpeed,
  SlateCard,
  Viewfinder,
  WorkshopHero,
} from "@/components/application/photo/pv-capture";
import {
  BeforeAfter,
  ColorGrade,
  ColorMixer,
  CropTool,
  Histogram,
  Loupe,
  PresetDeck,
  RawDevelop,
  SelectSubject,
  VideoTimeline,
} from "@/components/application/photo/pv-edit";
import {
  ClientProofing,
  ContestCard,
  FeedPost,
  NightTour,
  PhotographerProfile,
  ShareLink,
  StoryCard,
  Testimonial,
  WallPrint,
  WeddingPackage,
} from "@/components/application/photo/pv-share";
import {
  AlbumStrip,
  CameraProduct,
  CardImport,
  ContactSheet,
  EmptyLibrary,
  GallerySkeleton,
  Memories,
  StorageCard,
  UploadFailed,
} from "@/components/application/photo/pv-library";

const SECTION_IDS = PHOTO_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function PhotoPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Photo & Video" title="39 photo and video cards, shot on purpose">
          Capture, edit, share and keep. Cards also come in split, strip and compact layouts. The motion copies a camera: a focus box hunts, then locks; an iris closes on the shutter; a Polaroid develops; a slate lifts before it claps. Each caption names its Disney principle.
        </FxHeader>

        <FxSection id="pv-capture" range="01–10" title="Capture" note="The moment before and during the shot. A viewfinder you can focus and fire. A lens that shows its angle of view. A film roll you wind on. A lighting rig you switch on lamp by lamp. A sun that crosses the sky on a real arc.">
          <div className={GRID}>
            <FxTile n={1} name="Workshop hero · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><WorkshopHero /></FxTile>
            <FxTile n={2} name="Viewfinder · 3:2 tap to focus" motion="Anticipation" className="md:col-span-2 xl:col-span-8"><Viewfinder /></FxTile>
            <FxTile n={3} name="Lens · 1:1 angle of view" motion="Follow-through" className="xl:col-span-4"><LensCard /></FxTile>
            <FxTile n={4} name="Film roll · 9:16 wind on" motion="Timing" className="xl:col-span-4 xl:row-span-2"><FilmRoll /></FxTile>
            <FxTile n={5} name="Lighting setup · 4:5" motion="Secondary action" className="xl:col-span-4 xl:row-span-2"><LightingSetup /></FxTile>
            <FxTile n={6} name="Golden hour · 3:4" motion="Arcs" className="xl:col-span-4 xl:row-span-2"><GoldenHour /></FxTile>
            <FxTile n={7} name="Film slate · 16:9" motion="Anticipation" className="md:col-span-2 xl:col-span-7"><SlateCard /></FxTile>
            <FxTile n={8} name="Shutter speed · 1:1" motion="Timing" className="xl:col-span-5"><ShutterSpeed /></FxTile>
            <FxTile n={9} name="Drone flight · split" motion="Arcs" className="md:col-span-2 xl:col-span-8"><DroneFlight /></FxTile>
            <FxTile n={10} name="Instant print · 3:4 develop" motion="Slow in / out" className="xl:col-span-4"><InstantPrint /></FxTile>
          </div>
        </FxSection>

        <FxSection id="pv-edit" range="11–20" title="Edit and grade" note="Where the picture becomes yours. A before-and-after slider. Grades that crossfade. A crop that snaps into place. A histogram that matches the photo. A lasso that draws itself. A timeline with a steady playhead.">
          <div className={GRID}>
            <FxTile n={11} name="Before / after · 4:3" motion="Follow-through" className="md:col-span-2 xl:col-span-7"><BeforeAfter /></FxTile>
            <FxTile n={12} name="Crop · 1:1" motion="Squash & stretch" className="xl:col-span-5"><CropTool /></FxTile>
            <FxTile n={13} name="Colour grade · 16:9 LUTs" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><ColorGrade /></FxTile>
            <FxTile n={14} name="Preset deck · 4:5" motion="Arcs" className="xl:col-span-4"><PresetDeck /></FxTile>
            <FxTile n={15} name="Select subject · 1:1" motion="Staging" className="xl:col-span-4"><SelectSubject /></FxTile>
            <FxTile n={16} name="Colour mixer · 3:4" motion="Slow in / out" className="md:col-span-2 xl:col-span-4"><ColorMixer /></FxTile>
            <FxTile n={17} name="Exposure + histogram · split" motion="Follow-through" className="md:col-span-2 xl:col-span-12"><Histogram /></FxTile>
            <FxTile n={18} name="Video timeline · 21:9" motion="Overlapping action" className="md:col-span-2 xl:col-span-12"><VideoTimeline /></FxTile>
            <FxTile n={19} name="RAW develop · 16:9" motion="Appeal" className="xl:col-span-6"><RawDevelop /></FxTile>
            <FxTile n={20} name="Loupe · 16:9" motion="Staging" className="xl:col-span-6"><Loupe /></FxTile>
          </div>
        </FxSection>

        <FxSection id="pv-share" range="21–30" title="Share and clients" note="Where pictures meet people. A profile whose work loads in a cascade. A story that pauses between bars. A heart that lands slightly large. A print shown on a wall. Proofing checks that squash as they land.">
          <div className={GRID}>
            <div className={`${COL} md:col-span-2 xl:col-span-8`}>
              <FxTile n={21} name="Contest · 16:9 countdown" motion="Staging"><ContestCard /></FxTile>
              <FxTile n={22} name="Share link · compact" motion="Pose to pose"><ShareLink /></FxTile>
            </div>
            <FxTile n={23} name="Story · 9:16 hold to pause" motion="Timing" className="md:col-span-2 xl:col-span-4"><StoryCard /></FxTile>
            <FxTile n={24} name="Photographer profile · 3:4" motion="Overlapping action" className="xl:col-span-4"><PhotographerProfile /></FxTile>
            <FxTile n={25} name="Feed post · 4:5 double-tap" motion="Exaggeration" className="xl:col-span-4"><FeedPost /></FxTile>
            <FxTile n={26} name="Testimonial · quote 4:5" motion="Static" className="md:col-span-2 xl:col-span-4"><Testimonial /></FxTile>
            <FxTile n={27} name="Wedding package · split" motion="Anticipation" className="md:col-span-2 xl:col-span-12"><WeddingPackage /></FxTile>
            <FxTile n={28} name="Print on the wall · 4:3" motion="Follow-through" className="md:col-span-2 xl:col-span-7"><WallPrint /></FxTile>
            <FxTile n={29} name="Client proofing · 1:1" motion="Squash & stretch" className="md:col-span-2 xl:col-span-5"><ClientProofing /></FxTile>
            <FxTile n={30} name="Night tour · 21:9" motion="Secondary action" className="md:col-span-2 xl:col-span-12"><NightTour /></FxTile>
          </div>
        </FxSection>

        <FxSection id="pv-library" range="31–39" title="Library, gear and edges" note="Keeping, buying and the moments things go wrong. Memories crossfade. An album's columns shift to make room. A camera with real weight. A reel that rolls at film speed. Then the empty, failed and loading states.">
          <div className={GRID}>
            <FxTile n={31} name="Memories · 4:5" motion="Slow in / out" className="xl:col-span-4"><Memories /></FxTile>
            <FxTile n={32} name="Album · masonry hover" motion="Overlapping action" className="md:col-span-2 xl:col-span-8"><AlbumStrip /></FxTile>
            <FxTile n={33} name="Camera · 1:1 product" motion="Squash & stretch" className="xl:col-span-4"><CameraProduct /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={34} name="SD import · compact" motion="Overlapping action"><CardImport /></FxTile>
              <FxTile n={35} name="Storage · stat" motion="Follow-through"><StorageCard /></FxTile>
            </div>
            <FxTile n={36} name="Empty · library" motion="Squash & stretch" className="md:col-span-2 xl:col-span-4"><EmptyLibrary /></FxTile>
            <FxTile n={37} name="Contact sheet · strip" motion="Timing" className="md:col-span-2 xl:col-span-12"><ContactSheet /></FxTile>
            <FxTile n={38} name="Upload failed · retry" motion="Exaggeration" className="xl:col-span-6"><UploadFailed /></FxTile>
            <FxTile n={39} name="Loading · skeleton" motion="Static" className="xl:col-span-6"><GallerySkeleton /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
