# Contributing

Pull requests are welcome: a fixed card, a new card, a broken edge case.

Before you open one:

1. Run `npm run typecheck`. CI runs `typecheck` and `build` on every pull request.
2. Use BoardUI semantic tokens and type utilities only. No raw palette classes, no hex. The rules are in [AGENTS.md](AGENTS.md).
3. Check the card in light and dark mode, at 390px and 1440px wide, and with reduced motion turned on.
4. If you add a card family, add its row to [CARDS.md](CARDS.md) and update its `count` in `components/application/gallery/site-config.ts`.

Bugs in the base components (`components/base`, `components/foundations`) come from BoardUI. Report those upstream at [BoardUI/boardui](https://github.com/BoardUI/boardui).

If you add or rename cards, regenerate the snapshots and share images: see [docs/maintainers.md](docs/maintainers.md).
