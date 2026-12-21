"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { PRODUCTIVITY_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  Burndown,
  HabitStreak,
  KanbanBoard,
  PaperChecklist,
  PriorityMatrix,
  ProjectMilestones,
  QuickAdd,
  StickyNotes,
  TaskDetail,
  TaskList,
  TodayHero,
  TriageStack,
} from "@/components/application/productivity/pr-tasks";
import {
  DayAgenda,
  DeepWorkGoal,
  DoNotDisturb,
  FocusHeatmap,
  FocusSession,
  KitchenTimer,
  MonthGlance,
  NextMeeting,
  OutOfOffice,
  TeamClocks,
  TimeBlocks,
  TimeTracked,
} from "@/components/application/productivity/pr-time";
import {
  DocCover,
  FileGrid,
  IndexCard,
  QuoteCard,
  SearchEverywhere,
  ShareDoc,
  SlashCommand,
  TemplateShelf,
  UploadQueue,
  VersionHistory,
  WikiArticle,
} from "@/components/application/productivity/pr-docs";
import {
  CalendarConflict,
  DeskBooking,
  InboxZero,
  IntegrationsOrbit,
  MentionThread,
  NotificationDeck,
  StandupCard,
  SyncState,
  TeamWorkload,
  WeeklyReview,
} from "@/components/application/productivity/pr-team";

