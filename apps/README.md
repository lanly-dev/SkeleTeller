# SkeleTeller apps

Two separate applications built on the same bones. Each one reads the same
storyboard (`demos/<project>/storyboard.yml`), checks it with the shared validator in
`skeleton/`, and tells the story its own way.

| | [SkeleTeller Quest](quest/) | [SkeleTeller Storybook](storybook/) |
|---|---|---|
| Folder | `apps/quest/` | `apps/storybook/` |
| What it is | A small walk-around browser game | An illustrated storybook of slides |
| How you use it | Walk a character through one area per scene and open each screen | Turn the pages and tap hotspots and pictures |
| Drawn with | Canvas 2D | HTML and SVG |
| Live | https://lanly-dev.github.io/SkeleTeller/spectregram/quest/ | https://lanly-dev.github.io/SkeleTeller/spectregram/storybook/ |
| Spec | `.kiro/specs/quest/` | `.kiro/specs/storybook/` |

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

Then, with your storyboard at `demos/<project>/storyboard.yml` (leave out `--demo` while there is only one demo):

```bash
npm run dev -w apps/quest --demo=<project>            # game, local server
npm run dev -w apps/storybook --demo=<project>    # storybook, local server

npm run build -w apps/quest --demo=<project>          # static site in apps/quest/dist/
npm run build -w apps/storybook --demo=<project>  # static site in apps/storybook/dist/
```

To build every demo at once into `sites/<project>/quest/` and `sites/<project>/storybook/`,
run `npm run build:site` from the repository root. The Pages deploy runs the same script.

Use `dev:sample` or `build:sample` instead to try either app with the sample
storyboard in `skeleton/examples/`. Pushing to `main` deploys both apps to GitHub
Pages through `.github/workflows/pages.yml`.

Edit the storyboard and rebuild, and both apps change. No app code needs editing.

See each app's own README for its controls and details.
