# SkeleTeller Core Spec

**Status:** Revised 2026-11-19 for the 2026-11-18 pivot (App A is a playable game, not a rendered video).
**Category:** Kiroween 2026, Skeleton Crew.
**Binding brief:** `AGENTS.md`. If this file conflicts with it, `AGENTS.md` wins.

## Overview

SkeleTeller is a skeleton for producing a demo of a software project from one
storyboard file. One storyboard produces two outputs:

1. **SkeleTeller Quest** (`apps/quest/`): a playable browser game. A character
   walks through areas themed on the project. Each scene is one area.
2. **SkeleTeller Storybook** (`apps/storybook/`): an interactive slide
   walkthrough. The viewer pages through the same scenes and clicks hotspots.

The Storybook does not embed or run the demoed project. The Quest is a reskin of
one fixed walk-around engine, never a bespoke game per project.

## How the work is split into specs

This file holds the shared concept and the order of work. Each part has its own
requirements, design and tasks folder.

| Spec | Folder | Owns |
|---|---|---|
| Storyboard schema | `.kiro/specs/storyboard-schema/` | The contract: schema, theme block, validator, tests |
| Storyboard intake | `.kiro/specs/storyboard-intake/` | How a user points Kiro at a project and gets a draft storyboard |
| Demo game | `.kiro/specs/quest/` | App A |
| Slide walkthrough | `.kiro/specs/storybook/` | App B. Replaces the flat `slide-walkthrough-app.md` |

Retired: `.kiro/specs/_retired/demo-video-app.md`, `.kiro/specs/_retired/demo-video/` and `.kiro/specs/_retired/slide-walkthrough-app.md`.

## Storyboard concept

An ordered list of scenes. Five fixed scene types:

| Type | Game | Slides |
|---|---|---|
| `title` | start area with the project name | title page |
| `feature` | station that opens a capture and caption | page with the capture |
| `callout` | station whose capture has numbered hotspots | page with clickable hotspots |
| `code` | terminal station showing a snippet | page with a code block |
| `outro` | exit area with the closing caption | closing page |

An optional top-level `theme` (palette, mood, avatar, props) reskins the game and
tints the slides. Field definitions live in the schema spec, not here.

## Stack

One web stack for the whole repo, chosen for the lightest option that serves both apps.

- **Storyboard:** YAML, validated by one JSON Schema.
- **Validator, game, slides:** TypeScript and Node, Vite, no UI framework. Ajv and js-yaml in the validator.
- **Game rendering:** Canvas 2D, with DOM for the panel and touch controls.
- **Hosting:** GitHub Pages, built by GitHub Actions.

Why: one language means the game and the slides import the same validator, so the
contract cannot drift. A static build needs no server, which satisfies the
free-for-judges requirement. Python and FFmpeg were dropped with the video app.

## Repository layout (fixed)

```
skeleton/                 schema, validator, demo picker, sample (examples/taskflow/), scene docs
apps/quest/               App A, SkeleTeller Quest (code only, one copy)
apps/storybook/           App B, SkeleTeller Storybook (code only, one copy)
demos/<project>/          one storyboard and its assets per demoed project (written by intake)
scripts/build-site.ts     builds every demo into sites/<project>/; the Pages deploy runs it too
sites/                    build output, git-ignored
docs/                     icon and submission material
.kiro/                    specs (retired ones in specs/_retired/), steering, hooks, workflows
```

Project names appear only on the input (`demos/<project>/`) and the output
(`sites/<project>/`), never on `apps/`, so the two applications stay two folders.

## Order of work

1. Specs: schema, intake, demo game, slide walkthrough (all written).
2. Schema implementation: workspace, schema, validator, tests, CLI, sample, hooks.
3. Demo game implementation.
4. Slide walkthrough implementation.
5. Hosting, then dogfood on another project, then the submission recording.
6. Added 2026-12-04: a second demo and one folder per demoed project (intake requirement 9).

Each spec is committed before its code, in its own commit, so the git history shows
spec-first work.

## Acceptance checks

From `AGENTS.md`:

Status as of 2026-12-04:

- [x] One storyboard produces both outputs with no hand-editing of app code. (Both demos build both apps from `npm run build:site`.)
- [x] Editing the storyboard (text, scene order) changes both outputs on rebuild. (Seen when the callouts of both demos were trimmed: each edit showed in both apps after a rebuild.)
- [x] A demo for a sample project can be produced by following the skeleton README alone. (The intake workflow follows the same steps.)
- [x] Both apps run from their own folders and from public URLs, and share visibly the same storyboard and scene types. (`/<project>/quest/` and `/<project>/storybook/` on GitHub Pages.)
- [ ] Dogfood: a real demo for another entry (done: SpectreGram, plus Kiro InteractionKit), and the submission video is a screen recording of the game and the walkthrough (tick once the video is public on YouTube).

## Scope caps

From `AGENTS.md`, restated because they decide what not to build.

- Five fixed scene types. No visual editor, no timeline UI.
- Game: one fixed engine, a chain of areas, one character, walk and interact only.
  No combat, enemies, inventory, puzzles, physics, multiplayer, or procedural levels.
- Storybook: paging, hotspots, progress. No live embedding of the demoed project.
- Captions and narration text only. No voice pipeline.
- No accounts, no hosting service, no saved history.

## Compliance reminders

- No absolute local paths in any file, commit message or document.
- `.kiro/` is never gitignored. MIT license at the repo root.
- Judges need free, unrestricted access through Jan 29, 2027.
- Disclose any carried-over code in the submission.

## Credit budget

About 1,300 Kiro credits for this entry. Keep implementations lean.
