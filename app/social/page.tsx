"use client";

import { GalleryShell } from "@/components/application/gallery/gallery-shell";
import { useActiveSection } from "@/components/application/gallery/gallery-nav";
import { SOCIAL_NAV } from "@/components/application/gallery/site-config";
import { FxHeader, FxSection, FxTile } from "@/components/application/gallery/fx-kit";
import {
  AudienceStats,
  BadgeShelf,
  CreatorPortrait,
  FlipIdCard,
  FriendRequest,
  LinkInBio,
  MoodStatus,
  MutualFriends,
  PeopleNearby,
  PolaroidProfile,
  ProfileCompletion,
  ProfileHero,
  ProfileRow,
  SayHi,
  SuggestedRail,
  TopFans,
} from "@/components/application/social/sc-people";
import {
  BeforeAfter,
  CarouselPost,
  LinkPreviewPost,
  LocationPost,
  MasonryBoard,
  MemoryPost,
  NewPostsPill,
  PanoramaPost,
  PhotoPost,
  PinnedPost,
  PollPost,
  QuoteRepost,
  ReelPost,
  TaggedPhoto,
  TextPost,
  ThreadCard,
} from "@/components/application/social/sc-feed";
import {
  CommentsCard,
  DirectMessage,
  GroupChat,
  InboxList,
  IncomingCall,
  MentionComposer,
  NotificationStack,
  PhotoMessage,
  QuickReplies,
  ReactionBar,
  ReactionPicker,
  ReadReceipts,
  SendFailed,
  StoryReply,
  VoiceNote,
} from "@/components/application/social/sc-chat";
import {
  AudioRoom,
  CollabInvite,
  CreatorAnalytics,
  CreatorStudio,
  LensPicker,
  LiveStream,
  Milestone,
  ShoppablePost,
  StoriesTray,
  StoryHighlights,
  StoryViewer,
  SubscriptionTiers,
  TipJar,
  TrendingSounds,
  YearWrapped,
} from "@/components/application/social/sc-creators";
import {
  BirthdayReminder,
  BookClubEvent,
  CaughtUp,
  CommunityHero,
  EmptyFeed,
  EventInvite,
  ForumThread,
  GroupMembers,
  HashtagPage,
  OfflineFeed,
  PrivacySettings,
  ReportFlow,
  RunLeaderboard,
  SensitiveContent,
  SkeletonPost,
} from "@/components/application/social/sc-community";

const SECTION_IDS = SOCIAL_NAV.map((item) => item.id);
const GRID = "grid gap-6 md:grid-cols-2 xl:grid-cols-12";
const COL = "grid content-start gap-6";

