import type { ComponentType } from "react";
import { CHAPTERS, GUIDE_NAV } from "@/components/application/guide/guide-content";
import { RiBankCardLine } from "@/components/foundations/icons/remix/RiBankCardLine";
import { RiBarChartBoxLine } from "@/components/foundations/icons/remix/RiBarChartBoxLine";
import { RiCalendarEventLine } from "@/components/foundations/icons/remix/RiCalendarEventLine";
import { RiCameraLensLine } from "@/components/foundations/icons/remix/RiCameraLensLine";
import { RiChatAiLine } from "@/components/foundations/icons/remix/RiChatAiLine";
import { RiChat3Line } from "@/components/foundations/icons/remix/RiChat3Line";
import { RiClapperboardLine } from "@/components/foundations/icons/remix/RiClapperboardLine";
import { RiFileList2Line } from "@/components/foundations/icons/remix/RiFileList2Line";
import { RiFilmLine } from "@/components/foundations/icons/remix/RiFilmLine";
import { RiGraduationCapLine } from "@/components/foundations/icons/remix/RiGraduationCapLine";
import { RiLayoutGridLine } from "@/components/foundations/icons/remix/RiLayoutGridLine";
import { RiMap2Line } from "@/components/foundations/icons/remix/RiMap2Line";
import { RiMegaphoneLine } from "@/components/foundations/icons/remix/RiMegaphoneLine";
import { RiHeartPulseLine } from "@/components/foundations/icons/remix/RiHeartPulseLine";
import { RiMusic2Line } from "@/components/foundations/icons/remix/RiMusic2Line";
import { RiNewspaperLine } from "@/components/foundations/icons/remix/RiNewspaperLine";
import { RiPlantLine } from "@/components/foundations/icons/remix/RiPlantLine";
import { RiNotification3Line } from "@/components/foundations/icons/remix/RiNotification3Line";
import { RiToolsLine } from "@/components/foundations/icons/remix/RiToolsLine";
import { RiRestaurantLine } from "@/components/foundations/icons/remix/RiRestaurantLine";
import { RiPlaneLine } from "@/components/foundations/icons/remix/RiPlaneLine";
import { RiShoppingBagLine } from "@/components/foundations/icons/remix/RiShoppingBagLine";
import { RiTeamLine } from "@/components/foundations/icons/remix/RiTeamLine";

export type GalleryStatus = "shipped" | "in-progress" | "planned";

/**
 * What `count` is counting. Every category but one counts cards; the card lab
 * counts its own sections. Without this field the index footer added sections
 * to cards and the total meant nothing.
 */
export type GalleryUnit = "cards" | "sections";

export type GalleryCategory = {
  id: string;
  label: string;
  /** One sentence describing which cards the category will hold. */
  blurb: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  status: GalleryStatus;
  /** Route that already hosts the cards, if the category exists. */
  href?: string;
  /** How many units the category holds today, and the target. */
  count?: number;
  target?: number;
  /** Defaults to `cards`. */
  unit?: GalleryUnit;
  /** Held above the alphabetical list, in the rail and on the home page. */
  pinned?: boolean;
};

/**
 * The catalogue of card families the gallery will cover. `status` drives both
 * the sidebar badge and the index page, so shipping a category is a one-line
 * change here plus its page.
 *
 * Shopping is the reference implementation: forty-eight cards in seven
 * families, numbered straight through, all real components on semantic tokens.
 */
