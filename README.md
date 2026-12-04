# SkeleTeller

<p align="center">
  <img src="docs/icon.png" width="180" alt="SkeleTeller — a skeleton wizard conjuring a demo video from an open storybook">
</p>

**A Kiroween 2026 Skeleton Crew Entry**

SkeleTeller tells a project's story from its bones — the storyboard. Write one storyboard specification, get two outputs:

1. **SkeleTeller Quest** — A playable 2D walk-around game themed on your project: a character runs around its world, and each area conveys a feature
2. **SkeleTeller Storybook** — An interactive, storybook-style slide walkthrough you page through yourself

### Why "SkeleTeller"?

**Skeleton + storyteller.** The project is a skeleton, a bare template you copy for any project, and the storyboard is the bones of that project's story. SkeleTeller tells the story from those bones, as a game you walk through and a book you page through.

## Try it

- **SkeleTeller Quest:** https://lanly-dev.github.io/SkeleTeller/spectregram/quest/
- **SkeleTeller Storybook:** https://lanly-dev.github.io/SkeleTeller/spectregram/storybook/

**Second demo, Kiro InteractionKit** (last year's Grand Prize winner, drafted from its GitHub URL): [Quest](https://lanly-dev.github.io/SkeleTeller/interactionkit/quest/) · [Storybook](https://lanly-dev.github.io/SkeleTeller/interactionkit/storybook/). Its storyboard is `demos/interactionkit/storyboard.yml`; screenshot credits are in `demos/interactionkit/CREDITS.md`.

The first pair is built from `demos/spectregram/storyboard.yml`: a demo of [SpectreGram](https://github.com/lanly-dev/SpectreGram), another Kiroween 2026 entry, drafted from its GitHub URL by the `generate-storyboard` workflow and trimmed by hand.

## What is This?

SkeleTeller is a skeleton (boilerplate) for producing software demos programmatically. The core idea:

- **One storyboard spec** (YAML file) describes your project's story as ordered scenes
- **Two different tellings** of that story: a game you play, and interactive slides you page through
- **Repeatable procedure** — use the skeleton for any project

## Repository Structure

```
skeleton/              # The reusable template
├── schema/           # Storyboard JSON Schema
├── src/              # Shared TypeScript validator, loader, CLI and tests
├── scene-types/      # Scene type reference
├── examples/         # Sample storyboard with assets
└── README.md         # How to use the skeleton

apps/
├── quest/            # App A, SkeleTeller Quest: storyboard → playable game
└── storybook/        # App B, SkeleTeller Storybook: storyboard → interactive slides

demos/                # One folder per demoed project: storyboard + assets (drafted by Kiro)

.kiro/                # Kiro layer: specs, steering, hooks, workflows
```

## Quick Start

1. **Clone this repo and open it in Kiro.** Run `npm install` once.
2. **Point Kiro at your project.** Give it a local folder path or a public GitHub URL and ask it to draft a storyboard. Kiro writes `demos/<project>/storyboard.yml` and copies the screenshots it picks into `demos/<project>/assets/`.
3. **Trim the draft by hand** and check it:
   ```bash
   npm run validate -- demos/<project>/storyboard.yml
   ```
4. **Build the two apps** from `demos/<project>/`:
   - Game: `npm run build -w apps/quest --demo=<project>`
   - Slides: `npm run build -w apps/storybook --demo=<project>`
   - Every demo at once: `npm run build:site` writes `sites/<project>/quest/` and `sites/<project>/storybook/`, the same layout as the live site.
   `--demo` can be left out while there is only one demo. Pushing to `main` publishes each demo at `/<project>/quest/` and `/<project>/storybook/`.


See `skeleton/README.md` for the full procedure.

## Scene Types

SkeleTeller supports 5 scene types:

- **Title** — Project name, tagline, intro
- **Feature** — Show a capability with a screenshot
- **Callout** — Highlight specific UI elements with annotations
- **Code** — Display a code snippet with highlighted lines
- **Outro** — Closing frame, call-to-action

Each scene becomes an area in the game AND an interactive slide.

## Requirements

- Node.js 20 or later (validation, and building both apps)
- A web browser (the game and the walkthrough both run in it)

## License

MIT — see LICENSE file

## Credits

Built with [Kiro](https://kiro.dev) for Kiroween 2026.
