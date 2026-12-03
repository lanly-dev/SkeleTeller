# SkeleTeller apps

Two separate applications built on the same bones. Each one reads the same
storyboard (`demo/storyboard.yml`), checks it with the shared validator in
`skeleton/`, and tells the story its own way.

| | [SkeleTeller Quest](demo-game/) | [SkeleTeller Storybook](slide-walkthrough/) |
|---|---|---|
| Folder | `apps/demo-game/` | `apps/slide-walkthrough/` |
| What it is | A small walk-around browser game | An illustrated storybook of slides |
| How you use it | Walk a character through one area per scene and open each screen | Turn the pages and tap hotspots and pictures |
| Drawn with | Canvas 2D | HTML and SVG |
| Live | https://lanly-dev.github.io/SkeleTeller/quest/ | https://lanly-dev.github.io/SkeleTeller/storybook/ |
| Spec | `.kiro/specs/demo-game/` | `.kiro/specs/slide-walkthrough/` |

## What they share

- The storyboard format and its schema, `skeleton/schema/storyboard.schema.json`.
- The five scene types: title, feature, callout, code and outro.
- The theme block (mood, avatar, props), so the game and the book use the same character and look.
- The loading and asset step in `skeleton/src/`, which validates the storyboard and copies its screenshots into each app.

Anything only one app needs lives in that app's folder, not in `skeleton/`.

## Run them

From the repository root, once:

```bash
npm install
```

Then, with your storyboard at `demo/storyboard.yml`:

```bash
npm run dev -w apps/demo-game            # game, local server
npm run dev -w apps/slide-walkthrough    # storybook, local server

npm run build -w apps/demo-game          # static site in apps/demo-game/dist/
npm run build -w apps/slide-walkthrough  # static site in apps/slide-walkthrough/dist/
```

Use `dev:sample` or `build:sample` instead to try either app with the sample
storyboard in `skeleton/examples/`. Pushing to `main` deploys both apps to GitHub
Pages through `.github/workflows/pages.yml`.

Edit the storyboard and rebuild, and both apps change. No app code needs editing.

See each app's own README for its controls and details.