export const CATEGORIES: GalleryCategory[] = [
  {
    id: "shopping",
    label: "Shopping",
    blurb: "Product tiles, bundles, deals, pre-orders, comparison and reviews.",
    icon: RiShoppingBagLine,
    status: "shipped",
    href: "/shopping",
    /* Seven families, numbered 01–48 on the page. */
    count: 48,
    target: 48,
  },
  {
    id: "crm",
    label: "CRM",
    blurb: "Contacts, deals, pipelines, calls, tasks and customer stories.",
    icon: RiTeamLine,
    status: "shipped",
    href: "/crm",
    count: 27,
    target: 27,
  },
  {
    id: "education",
    label: "Education",
    blurb: "Courses, quizzes, flashcards, streaks, tutors, certificates and campus life.",
    icon: RiGraduationCapLine,
    status: "shipped",
    href: "/education",
    count: 31,
    target: 31,
  },
  {
    id: "entertainment",
    label: "Entertainment",
    blurb: "Films, series, music, podcasts, games, streams, concerts and live events.",
    icon: RiClapperboardLine,
    status: "shipped",
    href: "/entertainment",
    count: 35,
    target: 35,
  },
  {
    id: "food",
    label: "Food & Drink",
    blurb: "Menus, dishes, coffee, cocktails, ordering, delivery, recipes and the home kitchen.",
    icon: RiRestaurantLine,
    status: "shipped",
    href: "/food",
    count: 54,
    target: 54,
  },
  {
    id: "dashboard",
    label: "Dashboard",
    blurb: "KPIs, eighteen chart grammars, live operations, teams, growth, heroes and every edge state.",
    icon: RiBarChartBoxLine,
    status: "shipped",
    href: "/dashboards",
    count: 109,
    target: 109,
  },
  {
    id: "ai",
    label: "AI and agents",
    blurb: "Prompt cards, streaming answers, tool calls, model pickers.",
    icon: RiChatAiLine,
    status: "planned",
    /* The largest surface in the catalogue, and it should read that way.
     * Eight families — prompting, conversation, tools, agent runs, models and
     * settings, knowledge, evals and guardrails, cost and latency — at the
     * sixteen-odd cards a family that Finance runs. Nothing shipped is this
     * wide: Finance stops at 114, so the leader has to clear it visibly. */
    target: 132,
  },
  {
    id: "finance",
    label: "Finance",
    blurb: "Balances, payments, cards, investing, budgets, business and security.",
    icon: RiBankCardLine,
    status: "shipped",
    href: "/finance",
    count: 114,
    target: 114,
  },
  {
    id: "health",
    label: "Health & Fitness",
    blurb: "Workouts, activity, heart rate, nutrition, sleep, mindfulness, coaching and the gym.",
    icon: RiHeartPulseLine,
    status: "shipped",
    href: "/health",
    count: 62,
    target: 62,
  },
  {
    id: "lifestyle",
    label: "Lifestyle",
    blurb: "Home, interiors, travel, weekends, style, self-care, hobbies and small daily rituals.",
    icon: RiPlantLine,
    status: "shipped",
    href: "/lifestyle",
    count: 59,
    target: 59,
  },
  {
    id: "travel",
    label: "Travel & Transport",
    blurb: "Flights, airports, stays, destinations, trains, ferries, cars, EVs, trip tools and offline edges.",
    icon: RiPlaneLine,
    status: "shipped",
    href: "/travel",
    count: 48,
    target: 48,
  },
  {
    id: "music",
    label: "Music & Audio",
    blurb: "Artists, tours, tickets, studio tools, practice, podcasts, headphones, speakers and players.",
    icon: RiMusic2Line,
    status: "shipped",
    href: "/music",
    count: 37,
    target: 37,
  },
  {
    id: "photo",
    label: "Photo & Video",
    blurb: "Capture, editing, colour, timelines, sharing, clients, prints, gear, libraries and upload edges.",
    icon: RiCameraLensLine,
    status: "shipped",
    href: "/photo",
    count: 39,
    target: 39,
  },
  {
    id: "maps",
    label: "Maps & Navigation",
    blurb: "Routes, turn-by-turn, places, transit, parking, EV charging, sharing and offline edges.",
    icon: RiMap2Line,
    status: "shipped",
    href: "/maps",
    count: 21,
    target: 21,
  },
  {
    id: "news",
    label: "News",
    blurb: "Lead stories, live coverage, elections, sport, fact-checks, data, explainers, culture and reading states.",
    icon: RiNewspaperLine,
    status: "shipped",
    href: "/news",
    count: 40,
    target: 40,
  },
  {
    id: "productivity",
    label: "Productivity",
    blurb: "Tasks, boards, focus timers, calendars, docs, files, standups, workload and sync edges.",
    icon: RiLayoutGridLine,
    status: "shipped",
    href: "/productivity",
    count: 45,
    target: 45,
  },
  {
    id: "media",
    label: "Media",
    blurb: "Assets, galleries, playbacks, uploads, render jobs.",
    icon: RiFilmLine,
    status: "planned",
    /* Photo & Video already owns the viewing surface, so Media is the asset
     * side of it: libraries, uploads, renditions, jobs. Five families, and
     * deliberately under Photo & Video's 39 rather than beside it. */
    target: 30,
  },
  {
    id: "social",
    label: "Social",
    blurb: "Profiles, posts, reels, stories, DMs, reactions, live, creators, communities, events and feed edges.",
    icon: RiChat3Line,
    status: "shipped",
    href: "/social",
    count: 77,
    target: 77,
  },
  {
    id: "utilities",
    label: "Utilities",
    blurb: "Cleanup, battery, flashlight, finders, speed tests, VPN, passwords, scanners, converters, clocks, backup and the smart home.",
    icon: RiToolsLine,
    status: "shipped",
    href: "/utilities",
    count: 24,
    target: 24,
  },
  {
    id: "booking",
    label: "Booking",
    blurb: "Slots, calendars, itineraries, reservations, cancellations.",
    icon: RiCalendarEventLine,
    status: "planned",
    /* The narrowest of the five. Travel already does itineraries at 48 and
     * Maps does places at 21; what is left is the transaction — slots,
     * deposits, changes, waitlists, check-in. Four families. */
    target: 24,
  },
  {
    id: "marketing",
    label: "Marketing",
    blurb: "Campaigns, audiences, newsletters, attribution, A/B tests.",
    icon: RiMegaphoneLine,
    status: "planned",
    /* Second only to AI, and for the same reason CRM sits at 27 while Social
     * sits at 77: a tool that ships campaign, audience, email, creative, test
     * and attribution objects has a card per object. Six families. */
    target: 48,
  },
  {
    id: "system",
    label: "System",
    blurb: "Notifications, settings, permissions, billing, support.",
    icon: RiNotification3Line,
    status: "planned",
    /* Mid-sized: settings, permissions, billing, support and updates are card
     * lists in themselves, but each is shallow — nothing here needs twenty
     * variants the way Finance does. */
    target: 34,
  },
  {
    id: "fundamentals",
    label: "Fundamentals",
    blurb: "An interactive guide to card UI: 26 chapters, a live stage, and Disney's twelve at card scale.",
    icon: RiFileList2Line,
    status: "shipped",
    href: "/cards",
    /* Chapters, not cards: `unit` keeps the index from adding them to the
     * card total. */
    count: CHAPTERS.length,
    target: CHAPTERS.length,
    unit: "sections",
    pinned: true,
  },
];

