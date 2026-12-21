"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { EDUCATION_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  ContinueList,
  CourseBook,
  CourseHero,
  CoursePricing,
  SubjectMosaic,
  SyllabusAccordion,
  TiltPoster,
  VideoLesson,
} from "@/components/application/education/edu-courses";
import {
  CodeChallenge,
  Flashcard,
  QuizCard,
  ReadingNotes,
  SentenceBuilder,
  SpeakingDrill,
  StepSolver,
  VirtualLab,
} from "@/components/application/education/edu-practice";
import {
  BadgeShelf,
  Certificate,
  FocusTimer,
  GoalRings,
  LearningPath,
  LevelUp,
  SkillRadar,
  StreakFlame,
} from "@/components/application/education/edu-progress";
import {
  AiTutor,
  AlumniOutcome,
  LiveClass,
  OpenDayTicket,
  StudyGroup,
  Timetable,
  TutorProfile,
} from "@/components/application/education/edu-campus";

const SECTION_IDS = EDUCATION_NAV.map((item) => item.id);

export default function EducationPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Education" title="31 education cards you can reuse">
          Courses, practice, progress and people. Most cards are interactive: flip, solve, tear, record, run tests, walk a path. Each caption names the Disney principle behind its motion.
        </FxHeader>

        <FxSection id="edu-courses" range="01–08" title="Courses" note="How a course is sold and navigated. A course hero. A book that opens. A poster that leans toward you. A video with chapters. A price that drops into place. A syllabus, a résumé list and a subject grid.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={1} name="Course hero · 16:9" motion="Staging" className="md:col-span-2 xl:col-span-8"><CourseHero /></FxTile>
            <FxTile n={3} name="Tilt poster · 3:4 · move the cursor" motion="Solid drawing" className="xl:col-span-4"><TiltPoster /></FxTile>
            <FxTile n={2} name="Hardcover · hover to open" motion="Arcs · 3D" className="xl:col-span-5"><CourseBook /></FxTile>
            <FxTile n={4} name="Video lesson · 16:9 · chapters" motion="Timing" className="xl:col-span-7"><VideoLesson /></FxTile>
            <FxTile n={5} name="Pricing · toggle period" motion="Squash & stretch" className="xl:col-span-4"><CoursePricing /></FxTile>
            <FxTile n={6} name="Syllabus accordion" motion="Follow-through" className="xl:col-span-4"><SyllabusAccordion /></FxTile>
            <div className="grid content-start gap-6 md:col-span-2 xl:col-span-4">
              <FxTile n={7} name="Continue learning" motion="Staggered timing"><ContinueList /></FxTile>
            </div>
            <FxTile n={8} name="Subject bento" motion="Anticipation" className="md:col-span-2 xl:col-span-12"><SubjectMosaic /></FxTile>
          </div>
        </FxSection>

        <FxSection id="edu-practice" range="09–16" title="Practice" note="The part that makes learning stick. Every card is interactive: flip, answer, step through, speak, read, pour, run and build.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={9} name="Flashcard · 3:2 · tap" motion="Anticipation · 3D" className="xl:col-span-4"><Flashcard /></FxTile>
            <FxTile n={10} name="Quiz · pick an answer" motion="Squash & exaggeration" className="xl:col-span-4"><QuizCard /></FxTile>
            <FxTile n={12} name="Speaking drill · 1:1" motion="Secondary action" className="xl:col-span-4"><SpeakingDrill /></FxTile>
            <FxTile n={11} name="Step solver" motion="Pose to pose" className="xl:col-span-3"><StepSolver /></FxTile>
            <FxTile n={13} name="Reading notes" motion="Overlapping action" className="xl:col-span-5"><ReadingNotes /></FxTile>
            <FxTile n={14} name="Virtual lab · add drops" motion="Squash on impact" className="xl:col-span-4"><VirtualLab /></FxTile>
            <FxTile n={15} name="Code challenge · run" motion="Staggered timing" className="xl:col-span-7"><CodeChallenge /></FxTile>
            <FxTile n={16} name="Sentence builder" motion="Squash & stretch" className="xl:col-span-5"><SentenceBuilder /></FxTile>
          </div>
        </FxSection>

        <FxSection id="edu-progress" range="17–24" title="Progress" note="Motivation is a design problem. Streaks, levels, paths, badges, progress rings, a radar chart, a timer and a certificate. Each has a different reward shape.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={17} name="Streak · 1:1" motion="Secondary action" className="xl:col-span-3"><StreakFlame /></FxTile>
            <FxTile n={18} name="Level up" motion="Exaggeration" className="xl:col-span-4"><LevelUp /></FxTile>
            <FxTile n={19} name="Learning path · click a stop" motion="Arcs" className="xl:col-span-5"><LearningPath /></FxTile>
            <FxTile n={20} name="Badge shelf · wide" motion="Squash on landing" className="md:col-span-2 xl:col-span-7"><BadgeShelf /></FxTile>
            <FxTile n={21} name="Goal rings" motion="Slow in / out" className="xl:col-span-5"><GoalRings /></FxTile>
            <FxTile n={22} name="Skill radar" motion="Follow-through" className="xl:col-span-4"><SkillRadar /></FxTile>
            <FxTile n={23} name="Focus timer · live" motion="Squash & stretch" className="xl:col-span-3"><FocusTimer /></FxTile>
            <FxTile n={24} name="Certificate · A-series" motion="Follow-through" className="md:col-span-2 xl:col-span-5"><Certificate /></FxTile>
          </div>
        </FxSection>

        <FxSection id="edu-people" range="25–31" title="People and campus" note="Learning is social. A live class. A tutor you can book. A study group chat. An AI tutor. A ticket you tear. A day's timetable. The outcome that makes it worth it.">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-12">
            <FxTile n={25} name="Live class · 9:16" motion="Secondary action · arcs" className="xl:col-span-4"><LiveClass /></FxTile>
            <div className="grid content-start gap-6 xl:col-span-8 xl:grid-cols-2">
              <FxTile n={26} name="Tutor profile · pick a slot" motion="Squash & stretch" className="xl:col-span-2"><TutorProfile /></FxTile>
              <FxTile n={27} name="Study group" motion="Overlapping action"><StudyGroup /></FxTile>
              <FxTile n={28} name="AI tutor" motion="Timing"><AiTutor /></FxTile>
            </div>
            <FxTile n={29} name="Open-day ticket · tear the stub" motion="Anticipation · follow-through" className="xl:col-span-5"><OpenDayTicket /></FxTile>
            <FxTile n={30} name="Timetable" motion="Timing" className="xl:col-span-7"><Timetable /></FxTile>
            <FxTile n={31} name="Alumni outcomes · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><AlumniOutcome /></FxTile>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
