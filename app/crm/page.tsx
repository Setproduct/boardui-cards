"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { CRM_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  ContactBadge,
  ContactFlip,
  ContactPortrait,
  LeadScore,
  TeamRoster,
} from "@/components/application/crm/crm-people";
import {
  CompanyCover,
  ContractTicket,
  DealHero,
  DealWon,
  KanbanColumn,
  RenewalCountdown,
  StageTracker,
} from "@/components/application/crm/crm-deals";
import {
  ActivityHeatmap,
  FunnelCard,
  Leaderboard,
  PipelineBars,
  QuotaGauge,
  RevenueKpi,
  WinLoss,
} from "@/components/application/crm/crm-metrics";
import {
  AiNextAction,
  CustomerStory,
  EmailSequence,
  LiveCall,
  MeetingCard,
  NpsPulse,
  SegmentMarquee,
  TaskChecklist,
} from "@/components/application/crm/crm-comms";

const SECTION_IDS = CRM_NAV.map((item) => item.id);

export default function CrmPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="CRM" title="27 CRM cards, each one different">
          People, deals, numbers and conversations. Every motion borrows one of Disney's twelve principles, and the principle is labelled under the card, so you can reuse the idea without the content.
        </FxHeader>

        <FxSection id="crm-people" range="01–05" title="People" note="A contact starts with a face. Five ways to show one: a full-width portrait, a business card with a back, an event badge, a score and a team view.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={1} name="Portrait contact · 3:4" motion="Staging" className="xl:col-span-4"><ContactPortrait /></FxTile>
            <div className="grid content-start gap-6 xl:col-span-4">
              <FxTile n={2} name="Flip business card · 7:4" motion="Arcs · 3D"><ContactFlip /></FxTile>
              <FxTile n={4} name="Lead score · 1:1" motion="Slow in / out"><LeadScore /></FxTile>
            </div>
            <div className="grid content-start gap-6 xl:col-span-4">
              <FxTile n={3} name="Lanyard badge · hover me" motion="Follow-through"><ContactBadge /></FxTile>
              <FxTile n={5} name="Account team" motion="Arcs"><TeamRoster /></FxTile>
            </div>
          </div>
        </FxSection>

        <FxSection id="crm-deals" range="06–12" title="Deals and accounts" note="Deals in progress. A hero card. A stage tracker you drag a deal through. A win celebration. A contract. A kanban column. An account cover. A renewal countdown.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={6} name="Deal hero · 16:9" motion="Anticipation" className="md:col-span-2 xl:col-span-8"><DealHero /></FxTile>
            <FxTile n={7} name="Stage tracker · click a stage" motion="Squash & stretch" className="xl:col-span-4"><StageTracker /></FxTile>
            <FxTile n={8} name="Closed-won" motion="Exaggeration" className="xl:col-span-5"><DealWon /></FxTile>
            <FxTile n={9} name="Contract ticket" motion="Overlapping action" className="xl:col-span-3"><ContractTicket /></FxTile>
            <FxTile n={10} name="Kanban column" motion="Staggered timing" className="xl:col-span-4"><KanbanColumn /></FxTile>
            <FxTile n={11} name="Account cover" motion="Arcs" className="xl:col-span-8"><CompanyCover /></FxTile>
            <FxTile n={12} name="Renewal countdown · 1:1" motion="Secondary action" className="xl:col-span-4"><RenewalCountdown /></FxTile>
          </div>
        </FxSection>

        <FxSection id="crm-metrics" range="13–19" title="Numbers" note="One chart per card, each in a different form: area, funnel, podium, gauge, heatmap, tug-of-war and stacked bars. Data reveals take 600–1400 ms. Feedback is instant.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={13} name="Revenue KPI · 2:1" motion="Slow in / out" className="md:col-span-2 xl:col-span-7"><RevenueKpi /></FxTile>
            <FxTile n={14} name="Funnel" motion="Follow-through" className="xl:col-span-5"><FunnelCard /></FxTile>
            <FxTile n={15} name="Leaderboard" motion="Squash & stretch" className="xl:col-span-4"><Leaderboard /></FxTile>
            <FxTile n={16} name="Quota gauge" motion="Slow in / out" className="xl:col-span-4"><QuotaGauge /></FxTile>
            <FxTile n={18} name="Win / loss · 1:1" motion="Timing" className="xl:col-span-4"><WinLoss /></FxTile>
            <FxTile n={17} name="Heatmap · ultra-wide" motion="Staggered timing" className="md:col-span-2 xl:col-span-7"><ActivityHeatmap /></FxTile>
            <FxTile n={19} name="Pipeline by stage" motion="Follow-through" className="md:col-span-2 xl:col-span-5"><PipelineBars /></FxTile>
          </div>
        </FxSection>

        <FxSection id="crm-comms" range="20–27" title="Conversations and work" note="Where a CRM is used day to day: calls, meetings, email sequences, AI suggestions, checklists, surveys, stories and segments.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={20} name="Live call · 9:16" motion="Secondary action" className="xl:col-span-4"><LiveCall /></FxTile>
            <div className="grid content-start gap-6 xl:col-span-4">
              <FxTile n={21} name="Meeting" motion="Arcs"><MeetingCard /></FxTile>
              <FxTile n={25} name="Sentiment pulse" motion="Squash & stretch"><NpsPulse /></FxTile>
            </div>
            <div className="grid content-start gap-6 md:col-span-2 xl:col-span-4">
              <FxTile n={23} name="AI next action" motion="Timing · solid drawing"><AiNextAction /></FxTile>
              <FxTile n={24} name="Task checklist" motion="Squash & stretch"><TaskChecklist /></FxTile>
            </div>
            <FxTile n={22} name="Email sequence" motion="Staggered timing" className="xl:col-span-4"><EmailSequence /></FxTile>
            <FxTile n={26} name="Customer story · 4:5" motion="Staging" className="xl:col-span-3"><CustomerStory /></FxTile>
            <FxTile n={27} name="Segment marquee · 21:9" motion="Pose to pose" className="md:col-span-2 xl:col-span-5 self-start"><SegmentMarquee /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