const SECTION_IDS = PRODUCTIVITY_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function ProductivityPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Productivity" title="45 productivity cards for calm, focused work">
          Tasks, time, docs and teams. Cards also come in split, strip, paper and compact layouts. Photos are bright enough to sit softly in the light theme. Motion stays small and purposeful: a tick squashes as it lands, a card hops to the next column, a sticky note curls its corner a beat late, and the now line moves at a steady pace. Each caption names its Disney principle.
        </FxHeader>

        <FxSection id="pr-tasks" range="01–12" title="Tasks and projects" note="Capture, sort and finish work. A today view that eases in. Ticks that squash as they land. A kanban card that moves between columns. Sticky notes that lift at the corner. A priority matrix. A triage stack you clear with a flick.">
          <div className={GRID}>
            <FxTile n={1} name="Today hero · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><TodayHero /></FxTile>
            <FxTile n={2} name="Task list · compact" motion="Squash & stretch" className="xl:col-span-4"><TaskList /></FxTile>
            <FxTile n={3} name="Kanban · 16:9 move card" motion="Arcs" className="md:col-span-2 xl:col-span-8"><KanbanBoard /></FxTile>
            <FxTile n={4} name="Task detail · 4:5 cover" motion="Overlapping action" className="xl:col-span-4"><TaskDetail /></FxTile>
            <FxTile n={5} name="Sticky notes · 1:1 paper" motion="Follow-through" className="xl:col-span-4"><StickyNotes /></FxTile>
            <FxTile n={6} name="Priority matrix · 1:1" motion="Staging" className="md:col-span-2 xl:col-span-4"><PriorityMatrix /></FxTile>
            <FxTile n={8} name="Habit streak · 3:4" motion="Squash & stretch" className="xl:col-span-4"><HabitStreak /></FxTile>
            <div className={`${COL} xl:col-span-8`}>
              <FxTile n={7} name="Quick add · natural language" motion="Anticipation"><QuickAdd /></FxTile>
              <FxTile n={12} name="Triage · swipe stack" motion="Arcs"><TriageStack /></FxTile>
            </div>
            <FxTile n={9} name="Project milestones · split" motion="Follow-through" className="md:col-span-2 xl:col-span-12"><ProjectMilestones /></FxTile>
            <FxTile n={11} name="Paper checklist · 4:5 photo" motion="Timing" className="xl:col-span-5"><PaperChecklist /></FxTile>
            <FxTile n={10} name="Sprint burndown · chart" motion="Slow in / out" className="xl:col-span-7"><Burndown /></FxTile>
          </div>
        </FxSection>

        <FxSection id="pr-time" range="13–24" title="Time and focus" note="Protect the hours that matter. A focus timer that ripples as it counts. A tomato timer that ticks. A calendar with a linear now line. Time blocks that pop into place. An out-of-office message that drifts.">
          <div className={GRID}>
            <FxTile n={13} name="Focus session · 9:16" motion="Secondary action" className="xl:col-span-4"><FocusSession /></FxTile>
            <div className={`${COL} md:col-span-2 xl:col-span-8`}>
              <FxTile n={16} name="Week time-blocking · 16:9" motion="Squash & stretch"><TimeBlocks /></FxTile>
              <FxTile n={19} name="Focus heatmap · wide" motion="Timing"><FocusHeatmap /></FxTile>
            </div>
            <FxTile n={14} name="Kitchen timer · 1:1 product" motion="Timing" className="xl:col-span-4"><KitchenTimer /></FxTile>
            <FxTile n={15} name="Day agenda · timeline" motion="Timing" className="xl:col-span-4"><DayAgenda /></FxTile>
            <FxTile n={17} name="Next meeting · compact" motion="Anticipation" className="md:col-span-2 xl:col-span-4"><NextMeeting /></FxTile>
            <FxTile n={18} name="Weekly goal · 3:4" motion="Slow in / out" className="xl:col-span-4"><DeepWorkGoal /></FxTile>
            <FxTile n={20} name="Do not disturb · 16:9" motion="Staging" className="xl:col-span-8"><DoNotDisturb /></FxTile>
            <FxTile n={22} name="Month at a glance · 1:1" motion="Pose to pose" className="md:col-span-2 xl:col-span-5"><MonthGlance /></FxTile>
            <div className={`${COL} md:col-span-2 xl:col-span-7`}>
              <FxTile n={21} name="Team clocks · strip" motion="Arcs"><TeamClocks /></FxTile>
              <FxTile n={23} name="Time tracked · donut" motion="Follow-through"><TimeTracked /></FxTile>
            </div>
            <FxTile n={24} name="Out of office · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><OutOfOffice /></FxTile>
          </div>
        </FxSection>

        <FxSection id="pr-docs" range="25–35" title="Notes and docs" note="Write things down and find them again. A slash menu that opens at the caret. An index card that stays paper in dark mode. A file grid that ripples under the cursor. Search matches that lift. A copy button that morphs.">
          <div className={GRID}>
            <FxTile n={25} name="Doc cover · 3:2 editorial" motion="Slow in / out" className="xl:col-span-4"><DocCover /></FxTile>
            <FxTile n={26} name="Slash command · editor" motion="Pose to pose" className="xl:col-span-4"><SlashCommand /></FxTile>
            <FxTile n={27} name="Index card · 4:3 paper" motion="Follow-through" className="md:col-span-2 xl:col-span-4"><IndexCard /></FxTile>
            <FxTile n={28} name="File grid · 3:2 header" motion="Overlapping action" className="md:col-span-2 xl:col-span-7"><FileGrid /></FxTile>
            <div className={`${COL} md:col-span-2 xl:col-span-5`}>
              <FxTile n={29} name="Upload queue · compact" motion="Timing"><UploadQueue /></FxTile>
              <FxTile n={33} name="Share doc · compact" motion="Morph"><ShareDoc /></FxTile>
            </div>
            <div className={`${COL} md:col-span-2 xl:col-span-8`}>
              <FxTile n={30} name="Wiki article · long read" motion="Staging"><WikiArticle /></FxTile>
              <FxTile n={31} name="Search everywhere · command" motion="Anticipation"><SearchEverywhere /></FxTile>
            </div>
            <FxTile n={34} name="Quote · 4:5 photo" motion="Static" className="md:col-span-2 xl:col-span-4"><QuoteCard /></FxTile>
            <FxTile n={32} name="Version history · timeline" motion="Squash & stretch" className="md:col-span-2 xl:col-span-5"><VersionHistory /></FxTile>
            <FxTile n={35} name="Template gallery · shelf" motion="Overlapping action" className="md:col-span-2 xl:col-span-7"><TemplateShelf /></FxTile>
          </div>
        </FxSection>

        <FxSection id="pr-team" range="36–45" title="Team and edges" note="Work with other people, and handle what goes wrong. A standup that loads person by person. A notification deck that fans open. A double-booking that shakes once. An overloaded bar that wobbles past its limit. Then the empty, offline and loading states.">
          <div className={GRID}>
            <FxTile n={36} name="Daily standup · 3:2 photo" motion="Overlapping action" className="xl:col-span-4"><StandupCard /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={37} name="Mentions · thread" motion="Squash & stretch"><MentionThread /></FxTile>
              <FxTile n={38} name="Notifications · deck" motion="Overlapping action"><NotificationDeck /></FxTile>
            </div>
            <FxTile n={39} name="Integrations · 1:1 orbit" motion="Arcs" className="md:col-span-2 xl:col-span-4"><IntegrationsOrbit /></FxTile>
            <FxTile n={40} name="Calendar conflict · alert" motion="Exaggeration" className="xl:col-span-4"><CalendarConflict /></FxTile>
            <FxTile n={42} name="Desk booking · 3:4 photo" motion="Anticipation" className="xl:col-span-4"><DeskBooking /></FxTile>
            <FxTile n={44} name="Inbox zero · 1:1 empty" motion="Squash & stretch" className="md:col-span-2 xl:col-span-4"><InboxZero /></FxTile>
            <FxTile n={43} name="Weekly review · split" motion="Appeal" className="md:col-span-2 xl:col-span-12"><WeeklyReview /></FxTile>
            <FxTile n={41} name="Team workload · capacity" motion="Follow-through" className="xl:col-span-7"><TeamWorkload /></FxTile>
            <FxTile n={45} name="Offline · sync · skeleton" motion="Timing" className="xl:col-span-5"><SyncState /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
