"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { HEALTH_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  BoxingCombo,
  BoxingPoster,
  DumbbellProduct,
  HeartRateLive,
  IntervalTimeline,
  KettlebellProgram,
  LiveClass,
  PersonalRecord,
  PlanWeek,
  RepCounter,
  RestTimer,
  StrengthLog,
  SwimLanes,
  WarmupSequence,
  WorkoutHero,
  YogaClass,
} from "@/components/application/health/hl-training";
import {
  ActivityRings,
  BodyComposition,
  CyclingRide,
  Readiness,
  RouteMap,
  RunSplits,
  SneakerMileage,
  StairClimb,
  StepsToday,
  StreakFlame,
  TennisMatch,
  TrailHike,
  Vo2Gauge,
  WatchProduct,
  WeightTrend,
  YearHeatmap,
} from "@/components/application/health/hl-activity";
import {
  BottleAd,
  BoxBreathing,
  CalorieBudget,
  ColdPlunge,
  Hydration,
  MacrosDonut,
  MealLog,
  MealPrepWeek,
  MeditationPlayer,
  MoodCheckin,
  ShakeRecipe,
  SleepHero,
  SleepStages,
  SmartAlarm,
  Supplements,
} from "@/components/application/health/hl-fuel";
import {
  BadgeCase,
  ChallengeProgress,
  CoachChat,
  CoachProfile,
  DoctorCheckup,
  EmptyWorkouts,
  GroupRunInvite,
  GymPass,
  KudosFeed,
  Leaderboard,
  MembershipPlans,
  OfflineWorkout,
  SyncSkeleton,
  VitalsPanel,
  YearRecap,
} from "@/components/application/health/hl-people";