const byLabel = (a: GalleryCategory, b: GalleryCategory) => a.label.localeCompare(b.label, "en");

/** Pinned entries, in declaration order. */
export const PINNED_CATEGORIES = CATEGORIES.filter((category) => category.pinned);

/** Shipped, unpinned categories, A to Z — the order of the rail and the home page. */
export const SHIPPED_A_Z = CATEGORIES.filter(
  (category) => category.status === "shipped" && !category.pinned,
).sort(byLabel);

/** Queued categories, A to Z. */
export const PLANNED_A_Z = CATEGORIES.filter((category) => category.status !== "shipped").sort(byLabel);

/**
 * Where the header's outward links point.
 *
 * The affiliate URL is read from the environment so the link can be swapped
 * without a code change; the fallback is the owner's affiliate link. The
 * GitHub repository opens once every category ships, so the button renders
 * as disabled until the variable is set.
 */
export const GITHUB_URL = process.env.NEXT_PUBLIC_GITHUB_URL?.trim() || "https://github.com/setproduct/boardui-cards";
export const BOARDUI_PRO_URL =
  process.env.NEXT_PUBLIC_BOARDUI_AFFILIATE_URL?.trim() || "https://boardui.com/?via=setproduct";

/**
 * One entry of the rail's second level. `group` is what keeps nineteen anchors
 * from reading as one wall: Shopping has two sets of cards for different
 * reasons, so the rail says which is which.
 */
export type SubNavItem = { id: string; label: string; group?: string };

/** The Shopping page's seven families, numbered straight through 01–48. */
export const SHOPPING_NAV: SubNavItem[] = [
  { id: "shop-campaign", label: "Campaign" },
  { id: "shop-photo", label: "The photo" },
  { id: "shop-specs", label: "The numbers" },
  { id: "shop-price", label: "The price" },
  { id: "shop-stories", label: "Words and people" },
  { id: "shop-rails", label: "Density" },
  { id: "shop-controls", label: "Controls and edges" },
];

/** The card guide's chapters, grouped by part, which are its second level. */
export const LAB_SECTIONS: SubNavItem[] = GUIDE_NAV;

