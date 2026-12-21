# Card map

Where every card lives, so a person or an agent can lift one out without grepping.
One row per category. A card is a function in one of the family files; the page
under `app/` only lays them out.

| Category | Page | Family files (`components/application/…`) | Shared kit | CSS | Images |
| --- | --- | --- | --- | --- | --- |
| Shopping | `app/shopping` | `shopping/shop-campaign`, `shopping/shopping-cards`, `shop/shop-cards` | `shopping/shopping-catalog`, `shop/shop-data` | `shop.css`, `shopping.css` | `public/products/gen`, `public/shopping` |
| CRM | `app/crm` | `crm/crm-comms`, `crm-deals`, `crm-metrics`, `crm-people` | — | `fx.css` | `public/crm` |
| Dashboard | `app/dashboards` | `dashboard-cards/db-charts`, `db-edges`, `db-growth`, `db-kpi`, `db-ops`, `db-team` | `dashboard-cards/db-kit` | `dashboard.css` | `public/dashboard` |
| Education | `app/education` | `education/edu-campus`, `edu-courses`, `edu-practice`, `edu-progress` | — | `edu.css` | `public/education` |
| Entertainment | `app/entertainment` | `entertainment/ent-live`, `ent-play`, `ent-screen`, `ent-sound` | — | `ent.css` | `public/entertainment` |
| Finance | `app/finance` | `finance/fin-accounts`, `fin-budget`, `fin-business`, `fin-cards`, `fin-invest`, `fin-payments` | `finance/fin-kit` | `fin.css` | `public/finance` |
| Food & Drink | `app/food` | `food/food-drinks`, `food-kitchen`, `food-menu`, `food-order` | `food/food-kit` | `food.css` | `public/food` |
| Health & Fitness | `app/health` | `health/hl-activity`, `hl-fuel`, `hl-people`, `hl-training` | `health/hl-kit` | `health.css` | `public/health` |
| Lifestyle | `app/lifestyle` | `lifestyle/lf-home`, `lf-rituals`, `lf-style`, `lf-travel` | `lifestyle/lf-kit` | `lifestyle.css` | `public/lifestyle` |
| Maps & Navigation | `app/maps` | `maps/mp-mobility`, `mp-places`, `mp-route` | `maps/mp-kit` | `maps.css` | `public/maps` |
| Music & Audio | `app/music` | `music/mu-listen`, `mu-stage`, `mu-studio` | `music/mu-kit` | `music.css` | `public/music` |
| News | `app/news` | `news/nw-context`, `nw-culture`, `nw-front`, `nw-live` | `news/nw-kit` | `news.css` | `public/news` |
| Photo & Video | `app/photo` | `photo/pv-capture`, `pv-edit`, `pv-library`, `pv-share` | `photo/pv-kit` | `photo.css` | `public/photo` |
| Productivity | `app/productivity` | `productivity/pr-docs`, `pr-tasks`, `pr-team`, `pr-time` | `productivity/pr-kit` | `productivity.css` | `public/productivity` |
| Social | `app/social` | `social/sc-chat`, `sc-community`, `sc-creators`, `sc-feed`, `sc-people` | `social/sc-kit` | `social.css` | `public/social`, `public/avatars` |
| Travel & Transport | `app/travel` | `travel/tr-flights`, `tr-ground`, `tr-stays`, `tr-tools` | `travel/tr-kit` | `travel.css` | `public/travel` |
| Utilities | `app/utilities` | `utilities/ut-device`, `ut-home`, `ut-network` | `utilities/ut-kit` | `utilities.css` | `public/utilities`, `public/photo` |
| Card guide | `app/cards` | `guide/guide-stage`, `guide-try`, `guide-content` | `guide/guide-hooks` | `guide.css`, `cards.css` | `public/cards` |

Every CSS file sits in `styles/` and is imported by `styles/globals.css`.

## Always needed

Every gallery card also uses these. Copy them once:

- `components/application/gallery/fx-kit.tsx`: `FxCard` (the card shell and its scroll-in reveal), `Photo`, `AVATARS`, `vars`.
- `styles/fx.css`: the shared motion layer that `FxCard` keys off. Reduced motion is already handled.
- `styles/theme.css` and `styles/typography.css`: the BoardUI tokens and type scale. Every colour and text class depends on them.
- `utils/cx.ts`, plus any `components/base/*` a card imports (Button, Slider, Switch, …).

## Lifting one card into your project

1. Find the card: open its page, read the number on the card, then search the family file for its title.
2. Copy the function, its kit file and its CSS file. Prefixes keep the CSS scoped: `.fd-` is food, `.fin-` is finance, and so on.
3. Copy the images it references from `public/`.
4. If your project is not on BoardUI yet, run `npx boardui@latest add theme typography cx` first, or ask your agent to do it through the BoardUI MCP server.

## For AI agents

Point your agent at this file and at `AGENTS.md`. A prompt that works:

> Read CARDS.md in github.com/setproduct/boardui-cards. Port the "<card title>" card from the <category> page into my project. Keep BoardUI semantic tokens; install missing BoardUI components with `npx boardui@latest add`.