export default function SocialPage() {
  const active = useActiveSection(SECTION_IDS);
  return (
    <GalleryShell activeFormat={active}>
      <div className="fx-page mx-auto max-w-[88rem] px-4 sm:px-6">
        <FxHeader eyebrow="Social" title="77 social cards: people answering people">
          Profiles, posts, reels, stories, messages, live rooms, creators and communities, plus the edge states. Photos are warm and candid. Motion works like a conversation: a heart squashes, a bubble lands from the side it was sent from, a story ring keeps turning out of sight. Every caption names its Disney principle.
        </FxHeader>

        <FxSection id="sc-people" range="01–16" title="Profiles and people" note="Who someone is, at every size. A full profile header. A creator portrait. A single-row summary. A rail of suggestions. A flip card with a QR code on the back. Small moments of connecting.">
          <div className={GRID}>
            <FxTile n={1} name="Profile header · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><ProfileHero /></FxTile>
            <FxTile n={2} name="Creator portrait · 4:5" motion="Appeal" className="xl:col-span-4"><CreatorPortrait /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={3} name="Profile row" motion="Squash & stretch"><ProfileRow /></FxTile>
              <FxTile n={9} name="Status and mood" motion="Secondary action"><MoodStatus /></FxTile>
              <FxTile n={10} name="New connection · wave" motion="Follow-through"><SayHi /></FxTile>
            </div>
            <FxTile n={6} name="Flip ID · 3:4 · tap QR" motion="Follow-through" className="xl:col-span-4"><FlipIdCard /></FxTile>
            <FxTile n={4} name="Suggested rail · dismiss" motion="Anticipation" className="md:col-span-2 xl:col-span-8"><SuggestedRail /></FxTile>
            <FxTile n={7} name="Audience · 1:1" motion="Slow in / out" className="xl:col-span-4"><AudienceStats /></FxTile>
            <FxTile n={5} name="Mutual friends · 16:9" motion="Arcs" className="xl:col-span-4"><MutualFriends /></FxTile>
            <FxTile n={8} name="Link in bio" motion="Overlapping action" className="xl:col-span-4"><LinkInBio /></FxTile>
            <FxTile n={11} name="Polaroid · hover" motion="Appeal" className="xl:col-span-4"><PolaroidProfile /></FxTile>
            <FxTile n={12} name="Top fans · podium" motion="Staging" className="xl:col-span-4"><TopFans /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={13} name="Profile completion" motion="Slow in / out"><ProfileCompletion /></FxTile>
              <FxTile n={14} name="Badges" motion="Squash & stretch"><BadgeShelf /></FxTile>
            </div>
            <FxTile n={15} name="Friend request · accept" motion="Anticipation" className="xl:col-span-6"><FriendRequest /></FxTile>
            <FxTile n={16} name="People nearby · radar" motion="Timing" className="xl:col-span-6"><PeopleNearby /></FxTile>
          </div>
        </FxSection>

        <FxSection id="sc-feed" range="17–32" title="Posts and feed" note="Every post format: photo, carousel, text, thread, poll, reel, place, tags, panorama, before and after, masonry board, quote, link and memory. Plus the pill that shows more content.">
          <div className={GRID}>
            <FxTile n={17} name="Photo post · 4:5 · double-tap" motion="Exaggeration" className="xl:col-span-4"><PhotoPost /></FxTile>
            <FxTile n={18} name="Carousel · 1:1" motion="Squash & stretch" className="xl:col-span-4"><CarouselPost /></FxTile>
            <FxTile n={22} name="Reel · 9:16" motion="Secondary action" className="xl:col-span-4"><ReelPost /></FxTile>
            <FxTile n={25} name="Panorama · 21:9" motion="Slow in / out" className="md:col-span-2 xl:col-span-12"><PanoramaPost /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={19} name="Text post" motion="Arcs"><TextPost /></FxTile>
              <FxTile n={27} name="Pinned · horizontal" motion="Follow-through"><PinnedPost /></FxTile>
            </div>
            <FxTile n={20} name="Thread" motion="Follow-through" className="xl:col-span-4"><ThreadCard /></FxTile>
            <FxTile n={21} name="Poll · vote" motion="Follow-through" className="xl:col-span-4"><PollPost /></FxTile>
            <FxTile n={23} name="Location · 3:2" motion="Squash & stretch" className="xl:col-span-4"><LocationPost /></FxTile>
            <FxTile n={24} name="Tagged photo · 4:5" motion="Staging" className="xl:col-span-4"><TaggedPhoto /></FxTile>
            <FxTile n={26} name="Before / after · drag" motion="Pose to pose" className="xl:col-span-4"><BeforeAfter /></FxTile>
            <FxTile n={28} name="Masonry board" motion="Overlapping action" className="md:col-span-2 xl:col-span-6"><MasonryBoard /></FxTile>
            <div className={`${COL} xl:col-span-6`}>
              <FxTile n={29} name="Quote post" motion="Staging"><QuoteRepost /></FxTile>
              <FxTile n={30} name="New posts pill" motion="Anticipation"><NewPostsPill /></FxTile>
            </div>
            <FxTile n={31} name="Link preview · 1.91:1" motion="Anticipation" className="xl:col-span-6"><LinkPreviewPost /></FxTile>
            <FxTile n={32} name="Memory · on this day" motion="Arcs" className="xl:col-span-6"><MemoryPost /></FxTile>
          </div>
        </FxSection>

        <FxSection id="sc-chat" range="33–47" title="Messages and reactions" note="Where people reply. Message bubbles sit on the sender's side. Typing dots move in a wave. Read receipts change state. A call rings. A failed send says so. A reaction tray opens under your thumb.">
          <div className={GRID}>
            <FxTile n={33} name="Direct message · send" motion="Squash & stretch" className="xl:col-span-5"><DirectMessage /></FxTile>
            <FxTile n={34} name="Inbox" motion="Overlapping action" className="xl:col-span-4"><InboxList /></FxTile>
            <FxTile n={45} name="Incoming call · 9:16" motion="Secondary action" className="xl:col-span-3"><IncomingCall /></FxTile>
            <FxTile n={35} name="Reaction picker" motion="Arcs" className="xl:col-span-4"><ReactionPicker /></FxTile>
            <FxTile n={36} name="Comments · reply" motion="Follow-through" className="xl:col-span-4"><CommentsCard /></FxTile>
            <FxTile n={37} name="Notification stack · fan" motion="Overlapping action" className="xl:col-span-4"><NotificationStack /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={38} name="Voice note · play" motion="Timing"><VoiceNote /></FxTile>
              <FxTile n={46} name="Reaction bar" motion="Squash & stretch"><ReactionBar /></FxTile>
            </div>
            <FxTile n={39} name="Read receipts" motion="Pose to pose" className="xl:col-span-4"><ReadReceipts /></FxTile>
            <FxTile n={40} name="Group chat" motion="Staging" className="xl:col-span-4"><GroupChat /></FxTile>
            <FxTile n={41} name="@ mention composer" motion="Pose to pose" className="xl:col-span-4"><MentionComposer /></FxTile>
            <FxTile n={42} name="Failed to send · retry" motion="Anticipation" className="xl:col-span-4"><SendFailed /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={43} name="Photo message · tap" motion="Slow in / out"><PhotoMessage /></FxTile>
            </div>
            <FxTile n={44} name="Quick replies" motion="Overlapping action" className="xl:col-span-6"><QuickReplies /></FxTile>
            <FxTile n={47} name="Story reply" motion="Squash & stretch" className="xl:col-span-6"><StoryReply /></FxTile>
          </div>
        </FxSection>

        <FxSection id="sc-creators" range="48–62" title="Stories, live and creators" note="Formats that move. Story rings that turn until seen. Segments that fill like a clock. Hearts that rise in arcs. A coin that drops into a jar. A live speaker card. Plus the business side of being a creator.">
          <div className={GRID}>
            <FxTile n={48} name="Stories tray · tap" motion="Secondary action" className="md:col-span-2 xl:col-span-12"><StoriesTray /></FxTile>
            <FxTile n={49} name="Story viewer · 9:16" motion="Timing" className="xl:col-span-4"><StoryViewer /></FxTile>
            <FxTile n={50} name="Live stream · 16:9" motion="Arcs" className="md:col-span-2 xl:col-span-8"><LiveStream /></FxTile>
            <FxTile n={51} name="Creator analytics" motion="Follow-through" className="xl:col-span-4"><CreatorAnalytics /></FxTile>
            <FxTile n={52} name="Milestone · 1:1" motion="Exaggeration" className="xl:col-span-4"><Milestone /></FxTile>
            <FxTile n={53} name="Tip jar · send" motion="Squash & stretch" className="xl:col-span-4"><TipJar /></FxTile>
            <FxTile n={54} name="Subscription tiers" motion="Staging" className="md:col-span-2 xl:col-span-8"><SubscriptionTiers /></FxTile>
            <FxTile n={55} name="Collab invite" motion="Arcs" className="xl:col-span-4"><CollabInvite /></FxTile>
            <FxTile n={56} name="Shoppable · 1:1" motion="Secondary action" className="xl:col-span-4"><ShoppablePost /></FxTile>
            <FxTile n={57} name="AR lenses · 9:16" motion="Squash & stretch" className="xl:col-span-4"><LensPicker /></FxTile>
            <FxTile n={62} name="Year wrapped · 9:16" motion="Exaggeration" className="xl:col-span-4"><YearWrapped /></FxTile>
            <FxTile n={58} name="Audio room" motion="Secondary action" className="xl:col-span-6"><AudioRoom /></FxTile>
            <FxTile n={59} name="Recording · 3:2" motion="Timing" className="xl:col-span-6"><CreatorStudio /></FxTile>
            <FxTile n={60} name="Trending sounds" motion="Staging" className="xl:col-span-6"><TrendingSounds /></FxTile>
            <FxTile n={61} name="Story highlights" motion="Squash & stretch" className="xl:col-span-6"><StoryHighlights /></FxTile>
          </div>
        </FxSection>

        <FxSection id="sc-community" range="63–77" title="Communities, events and edges" note="Groups, forums, hashtags and shared activities. Then the states people skip: private, sensitive, reported, empty, loading, offline and caught up.">
          <div className={GRID}>
            <FxTile n={63} name="Community hero · 16:9" motion="Secondary action" className="md:col-span-2 xl:col-span-8"><CommunityHero /></FxTile>
            <FxTile n={64} name="Event invite · 4:3 · RSVP" motion="Pose to pose" className="xl:col-span-4"><EventInvite /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={65} name="Forum thread · vote" motion="Squash & stretch"><ForumThread /></FxTile>
              <FxTile n={69} name="Birthday · send" motion="Exaggeration"><BirthdayReminder /></FxTile>
            </div>
            <FxTile n={66} name="Hashtag page" motion="Slow in / out" className="xl:col-span-4"><HashtagPage /></FxTile>
            <FxTile n={67} name="Group members" motion="Staging" className="xl:col-span-4"><GroupMembers /></FxTile>
            <FxTile n={68} name="Run club · 3:1" motion="Follow-through" className="xl:col-span-6"><RunLeaderboard /></FxTile>
            <FxTile n={70} name="Privacy settings" motion="Squash & stretch" className="xl:col-span-6"><PrivacySettings /></FxTile>
            <FxTile n={71} name="Sensitive · 4:5" motion="Staging" className="xl:col-span-4"><SensitiveContent /></FxTile>
            <FxTile n={72} name="Report flow" motion="Pose to pose" className="xl:col-span-4"><ReportFlow /></FxTile>
            <div className={`${COL} xl:col-span-4`}>
              <FxTile n={73} name="Empty feed" motion="Secondary action"><EmptyFeed /></FxTile>
            </div>
            <FxTile n={77} name="Book club · split" motion="Anticipation" className="md:col-span-2 xl:col-span-6"><BookClubEvent /></FxTile>
            <div className={`${COL} xl:col-span-3`}>
              <FxTile n={74} name="Loading skeleton" motion="Static"><SkeletonPost /></FxTile>
            </div>
            <div className={`${COL} xl:col-span-3`}>
              <FxTile n={75} name="Offline · retry" motion="Squash & stretch"><OfflineFeed /></FxTile>
              <FxTile n={76} name="Caught up" motion="Squash & stretch"><CaughtUp /></FxTile>
            </div>
          </div>
        </FxSection>
      </div>
    </GalleryShell>
  );
}
