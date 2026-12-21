<img src="public/og.png" alt="BoardUI Cards: a gallery of open-source React cards" width="100%">

# BoardUI Cards

870 React cards in 17 categories, plus an interactive guide to card UI. Every card is a real component, not a screenshot, and is built on [BoardUI](https://www.boardui.com) semantic tokens, so light and dark mode work out of the box.

Use them three ways:

- **For inspiration.** Run the gallery and browse.
- **For a remix.** Copy one card into your project and change it.
- **With your AI agent.** Point the agent at [`CARDS.md`](CARDS.md) and ask it to port a card.

Shopping · CRM · Dashboard · Education · Entertainment · Finance · Food & Drink · Health & Fitness · Lifestyle · Maps · Music · News · Photo & Video · Productivity · Social · Travel · Utilities

## Run it

You need Node 20.9 or newer (`.nvmrc` pins 22).

```bash
git clone https://github.com/setproduct/boardui-cards
cd boardui-cards
npm install
npm run dev
```

Open http://localhost:3000. You do not need a key or a database.

## Take one card

[`CARDS.md`](CARDS.md) maps every category to its files: the family file that holds the cards, the shared kit, the CSS and the images. In short:

1. Copy the card's function from `components/application/<category>/`.
2. Copy its kit file, its CSS file from `styles/`, and `gallery/fx-kit.tsx` + `styles/fx.css`.
3. Copy the images it uses from `public/<category>/`.
4. Make sure your project has BoardUI tokens: `npx boardui@latest add theme typography cx`.

## Hand it to an agent

The repository ships with the rules an agent needs:

- [`AGENTS.md`](AGENTS.md) and [`.cursor/rules`](.cursor/rules): BoardUI design rules (tokens, type scale, RTL, focus).
- [`CARDS.md`](CARDS.md): where every card lives.
- The BoardUI MCP server installs any missing base component: `claude mcp add boardui -- npx -y boardui@latest mcp`.

A prompt that works:

> Read CARDS.md in github.com/setproduct/boardui-cards. Port the "&lt;card title&gt;" card from the &lt;category&gt; page into my project. Keep BoardUI semantic tokens.

## What else is here

| Path | What it is |
| --- | --- |
| `app/cards` | **Fundamentals**: an interactive guide to card UI in 26 chapters, with a live stage and Disney's twelve principles at card scale. |
| `proxy.ts` | Keeps preview and `*.vercel.app` hosts out of the index; only card-ui.com is indexable. |
| `app/designs/[category]/[family]` | One static, indexable page per card family (73 in total), built from the card snapshots. |
| `scripts/shoot-cards.mjs`, `scripts/generate-og.mjs` | Snapshot every card in both themes into `public/shots/` and write `components/application/gallery/families.ts`, then build `public/og/` share images. Re-run both, against `next start -p 3400`, after you add or rename cards. |
| `case-study/`, `case-study-landing/` | How the gallery was designed and built. |
| `components/base`, `components/foundations` | The free BoardUI components the cards use. |
| `scripts/verify.mjs`, `scripts/audit-*.mjs` | Playwright checks: contrast, tab stops, focus ring, hit targets, reduced motion, clipping. |
| `scripts/shoot-*.mjs`, `scripts/generate-*.mjs` | Maintainer tools that re-shoot the home page and regenerate art. You do not need them to use the cards. |
| `.agents/skills` | Agent skills used while building the gallery (accessibility, typography, motion review, and more). |
| `app/dashboard`, `app/login`, `app/signup`, `app/components` | BoardUI starter screens, kept as extra examples. |

### Run the checks

```bash
npx playwright install chromium   # once
npm run dev                       # in one terminal
npm run verify                    # in another
```

Every audit script takes the base URL as its first argument and defaults to `http://localhost:3000`.

### Optional: the AI chat

`app/api/chat` is BoardUI's streaming chat endpoint. The gallery does not use it. Set `AI_API_KEY` in `.env.local` if you want the chat to work (see [`.env.example`](.env.example)). Before you deploy with a key, read this: anyone who has your URL can send requests, and they bill to your key. Set a spending limit on the key or delete `app/api/chat`.

## Licence

- **Code**: [MIT](LICENSE). Use it, change it, ship it, including in commercial work.
- **Images** in `public/` are demo content, AI-generated for this project (`scripts/generate-*.mjs`). Brands, people and numbers in the sample data are made up. Put your own images and data in the cards before you ship.
- BoardUI Pro components and templates are not included and are sold separately at [boardui.com](https://www.boardui.com).

The "BoardUI Pro" button in the header is an affiliate link. Set `NEXT_PUBLIC_BOARDUI_AFFILIATE_URL` to change it in your fork.

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

Made by [Setproduct](https://www.setproduct.com) on top of [BoardUI](https://github.com/BoardUI/boardui).
