import type { Metadata } from "next";
import { CATEGORIES, SHIPPED_FORMATS } from "@/components/application/gallery/site-config";

/** The production host. Previews and *.vercel.app stay out of the index (proxy.ts). */
export const SITE_HOST = "card-ui.com";

/**
 * Absolute origin for canonical URLs, the sitemap and og:image.
 * Defaults to card-ui.com in production, so a preview or a missed env var
 * still points search engines at the real site.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.NODE_ENV === "development" ? "http://localhost:3000" : `https://${SITE_HOST}`)
).replace(/\/$/, "");

export const SITE_NAME = "BoardUI Cards";

/**
 * Search copy per category: the title says what the page is in the words
 * people search with ("<kind> card design", "UI examples"); the description
 * names the concrete cards. Kept apart from the on-page blurb, which is
 * written for people already on the site.
 */
const SEO: Record<string, { title: string; description: string }> = {
  shopping: {
    title: "Product Card Design Examples for Ecommerce",
    description:
      "48 ecommerce product card designs: product tiles, price and discount cards, bundles, reviews, sold-out and skeleton states. Open-source React + Tailwind.",
  },
  crm: {
    title: "CRM Card UI Design Examples",
    description:
      "27 CRM card designs: contact cards, deal and pipeline cards, call logs, tasks and account metrics. Open-source React + Tailwind components with dark mode.",
  },
  education: {
    title: "Education App Card Design Examples",
    description:
      "31 e-learning card designs: course cards, quizzes, flashcards, streaks, tutors and certificates. Open-source React + Tailwind, light and dark mode.",
  },
  entertainment: {
    title: "Entertainment & Streaming Card Design Examples",
    description:
      "35 media card designs for films, series, podcasts, games, streams and live events. Open-source React + Tailwind components with dark mode.",
  },
  food: {
    title: "Food & Restaurant App Card Design Examples",
    description:
      "54 food app card designs: menu and dish cards, coffee and cocktails, ordering, delivery tracking and recipes. Open-source React + Tailwind, light and dark.",
  },
  dashboard: {
    title: "Dashboard Card Design Examples: KPI & Chart Cards",
    description:
      "109 dashboard card designs: KPI and stat cards, 18 chart types, live operations, team goals, empty and error states. Open-source React + Tailwind.",
  },
  finance: {
    title: "Finance & Banking App Card Design Examples",
    description:
      "114 fintech card designs: balance and account cards, payments, credit cards, investing, budgets and security. Open-source React + Tailwind with dark mode.",
  },
  health: {
    title: "Health & Fitness App Card Design Examples",
    description:
      "62 fitness card designs: workouts, activity rings, heart rate, nutrition, sleep, mindfulness and coaching. Open-source React + Tailwind, light and dark.",
  },
  lifestyle: {
    title: "Lifestyle App Card Design Examples",
    description:
      "59 lifestyle card designs for home and interiors, weekends, style, self-care and daily rituals. Open-source React + Tailwind components with dark mode.",
  },
  travel: {
    title: "Travel App Card Design Examples: Flights, Hotels & Trips",
    description:
      "48 travel card designs: boarding passes, flight status, hotel and destination cards, trains, car rental and trip tools. Open-source React + Tailwind.",
  },
  music: {
    title: "Music App Card Design Examples",
    description:
      "37 music card designs: artist and album cards, tours, tickets, players, podcasts and studio tools. Open-source React + Tailwind, light and dark mode.",
  },
  photo: {
    title: "Photo & Video App Card Design Examples",
    description:
      "39 photo and video card designs: capture, editing and colour grading, timelines, client galleries, prints and gear. Open-source React + Tailwind.",
  },
  maps: {
    title: "Maps & Navigation Card Design Examples",
    description:
      "21 map card designs: routes, turn-by-turn, places, transit, parking and EV charging. Open-source React + Tailwind components with dark mode.",
  },
  news: {
    title: "News App Card Design Examples",
    description:
      "40 news card designs: lead stories, live coverage, elections, sport, fact-checks, data explainers and reading states. Open-source React + Tailwind.",
  },
  productivity: {
    title: "Productivity App Card Design Examples",
    description:
      "45 productivity card designs: task and kanban cards, focus timers, calendars, docs, standups and workload. Open-source React + Tailwind, light and dark.",
  },
  social: {
    title: "Social Media Card Design Examples",
    description:
      "77 social card designs: profile cards, posts, stories, reels, DMs, reactions, creators and communities. Open-source React + Tailwind with dark mode.",
  },
  utilities: {
    title: "Utility App Card Design Examples",
    description:
      "24 utility card designs: battery, cleanup, speed tests, VPN, passwords, scanners and smart home. Open-source React + Tailwind components.",
  },
  fundamentals: {
    title: "Card UI Design: The Complete Guide & Best Practices",
    description:
      "An interactive guide to card UI design in 26 chapters: anatomy, grids, sizes, states, actions, accessibility, tokens and motion, with live examples.",
  },
};

export const HOME_TITLE = `Card Design Inspiration: ${SHIPPED_FORMATS} UI Card Examples`;
export const HOME_DESCRIPTION = `Card design inspiration: ${SHIPPED_FORMATS} real UI card examples for ecommerce, dashboards, finance, fitness, travel and 12 more app kinds. Open-source React + Tailwind.`;

/** Full metadata for a category route, keyed by the id in site-config. */
/**
 * Keeps the <title> inside ~60 characters, the width search results show
 * before truncating. The brand suffix is added only when it fits; the brand
 * still reaches results through og:site_name and the WebSite schema.
 */
const TITLE_MAX = 60;
const TITLE_SUFFIX = ` · ${SITE_NAME}`;
export function fitTitle(title: string): Metadata["title"] {
  return { absolute: title.length + TITLE_SUFFIX.length <= TITLE_MAX ? `${title}${TITLE_SUFFIX}` : title };
}

export function categoryMetadata(id: string): Metadata {
  const category = CATEGORIES.find((c) => c.id === id);
  const seo = SEO[id];
  if (!category?.href || !seo) throw new Error(`[seo] no category "${id}"`);
  // The guide has no card shots; it keeps the site-wide /og.png. A nested
  // openGraph replaces the root one whole, so the image is set explicitly.
  const images = id === "fundamentals" ? ["/og.png"] : [`/og/${id}.png`];
  return {
    title: fitTitle(seo.title),
    description: seo.description,
    alternates: { canonical: category.href },
    openGraph: { title: seo.title, description: seo.description, url: category.href, type: "website", images },
    twitter: { title: seo.title, description: seo.description, images },
  };
}

export function categorySeo(id: string) {
  return SEO[id];
}

/** Starter screens kept as examples: out of the index, links still followed. */
export const NOINDEX: Metadata = { robots: { index: false, follow: true }, alternates: { canonical: null } };

/** The published article the guide is built on. It owns the canonical; we link, not republish. */
export const SOURCE_ARTICLE = {
  url: "https://www.setproduct.com/blog/card-ui-design",
  title: "Card UI design with eight-zone anatomy and CSS grids that scale",
  author: "Roman Kamushken",
  published: "2026-11-25",
};