const SECTION_IDS = HEALTH_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function HealthPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Health & Fitness" title="62 health and fitness cards that move like bodies">
          Workouts, activity, fuel, sleep, mind, coaching and care. Photos are high-key and sit under soft tinted veils, so the light theme stays calm. The motion follows the body: a heart beats at the rate on screen, a rep squashes when it lands, a breath eases in and out. Every caption names its Disney principle.
        </FxHeader>

        <FxSection id="hl-training" range="01–16" title="Training" note="The session itself. A hero card to start. A rep counter. A rest timer that tenses before Go. A heart-rate card. A bag that swings when you hit it. A personal-record stamp at the end.">
          <div className={GRID}>
            <FxTile n={1} name="Workout hero · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><WorkoutHero /></FxTile>
            <FxTile n={2} name="Rep counter · tap" motion="Squash & stretch" className="xl:col-span-3"><RepCounter /></FxTile>
            <FxTile n={3} name="Rest timer" motion="Anticipation" className="xl:col-span-3"><RestTimer /></FxTile>
            <FxTile n={4} name="Live heart rate" motion="Timing" className="xl:col-span-3"><HeartRateLive /></FxTile>
            <FxTile n={5} name="Warm-up · stories 3:4" motion="Pose to pose" className="xl:col-span-3"><WarmupSequence /></FxTile>
            <FxTile n={6} name="Programme ad · 1:1" motion="Appeal" className="xl:col-span-4"><KettlebellProgram /></FxTile>
            <FxTile n={7} name="Interval timeline" motion="Timing" className="xl:col-span-8"><IntervalTimeline /></FxTile>
            <FxTile n={8} name="Yoga class · book" motion="Staging" className="xl:col-span-4"><YogaClass /></FxTile>
            <FxTile n={9} name="Boxing combo · tap" motion="Exaggeration" className="xl:col-span-4"><BoxingCombo /></FxTile>
            <FxTile n={10} name="Swim lanes" motion="Arcs" className="xl:col-span-4"><SwimLanes /></FxTile>
            <FxTile n={11} name="Plan for the week" motion="Squash & stretch" className="xl:col-span-4"><PlanWeek /></FxTile>
            <FxTile n={12} name="Personal record" motion="Exaggeration" className="xl:col-span-4"><PersonalRecord /></FxTile>
            <FxTile n={13} name="Strength log" motion="Follow-through" className="xl:col-span-4"><StrengthLog /></FxTile>
            <FxTile n={14} name="Class poster · 3:4" motion="Anticipation" className="xl:col-span-3"><BoxingPoster /></FxTile>
            <FxTile n={15} name="Product · 4:5" motion="Appeal" className="xl:col-span-3"><DumbbellProduct /></FxTile>
            <FxTile n={16} name="Live class · 16:9" motion="Arcs" className="md:col-span-2 xl:col-span-6"><LiveClass /></FxTile>
          </div>
        </FxSection>

        <FxSection id="hl-activity" range="17–32" title="Activity and body" note="What the day and the body add up to. Activity rings that close one after another. A route with a moving dot. A gauge that overshoots. A streak flame. One readiness score that says what to do next.">
          <div className={GRID}>
            <FxTile n={17} name="Activity rings" motion="Overlapping action" className="xl:col-span-4"><ActivityRings /></FxTile>
            <FxTile n={18} name="Steps today" motion="Follow-through" className="xl:col-span-4"><StepsToday /></FxTile>
            <FxTile n={19} name="Route map" motion="Follow-through" className="xl:col-span-4"><RouteMap /></FxTile>
            <FxTile n={20} name="Ride · 3:2" motion="Slow in / out" className="xl:col-span-5"><CyclingRide /></FxTile>
            <FxTile n={21} name="Stair climb · 9:16" motion="Squash & stretch" className="xl:col-span-3"><StairClimb /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={22} name="VO₂ max gauge" motion="Slow in / out"><Vo2Gauge /></FxTile>
              <FxTile n={23} name="Weight trend" motion="Slow in / out"><WeightTrend /></FxTile>
            </div>
            <FxTile n={24} name="Body composition" motion="Overlapping action" className="xl:col-span-4"><BodyComposition /></FxTile>
            <FxTile n={25} name="Watch ad · 1:1" motion="Anticipation" className="xl:col-span-4"><WatchProduct /></FxTile>
            <FxTile n={26} name="Shoe mileage · 4:5" motion="Appeal" className="xl:col-span-4"><SneakerMileage /></FxTile>
            <FxTile n={27} name="Year heatmap" motion="Overlapping action" className="md:col-span-2 xl:col-span-8"><YearHeatmap /></FxTile>
            <FxTile n={28} name="Streak flame" motion="Secondary action" className="xl:col-span-4"><StreakFlame /></FxTile>
            <FxTile n={29} name="Trail · 4:5" motion="Slow in / out" className="xl:col-span-4"><TrailHike /></FxTile>
            <FxTile n={30} name="Tennis score · 3:2" motion="Squash & stretch" className="xl:col-span-4"><TennisMatch /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={31} name="Run splits" motion="Follow-through"><RunSplits /></FxTile>
              <FxTile n={32} name="Readiness" motion="Staging"><Readiness /></FxTile>
            </div>
          </div>
        </FxSection>

        <FxSection id="hl-fuel" range="33–47" title="Fuel, sleep and mind" note="The other twenty-three hours. A water glass. Macros that draw in turn. A sleep hypnogram. A sunrise that rises slowly. A breathing circle with uneven pacing, because no body breathes at a constant speed.">
          <div className={GRID}>
            <FxTile n={33} name="Hydration · tap" motion="Follow-through" className="xl:col-span-4"><Hydration /></FxTile>
            <FxTile n={34} name="Bottle ad · 9:16" motion="Staging" className="xl:col-span-4"><BottleAd /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={35} name="Macros donut" motion="Overlapping action"><MacrosDonut /></FxTile>
              <FxTile n={36} name="Calorie budget" motion="Slow in / out"><CalorieBudget /></FxTile>
            </div>
            <FxTile n={37} name="Meal log · 1:1" motion="Staging" className="xl:col-span-4"><MealLog /></FxTile>
            <FxTile n={38} name="Meal prep · split" motion="Overlapping action" className="md:col-span-2 xl:col-span-8"><MealPrepWeek /></FxTile>
            <FxTile n={39} name="Recipe · checklist" motion="Squash & stretch" className="xl:col-span-4"><ShakeRecipe /></FxTile>
            <FxTile n={40} name="Supplements · tap" motion="Squash & stretch" className="xl:col-span-4"><Supplements /></FxTile>
            <FxTile n={41} name="Sleep stages" motion="Overlapping action" className="xl:col-span-4"><SleepStages /></FxTile>
            <FxTile n={42} name="Sleep hero · 16:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-8"><SleepHero /></FxTile>
            <FxTile n={43} name="Smart alarm" motion="Slow in" className="xl:col-span-4"><SmartAlarm /></FxTile>
            <FxTile n={44} name="Box breathing" motion="Slow in / out" className="xl:col-span-4"><BoxBreathing /></FxTile>
            <FxTile n={45} name="Meditation · 4:5" motion="Timing" className="xl:col-span-4"><MeditationPlayer /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={46} name="Mood check-in" motion="Squash & stretch"><MoodCheckin /></FxTile>
              <FxTile n={47} name="Cold plunge · 4:3" motion="Squash & stretch"><ColdPlunge /></FxTile>
            </div>
          </div>
        </FxSection>

        <FxSection id="hl-people" range="48–62" title="Coaching, care and edges" note="The people around training: a coach, a club, a doctor, and the gym entrance. It ends on the states people skip: empty, syncing and offline. Then the poster that closes the year.">
          <div className={GRID}>
            <FxTile n={48} name="Coach profile · 1:1" motion="Arcs" className="xl:col-span-4"><CoachProfile /></FxTile>
            <FxTile n={49} name="Coach chat" motion="Overlapping action" className="xl:col-span-4"><CoachChat /></FxTile>
            <FxTile n={50} name="Leaderboard" motion="Overlapping action" className="xl:col-span-4"><Leaderboard /></FxTile>
            <FxTile n={51} name="Group run · 16:9" motion="Arcs" className="md:col-span-2 xl:col-span-8"><GroupRunInvite /></FxTile>
            <FxTile n={52} name="Kudos feed" motion="Exaggeration" className="xl:col-span-4"><KudosFeed /></FxTile>
            <FxTile n={53} name="Challenge progress" motion="Follow-through" className="xl:col-span-4"><ChallengeProgress /></FxTile>
            <FxTile n={54} name="Badge case · hover" motion="Follow-through" className="xl:col-span-4"><BadgeCase /></FxTile>
            <FxTile n={55} name="Gym pass · hold" motion="Anticipation" className="xl:col-span-4"><GymPass /></FxTile>
            <FxTile n={56} name="Membership plans" motion="Slow in / out" className="xl:col-span-4"><MembershipPlans /></FxTile>
            <FxTile n={57} name="Doctor · 4:3" motion="Static" className="xl:col-span-4"><DoctorCheckup /></FxTile>
            <FxTile n={58} name="Vitals ranges" motion="Overlapping action" className="xl:col-span-4"><VitalsPanel /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={59} name="Empty · first workout" motion="Squash & stretch"><EmptyWorkouts /></FxTile>
              <FxTile n={60} name="Skeleton · syncing" motion="Static"><SyncSkeleton /></FxTile>
            </div>
            <FxTile n={61} name="Offline · saved" motion="Static" className="xl:col-span-4"><OfflineWorkout /></FxTile>
            <FxTile n={62} name="Year recap · 3:4" motion="Slow in / out" className="xl:col-span-4"><YearRecap /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
