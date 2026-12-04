# <img src="docs/icon.png" alt="SkeleTeller icon: a skeleton wizard with an open storybook" width="40" height="40" align="top"> SkeleTeller

**A Kiroween 2026 Skeleton Crew Entry**

SkeleTeller tells a project's story from its bones — the storyboard. Write one storyboard specification, get two outputs:

1. **SkeleTeller Quest** — A playable 2D walk-around game themed on your project: a character runs around its world, and each area conveys a feature
2. **SkeleTeller Storybook** — An interactive, storybook-style slide walkthrough you page through yourself

### Why "SkeleTeller"?

**Skeleton + storyteller.** The project is a skeleton, a bare template you copy for any project, and the storyboard is the bones of that project's story. SkeleTeller tells the story from those bones, as a game you walk through and a book you page through.

## Try it

**Start here:** https://lanly-dev.github.io/SkeleTeller/ (no login, works on desktop and phone)

**Demo video:** https://www.youtube.com/watch?v=-nDpdWVhT7Y · **Devpost:** https://devpost.com/software/skeleteller

The two apps, each shown with two sample projects:

| Sample project | SkeleTeller Quest | SkeleTeller Storybook |
|---|---|---|
| [SpectreGram](https://github.com/lanly-dev/SpectreGram), an audio analyser and another Kiroween 2026 entry | [Play](https://lanly-dev.github.io/SkeleTeller/spectregram/quest/) | [Read](https://lanly-dev.github.io/SkeleTeller/spectregram/storybook/) |
| [Kiro InteractionKit](https://github.com/Harpita-P/Kiro-InteractionKit), the Kiroween 2025 Grand Prize winner | [Play](https://lanly-dev.github.io/SkeleTeller/interactionkit/quest/) | [Read](https://lanly-dev.github.io/SkeleTeller/interactionkit/storybook/) |

Each sample is only a storyboard in `demos/<project>/`. Kiro's `generate-storyboard` workflow drafted both from their GitHub URLs, and a person trimmed the callouts by hand. The app code is the same for both.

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
├── spectregram/
└── interactionkit/

scripts/build-site.ts # Builds every demo into sites/ (also used by the Pages deploy)
sites/                # Build output, one folder per project (git-ignored)
docs/                 # Icon and submission material

.kiro/                # Kiro layer: specs, steering, hooks, workflows
```

`apps/` holds code only, one copy of each app. Project names appear on the input (`demos/<project>/`) and the output (`sites/<project>/`), never on the app folders.

## How Kiro built it

Everything was built in Kiro, spec-first. The evidence is in [`/.kiro`](.kiro):

- **Specs** in `.kiro/specs/`: `storyboard-schema`, `storyboard-intake`, `quest` and `storybook`, each with requirements, design and tasks, committed before their code. The retired video-app specs are kept in `.kiro/specs/_retired/`.
- **Steering** in `.kiro/steering/`: project rules and scope caps, and how to draft a storyboard from a project.
- **Hooks** in `.kiro/hooks/`: validate a storyboard on save, run tests on schema changes, confirm deletions, brief each session.
- **Workflow** `.kiro/workflows/generate-storyboard.workflow.json`: a folder or GitHub URL in, a validated storyboard out.

The full write-up is [`.kiro/KIRO-USAGE.md`](.kiro/KIRO-USAGE.md).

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

The Kiro InteractionKit screenshots in `demos/interactionkit/assets/` are from [its repository](https://github.com/Harpita-P/Kiro-InteractionKit), Copyright (c) 2025 Harpita Pandian, used under the MIT License. See `demos/interactionkit/CREDITS.md`.