/** The CRM page's four families. */
export const CRM_NAV: SubNavItem[] = [
  { id: "crm-people", label: "People" },
  { id: "crm-deals", label: "Deals and accounts" },
  { id: "crm-metrics", label: "Numbers" },
  { id: "crm-comms", label: "Conversations" },
];

/** The Education page's four families. */
export const EDUCATION_NAV: SubNavItem[] = [
  { id: "edu-courses", label: "Courses" },
  { id: "edu-practice", label: "Practice" },
  { id: "edu-progress", label: "Progress" },
  { id: "edu-people", label: "People and campus" },
];

/** The Entertainment page's four families. */
export const ENTERTAINMENT_NAV: SubNavItem[] = [
  { id: "ent-screen", label: "Film and series" },
  { id: "ent-sound", label: "Music and audio" },
  { id: "ent-play", label: "Games and streams" },
  { id: "ent-live", label: "Live and events" },
];

/** The Food & Drink page's four families, numbered 01–54. */
export const FOOD_NAV: SubNavItem[] = [
  { id: "food-menu", label: "Menu and dishes" },
  { id: "food-drinks", label: "Coffee, bar and drinks" },
  { id: "food-order", label: "Ordering and delivery" },
  { id: "food-kitchen", label: "Recipes and the kitchen" },
];

/** The Finance page's six families, numbered 01–114. */
export const FINANCE_NAV: SubNavItem[] = [
  { id: "fin-accounts", label: "Accounts and saving" },
  { id: "fin-payments", label: "Payments" },
  { id: "fin-cards", label: "Cards and credit" },
  { id: "fin-invest", label: "Investing" },
  { id: "fin-budget", label: "Budgeting" },
  { id: "fin-business", label: "Business and security" },
];

/** The Health & Fitness page's four families, numbered 01–62. */
export const HEALTH_NAV: SubNavItem[] = [
  { id: "hl-training", label: "Training" },
  { id: "hl-activity", label: "Activity and body" },
  { id: "hl-fuel", label: "Fuel, sleep and mind" },
  { id: "hl-people", label: "Coaching, care and edges" },
];

/** The Lifestyle page's four families, numbered 01–59. */
export const LIFESTYLE_NAV: SubNavItem[] = [
  { id: "lf-home", label: "Home and interiors" },
  { id: "lf-travel", label: "Travel and weekends" },
  { id: "lf-style", label: "Style and self-care" },
  { id: "lf-rituals", label: "Rituals and edges" },
];

/** The Travel & Transportation page's four families, numbered 01–48. */
export const TRAVEL_NAV: SubNavItem[] = [
  { id: "tr-flights", label: "Flights and airports" },
  { id: "tr-stays", label: "Stays and destinations" },
  { id: "tr-ground", label: "Rail, road and sea" },
  { id: "tr-tools", label: "Trip tools and edges" },
];

/** The Music & Audio page's three families, numbered 01–37. */
export const MUSIC_NAV: SubNavItem[] = [
  { id: "mu-stage", label: "Stage and artists" },
  { id: "mu-studio", label: "Studio and practice" },
  { id: "mu-listen", label: "Listening and edges" },
];

/** The Photo & Video page's four families, numbered 01–39. */
export const PRODUCTIVITY_NAV: SubNavItem[] = [
  { id: "pr-tasks", label: "Tasks and projects" },
  { id: "pr-time", label: "Time and focus" },
  { id: "pr-docs", label: "Notes and docs" },
  { id: "pr-team", label: "Team and edges" },
];

export const PHOTO_NAV: SubNavItem[] = [
  { id: "pv-capture", label: "Capture" },
  { id: "pv-edit", label: "Edit and grade" },
  { id: "pv-share", label: "Share and clients" },
  { id: "pv-library", label: "Library, gear and edges" },
];

/** The Maps & Navigation page's three families, numbered 01–21. */
export const MAPS_NAV: SubNavItem[] = [
  { id: "mp-route", label: "Routes and guidance" },
  { id: "mp-places", label: "Places and discovery" },
  { id: "mp-move", label: "Mobility and edges" },
];

/** The News page's four families, numbered 01–40. */
export const NEWS_NAV: SubNavItem[] = [
  { id: "nw-front", label: "Front page" },
  { id: "nw-live", label: "Live and breaking" },
  { id: "nw-context", label: "Data and context" },
  { id: "nw-culture", label: "Culture and edges" },
];

