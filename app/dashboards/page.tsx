"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { DASHBOARD_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import * as K from "@/components/application/dashboard-cards/db-kpi";
import * as C from "@/components/application/dashboard-cards/db-charts";
import * as O from "@/components/application/dashboard-cards/db-ops";
import * as T from "@/components/application/dashboard-cards/db-team";
import * as G from "@/components/application/dashboard-cards/db-growth";
import * as E from "@/components/application/dashboard-cards/db-edges";

const SECTION_IDS = DASHBOARD_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const FULL = "md:col-span-2 xl:col-span-12";
const WIDE = "md:col-span-2 xl:col-span-8";
const HALF = "md:col-span-2 xl:col-span-6";
const THIRD = "xl:col-span-4";
const QUARTER = "xl:col-span-3";
const FIVE = "xl:col-span-5";
const SEVEN = "md:col-span-2 xl:col-span-7";

export default function DashboardsPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Dashboard" title="109 cards for reading a business">
          KPI tiles, charts, live operations, teams, growth and the edge states. Photos are high-key, so they sit beside white cards without glare. Motion is short and has a reason: needles anticipate, bars follow through, ranks move, live data ticks at clock pace. Every caption names its Disney principle.
        </FxHeader>

        <FxSection id="db-kpi" range="01–18" title="KPIs and headline numbers" note="The number comes first, then the chart behind it. Odometers roll. A gauge dips, then sweeps. A thermometer fills in a slow wave. A beam tips toward the heavier side.">
          <div className={GRID}>
            <FxTile n={1} name="Revenue hero · 21:9" motion="Slow in / out" className={FULL}><K.RevenueHero /></FxTile>
            <FxTile n={2} name="KPI strip · 4-up" motion="Staging" className={FULL}><K.KpiStrip /></FxTile>
            <FxTile n={3} name="Big number · 1:1" motion="Squash & stretch" className={THIRD}><K.BigNumber /></FxTile>
            <FxTile n={4} name="MRR · 3:2 odometer" motion="Follow-through" className={THIRD}><K.MrrOdometer /></FxTile>
            <FxTile n={5} name="NPS gauge · 4:3" motion="Anticipation" className={THIRD}><K.NpsGauge /></FxTile>
            <FxTile n={6} name="Goal ring · 1:1" motion="Slow in / out" className={THIRD}><K.GoalRing /></FxTile>
            <FxTile n={7} name="Period compare" motion="Follow-through" className={THIRD}><K.ComparePeriods /></FxTile>
            <FxTile n={8} name="Uptime · 90 days" motion="Overlapping action" className={THIRD}><K.UptimeBars /></FxTile>
            <FxTile n={9} name="Active users · live" motion="Secondary action" className={THIRD}><K.ActiveUsersLive /></FxTile>
            <FxTile n={10} name="Conversion · 4:5 photo" motion="Staging" className={THIRD}><K.ConversionTile /></FxTile>
            <FxTile n={11} name="Thermometer · 3:4" motion="Slow in / out" className={THIRD}><K.Thermometer /></FxTile>
            <FxTile n={12} name="Metric switcher" motion="Squash & stretch" className={FIVE}><K.MetricSwitcher /></FxTile>
            <FxTile n={13} name="Spark grid · 2×3" motion="Overlapping action" className={SEVEN}><K.SparkGrid /></FxTile>
            <FxTile n={14} name="Churn · inline" motion="Timing" className={THIRD}><K.ChurnMini /></FxTile>
            <FxTile n={15} name="Top movers" motion="Staging" className={THIRD}><K.TopMovers /></FxTile>
            <FxTile n={16} name="Pacing · today marker" motion="Anticipation" className={THIRD}><K.Pacing /></FxTile>
            <FxTile n={17} name="LTV : CAC · beam" motion="Follow-through" className={HALF}><K.LtvCac /></FxTile>
            <FxTile n={18} name="Health score · grade" motion="Exaggeration" className={HALF}><K.HealthScore /></FxTile>
          </div>
        </FxSection>

        <FxSection id="db-charts" range="19–36" title="Charts" note="Eighteen chart types, drawn in SVG so the motion follows the data. A crosshair lights one point. A heatmap fills hour by hour. Sankey ribbons flow. Candles print one session at a time.">
          <div className={GRID}>
            <FxTile n={19} name="Area · crosshair · 16:9" motion="Staging" className={WIDE}><C.AreaCrosshair /></FxTile>
            <FxTile n={20} name="Donut · legend hover" motion="Squash & stretch" className={THIRD}><C.DonutLegend /></FxTile>
            <FxTile n={21} name="Stacked bars" motion="Follow-through" className={HALF}><C.StackedBars /></FxTile>
            <FxTile n={22} name="Heatmap · 7×24" motion="Overlapping action" className={HALF}><C.HourHeatmap /></FxTile>
            <FxTile n={23} name="Funnel" motion="Follow-through" className={FIVE}><C.Funnel /></FxTile>
            <FxTile n={24} name="Geo bars" motion="Staging" className={QUARTER}><C.GeoBars /></FxTile>
            <FxTile n={25} name="Radial bars · 1:1" motion="Arcs" className={THIRD}><C.RadialBars /></FxTile>
            <FxTile n={26} name="Candlestick" motion="Timing" className={THIRD}><C.Candles /></FxTile>
            <FxTile n={27} name="Scatter · quadrants" motion="Squash & stretch" className={THIRD}><C.ScatterQuadrant /></FxTile>
            <FxTile n={28} name="Waterfall · P&L" motion="Overlapping action" className={THIRD}><C.Waterfall /></FxTile>
            <FxTile n={29} name="Year calendar" motion="Overlapping action" className={WIDE}><C.YearContrib /></FxTile>
            <FxTile n={30} name="Sankey · flow" motion="Secondary action" className={THIRD}><C.Sankey /></FxTile>
            <FxTile n={31} name="Bullet chart" motion="Anticipation" className={THIRD}><C.BulletChart /></FxTile>
            <FxTile n={32} name="Treemap" motion="Staging" className={THIRD}><C.Treemap /></FxTile>
            <FxTile n={33} name="Radar · us vs them" motion="Arcs" className={THIRD}><C.Radar /></FxTile>
            <FxTile n={34} name="Histogram · p95 pin" motion="Follow-through" className={QUARTER}><C.Histogram /></FxTile>
            <FxTile n={35} name="Multi-series toggle" motion="Slow in / out" className={HALF}><C.MultiSeries /></FxTile>
            <FxTile n={36} name="Mini donuts · 3-up" motion="Overlapping action" className={QUARTER}><C.MiniDonuts /></FxTile>
          </div>
        </FxSection>

        <FxSection id="db-ops" range="37–54" title="Operations and live" note="Live operations. A throughput chart scrolls in real time. An incident shakes once. A pipeline lights up stage by stage. A radar sweeps. The pager needs a press-and-hold to wake.">
          <div className={GRID}>
            <FxTile n={37} name="Data center · 16:9 photo" motion="Secondary action" className={WIDE}><O.ServerRoom /></FxTile>
            <FxTile n={38} name="Throughput · scrolling" motion="Timing" className={THIRD}><O.LiveThroughput /></FxTile>
            <FxTile n={39} name="CPU / memory gauges" motion="Anticipation" className={THIRD}><O.ResourceGauges /></FxTile>
            <FxTile n={40} name="Incident · SEV-1" motion="Exaggeration" className={THIRD}><O.IncidentAlert /></FxTile>
            <FxTile n={41} name="Deploy pipeline" motion="Overlapping action" className={THIRD}><O.DeployPipeline /></FxTile>
            <FxTile n={42} name="Fleet · route" motion="Slow in / out" className={THIRD}><O.FleetTracker /></FxTile>
            <FxTile n={43} name="Warehouse · split" motion="Follow-through" className={WIDE}><O.WarehouseCapacity /></FxTile>
            <FxTile n={44} name="Energy mix · turbine" motion="Arcs" className={THIRD}><O.EnergyMix /></FxTile>
            <FxTile n={45} name="Greenhouse · 4:5" motion="Secondary action" className={THIRD}><O.GreenhouseSensors /></FxTile>
            <FxTile n={46} name="Log stream" motion="Overlapping action" className={THIRD}><O.ErrorStream /></FxTile>
            <FxTile n={47} name="Error budget · liquid" motion="Slow in / out" className={THIRD}><O.ErrorBudget /></FxTile>
            <FxTile n={48} name="Service map" motion="Secondary action" className={FIVE}><O.NetworkMap /></FxTile>
            <FxTile n={50} name="Security radar" motion="Arcs" className={QUARTER}><O.SecurityRadar /></FxTile>
            <FxTile n={49} name="Queue depth · tank" motion="Follow-through" className={THIRD}><O.QueueDepth /></FxTile>
            <FxTile n={51} name="On-call · hold to page" motion="Anticipation" className={THIRD}><O.OnCall /></FxTile>
            <FxTile n={52} name="Store live · 4:5" motion="Staging" className={THIRD}><O.StoreLive /></FxTile>
            <FxTile n={53} name="Backups" motion="Squash & stretch" className={THIRD}><O.BackupStatus /></FxTile>
            <FxTile n={54} name="Latency matrix" motion="Overlapping action" className={WIDE}><O.LatencyMatrix /></FxTile>
          </div>
        </FxSection>

        <FxSection id="db-team" range="55–72" title="Teams, sales and goals" note="Dashboards about people. Ranks move to their new position. A WON stamp lands with confetti. Candidates move between hiring stages. A streak flame flickers. A trophy drops in place.">
          <div className={GRID}>
            <FxTile n={55} name="Leaderboard · re-rank" motion="Slow in / out" className={FIVE}><T.Leaderboard /></FxTile>
            <FxTile n={56} name="Director · 4:5 portrait" motion="Staging" className={THIRD}><T.RepPortrait /></FxTile>
            <FxTile n={57} name="Analyst note · 3:4" motion="Staging" className={QUARTER}><T.AnalystNote /></FxTile>
            <FxTile n={58} name="Pipeline columns" motion="Overlapping action" className={SEVEN}><T.PipelineColumns /></FxTile>
            <FxTile n={59} name="Deal won · stamp" motion="Exaggeration" className={FIVE}><T.DealWon /></FxTile>
            <FxTile n={60} name="Workload · overflow" motion="Follow-through" className={THIRD}><T.Workload /></FxTile>
            <FxTile n={61} name="OKR" motion="Overlapping action" className={THIRD}><T.OkrCard /></FxTile>
            <FxTile n={62} name="CSAT faces" motion="Squash & stretch" className={THIRD}><T.CsatFaces /></FxTile>
            <FxTile n={63} name="Support queue · split" motion="Secondary action" className={WIDE}><T.SupportQueue /></FxTile>
            <FxTile n={64} name="Hiring pipeline" motion="Arcs" className={THIRD}><T.HiringPipeline /></FxTile>
            <FxTile n={65} name="Standup · 16:9 photo" motion="Staging" className={WIDE}><T.StandupHero /></FxTile>
            <FxTile n={66} name="Streak · flame" motion="Secondary action" className={THIRD}><T.ShipStreak /></FxTile>
            <FxTile n={67} name="Quota bars" motion="Follow-through" className={THIRD}><T.QuotaBars /></FxTile>
            <FxTile n={68} name="Reviews · stars" motion="Staging" className={THIRD}><T.ReviewScore /></FxTile>
            <FxTile n={69} name="Milestone · trophy" motion="Exaggeration" className={THIRD}><T.Milestone /></FxTile>
            <FxTile n={70} name="Commission · slider" motion="Follow-through" className={THIRD}><T.Commission /></FxTile>
            <FxTile n={71} name="Meeting load" motion="Overlapping action" className={THIRD}><T.MeetingLoad /></FxTile>
            <FxTile n={72} name="Team pulse" motion="Secondary action" className={THIRD}><T.TeamPulse /></FxTile>
          </div>
        </FxSection>

        <FxSection id="db-growth" range="73–90" title="Marketing and growth" note="Campaigns, channels, tests and loops. A 9:16 poster. A cohort table that reads along the diagonal. A referral tree that branches. A growth loop with staggered stages.">
          <div className={GRID}>
            <FxTile n={73} name="Campaign · 9:16 poster" motion="Staging" className={THIRD}><G.CampaignPoster /></FxTile>
            <div className={`grid content-start gap-6 md:col-span-2 xl:col-span-8`}>
              <FxTile n={74} name="Channel table" motion="Overlapping action"><G.ChannelTable /></FxTile>
              <FxTile n={75} name="A/B test" motion="Anticipation"><G.AbTest /></FxTile>
            </div>
            <FxTile n={76} name="Newsletter · envelope" motion="Anticipation" className={THIRD}><G.EmailCampaign /></FxTile>
            <FxTile n={77} name="Cohort retention" motion="Overlapping action" className={FIVE}><G.CohortTable /></FxTile>
            <FxTile n={78} name="Signups vs goal" motion="Slow in / out" className={QUARTER}><G.SignupsGoal /></FxTile>
            <FxTile n={79} name="Top product · 1:1" motion="Secondary action" className={THIRD}><G.TopProduct /></FxTile>
            <FxTile n={80} name="Search terms · bubbles" motion="Squash & stretch" className={THIRD}><G.SearchTerms /></FxTile>
            <FxTile n={81} name="Referral tree" motion="Arcs" className={THIRD}><G.ReferralTree /></FxTile>
            <FxTile n={82} name="Attribution path" motion="Overlapping action" className={HALF}><G.Attribution /></FxTile>
            <FxTile n={83} name="Sentiment · split bar" motion="Follow-through" className={HALF}><G.Sentiment /></FxTile>
            <FxTile n={84} name="SEO ranks" motion="Slow in / out" className={THIRD}><G.SeoRanks /></FxTile>
            <FxTile n={85} name="Promo code · ticket" motion="Squash & stretch" className={THIRD}><G.PromoCode /></FxTile>
            <FxTile n={86} name="Abandoned carts · split" motion="Anticipation" className={THIRD}><G.AbandonedCarts /></FxTile>
            <FxTile n={87} name="Spend pacing" motion="Timing" className={THIRD}><G.SpendPacing /></FxTile>
            <FxTile n={88} name="Store footfall · 9:16" motion="Secondary action" className={THIRD}><G.StoreTraffic /></FxTile>
            <div className={`grid content-start gap-6 ${THIRD}`}>
              <FxTile n={89} name="Creators" motion="Overlapping action"><G.Creators /></FxTile>
              <FxTile n={90} name="Growth loop · orbit" motion="Arcs"><G.GrowthLoop /></FxTile>
            </div>
          </div>
        </FxSection>

        <FxSection id="db-edges" range="91–109" title="Heroes, layouts and edge states" note="Wide heroes. A bento grid. An AI insight that types at reading speed. Then the states people skip: empty, loading, failed, offline and locked. The set ends on its calmest card, the daily wrap.">
          <div className={GRID}>
            <FxTile n={91} name="Port logistics · 21:9" motion="Slow in / out" className={FULL}><E.PortHero /></FxTile>
            <FxTile n={92} name="Welcome · gradient" motion="Secondary action" className={SEVEN}><E.WelcomeHero /></FxTile>
            <FxTile n={93} name="AI insight · typed" motion="Timing" className={FIVE}><E.AiInsight /></FxTile>
            <FxTile n={94} name="Bento overview" motion="Staging" className={WIDE}><E.BentoOverview /></FxTile>
            <FxTile n={95} name="Hotel occupancy · 3:2" motion="Overlapping action" className={THIRD}><E.HotelOccupancy /></FxTile>
            <FxTile n={96} name="Engineering · split" motion="Staging" className={WIDE}><E.DevActivity /></FxTile>
            <FxTile n={97} name="Solar · sun arc" motion="Arcs" className={THIRD}><E.SolarSavings /></FxTile>
            <FxTile n={98} name="Report export" motion="Anticipation" className={THIRD}><E.ReportExport /></FxTile>
            <FxTile n={99} name="Date range" motion="Squash & stretch" className={THIRD}><E.DateRange /></FxTile>
            <div className={`grid content-start gap-6 ${THIRD}`}>
              <FxTile n={100} name="Weather · day/night" motion="Squash & stretch"><E.OpsWeather /></FxTile>
              <FxTile n={101} name="Notifications" motion="Exaggeration"><E.NotifSummary /></FxTile>
            </div>
            <FxTile n={102} name="Widget picker" motion="Anticipation" className={THIRD}><E.WidgetPicker /></FxTile>
            <FxTile n={103} name="Data sources" motion="Squash & stretch" className={THIRD}><E.Integrations /></FxTile>
            <FxTile n={104} name="Empty · no data" motion="Arcs" className={THIRD}><E.EmptyState /></FxTile>
            <FxTile n={105} name="Loading → loaded" motion="Staging" className={THIRD}><E.LoadingToLoaded /></FxTile>
            <FxTile n={106} name="Error · retry" motion="Exaggeration" className={THIRD}><E.ErrorState /></FxTile>
            <FxTile n={107} name="Offline · stale" motion="Timing" className={THIRD}><E.OfflineState /></FxTile>
            <FxTile n={108} name="Locked · upgrade" motion="Anticipation" className={SEVEN}><E.LockedUpgrade /></FxTile>
            <FxTile n={109} name="Daily wrap · 1:1" motion="Slow in / out" className={FIVE}><E.DailyWrap /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
