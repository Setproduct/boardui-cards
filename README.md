<img src="docs/readme-cover.png" alt="BoardUI Cards: 870 UI card examples across 17 kinds of app" width="100%">

# BoardUI Cards

870 card designs for 17 kinds of app, built as React components on BoardUI semantic tokens. Every card works in light and dark mode. The repository also holds a 26-chapter guide to card UI design.

Live gallery: https://card-ui.com

## What is inside

- **870 card designs** across 17 categories: shopping, CRM, dashboards, education, entertainment, finance, food and drink, health and fitness, lifestyle, maps, music, news, photo and video, productivity, social, travel, utilities.
- **73 family pages**, one per card family, at `/designs/<category>/<family>-cards`.
- **A card guide** in 26 chapters at `/cards`, with a live stage and Disney's twelve principles at card scale.

Cards are not screenshots. Each one is a component in `components/application/`, styled with BoardUI semantic tokens, so light and dark mode work without a `dark:` override.

## Run it

Node 20.9 or newer. `.nvmrc` pins 22.

```bash
git clone https://github.com/Setproduct/boardui-cards.git
cd boardui-cards
npm install
npm run dev
```

Open http://localhost:3000. No API key or database is needed.

## Take one card

[`CARDS.md`](CARDS.md) maps each category to its files: the family file with the cards, the shared kit, the CSS and the images.

1. Copy the card function from `components/application/<category>/`.
2. Copy its kit file and CSS from `styles/`, plus `components/application/gallery/fx-kit.tsx` and `styles/fx.css`.
3. Copy the images it uses from `public/<category>/`.
4. Add the BoardUI foundation to your project: `npx boardui@latest add theme typography cx`.

## Use it with an AI agent

The repository includes the rules an agent needs:

- [`AGENTS.md`](AGENTS.md) and [`.cursor/rules`](.cursor/rules): BoardUI design rules for tokens, the type scale, RTL and focus.
- [`CARDS.md`](CARDS.md): where every card lives.
- The BoardUI MCP server installs any missing base component: `claude mcp add boardui -- npx -y boardui@latest mcp`.

A prompt that works:

> Read CARDS.md in github.com/Setproduct/boardui-cards. Port the `"<card title>"` card from the `<category>` page into my project. Keep BoardUI semantic tokens.

## The card UI guide

`/cards` is an interactive guide to card UI design in 26 chapters. It covers card anatomy in eight zones, grid math, eight states, whole-card links and a ship checklist, with a live stage for each chapter. It is based on the article [Card UI design with eight-zone anatomy and CSS grids that scale](https://www.setproduct.com/blog/card-ui-design).

## Run the checks

CI runs `npm run typecheck` and `npm run build` on every pull request.

```bash
npx playwright install chromium   # once
npm run dev                       # in one terminal
npm run verify                    # in the other
```

`verify` checks contrast, tab stops, focus ring, hit targets and reduced motion. Every audit script takes the base URL as its first argument and defaults to `http://localhost:3000`.

## Optional: AI chat

`app/api/chat` is BoardUI's streaming chat endpoint. The gallery does not use it. To enable it, set `AI_API_KEY` in `.env.local` (see [`.env.example`](.env.example)). Anyone with your URL can send requests that bill to your key, so set a spending limit on the key or delete `app/api/chat`.

## License

- **Code**: [MIT](LICENSE). Use it, change it, ship it, including in commercial work.
- **Images in `public/`** are demo content. Card art in `public/<category>/` and `public/products/gen/` was generated for this project by the `scripts/generate-*.mjs` scripts. Snapshots in `public/shots/`, `public/home/` and `public/og/` are taken from the gallery itself, and `public/img/` holds resized variants. Some starter assets, such as `public/avatars/`, `public/carousel/`, `public/templates/` and the BoardUI icon in `public/ai-chat/`, come from the BoardUI starter repository; the Setproduct logos in `public/brand/` belong to Setproduct. Brands, people and numbers in the sample data are made up; replace them with your own before shipping.
- **BoardUI Pro** components and templates are not included. They are sold separately at [boardui.com](https://boardui.com/?via=setproduct).

The "BoardUI Pro" button in the header uses that affiliate link. Set `NEXT_PUBLIC_BOARDUI_AFFILIATE_URL` to change it in your fork.

## More from Setproduct

More free UI resources, code libraries and design files: [setproduct.com/freebies](https://www.setproduct.com/freebies).

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Maintainer notes are in [docs/maintainers.md](docs/maintainers.md).

Made by [Setproduct](https://www.setproduct.com) on top of [BoardUI](https://boardui.com/?via=setproduct).