/** The Social page's five families, numbered 01–77. */
export const SOCIAL_NAV: SubNavItem[] = [
  { id: "sc-people", label: "Profiles and people" },
  { id: "sc-feed", label: "Posts and feed" },
  { id: "sc-chat", label: "Messages and reactions" },
  { id: "sc-creators", label: "Stories, live and creators" },
  { id: "sc-community", label: "Communities and edges" },
];

/** The Dashboard page's six families, numbered 01–109. */
export const DASHBOARD_NAV: SubNavItem[] = [
  { id: "db-kpi", label: "KPIs and numbers" },
  { id: "db-charts", label: "Charts" },
  { id: "db-ops", label: "Operations and live" },
  { id: "db-team", label: "Teams, sales and goals" },
  { id: "db-growth", label: "Marketing and growth" },
  { id: "db-edges", label: "Heroes and edge states" },
];

/** The Utilities page's three families, numbered 01–24. */
export const UTILITIES_NAV: SubNavItem[] = [
  { id: "ut-device", label: "Device care" },
  { id: "ut-network", label: "Network and security" },
  { id: "ut-home", label: "Tools and the home" },
];

/** Second-level nav for a shipped category, if it exposes one. */
export function formatsFor(categoryId: string | undefined): SubNavItem[] {
  if (categoryId === "shopping") return SHOPPING_NAV;
  if (categoryId === "crm") return CRM_NAV;
  if (categoryId === "education") return EDUCATION_NAV;
  if (categoryId === "entertainment") return ENTERTAINMENT_NAV;
  if (categoryId === "food") return FOOD_NAV;
  if (categoryId === "finance") return FINANCE_NAV;
  if (categoryId === "health") return HEALTH_NAV;
  if (categoryId === "lifestyle") return LIFESTYLE_NAV;
  if (categoryId === "travel") return TRAVEL_NAV;
  if (categoryId === "music") return MUSIC_NAV;
  if (categoryId === "photo") return PHOTO_NAV;
  if (categoryId === "productivity") return PRODUCTIVITY_NAV;
  if (categoryId === "maps") return MAPS_NAV;
  if (categoryId === "news") return NEWS_NAV;
  if (categoryId === "social") return SOCIAL_NAV;
  if (categoryId === "utilities") return UTILITIES_NAV;
  if (categoryId === "dashboard") return DASHBOARD_NAV;
  if (categoryId === "fundamentals") return LAB_SECTIONS;
  return [];
}

/** Categories that already have a page, in nav order. */
export const SHIPPED_CATEGORIES = CATEGORIES.filter((category) => category.status === "shipped");

/** The nav key of the page at the current pathname. */
export function categoryForPath(pathname: string): GalleryCategory | undefined {
  return SHIPPED_CATEGORIES.find(
    (category) => category.href && (pathname === category.href || pathname.startsWith(`${category.href}/`)),
  );
}

/**
 * Total cards shipped, for the sidebar footer and the index headline.
 *
 * One unit means one numbered design, not one rendered instance: a shelf format
 * that shows six of the same card is still one card. Sections are excluded —
 * the lab reports nine sections, and adding nine to a card count made the
 * headline a number that meant two things at once. The section count travels
 * separately as `SHIPPED_SECTIONS`.
 */
export const SHIPPED_FORMATS = SHIPPED_CATEGORIES.filter(
  (category) => (category.unit ?? "cards") === "cards",
).reduce((sum, category) => sum + (category.count ?? 0), 0);

/** Sections in the card lab, which are not cards. */
export const SHIPPED_SECTIONS = SHIPPED_CATEGORIES.filter(
  (category) => category.unit === "sections",
).reduce((sum, category) => sum + (category.count ?? 0), 0);

/**
 * The queued count is only the categories that have no page yet. Summing every
 * target would count the ten ecommerce formats twice — once as shipped, once as
 * planned — and the index would claim a hundred cards are coming when ninety
 * are.
 */
export const PLANNED_FORMATS = CATEGORIES.filter((category) => category.status !== "shipped").reduce(
  (sum, category) => sum + (category.target ?? 0),
  0,
);

/**
 * The whole set once every category ships. Cards only — the lab's target is a
 * section count, and the index footer would otherwise promise nine extra cards
 * that will never exist.
 */
export const TOTAL_FORMATS = CATEGORIES.filter(
  (category) => (category.unit ?? "cards") === "cards",
).reduce((sum, category) => sum + (category.target ?? 0), 0);
