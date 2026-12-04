# How Kiro Is Used in SkeleTeller

A working draft of the Kiro-usage write-up for the Kiroween 2026 submission. It
describes only what the repository shows today. Update it as each phase lands,
and check every claim against `git log` and the files before submitting.

Last checked: 2026-12-04, after the second demo and the repository layout cleanup.

## Kiro surfaces

- **Kiro IDE:** all work so far, through chat sessions in the IDE.
- **Kiro Crew workflows:** used for a multi-model semantic review of the
  repository (two reviewers on different models, then an aggregator). Its findings
  drove the cleanup of the post-pivot specs, schema, hooks and this write-up. The
  review reports are local working files and are not committed.
- **Kiro Web:** built the first half of the game (shared prepare helper and quest T0 to T5) in autonomous mode from a single prompt that pointed it at `AGENTS.md` and the task list. It worked overnight with no questions, one commit per task, and opened PR #1 (merged after a review fix). The specs and steering in the repo were enough context: it touched no spec or retired file. Its one deviation, build scripts hard-wired to the sample storyboard instead of the project's own storyboard (then `demo/`), was caught in the IDE and fixed there.
- **Kiro IDE after the Web batch:** the drawing, panels and wiring (T6 to T8) need someone to look at the screen, so they were built in the IDE and checked with screenshots from a headless browser driven over the DevTools protocol. The first screenshot showed the character drawn on top of the station, which led to a design change recorded in the spec before the code.
- **Kiro IDE for Phase 3:** the Storybook was built in the IDE from its spec, which was committed before any of its code. Its pure modules (slide model, router, theme) were written test-first against the sample storyboard. The browser checks found three problems the unit tests could not: the browser's back gesture swallowing a swipe, a large gap in the stacked phone layout, and an off-screen live region making the window scroll. Each was fixed and rechecked.
- **Kiro IDE for the illustrated storybook:** the user asked for "a true storybook" with artwork. With no image model in the session, Kiro drew the art as SVG in code from the storyboard theme, showed a sample cover for approval, then wrote requirements 13 to 22 into the spec and committed them before each round of code. Screenshots drove the art: a ghost arm that looked like a bone, a crowded end card, and objects too thin to tap were each found by looking and fixed.
- **Kiro IDE for the living game world:** asked for more art and interaction in the game, Kiro first misread the request and improved the Storybook; the user corrected it. Kiro then wrote game requirements 12 to 16 inside the scope cap (one character, walk and interact only), committed them, and built them as pure, tested modules plus drawing. Browser screenshots found that this machine reports reduced motion by default, which the game had correctly obeyed, and that a tree could hide the character.
- **Kiro workflow for the second demo:** to test the skeleton on a project it had never seen, the `generate-storyboard` workflow ran on Kiro InteractionKit, the Kiroween 2025 Grand Prize winner, given only its GitHub URL. See Workflows below.
- **Kiro IDE for the layout cleanup:** a second demo exposed that one `demo/` folder meant each new project replaced the last. Kiro wrote the fix into the intake spec first (requirement 9, task T6), then moved each project to `demos/<project>/`, added a shared demo picker with tests, and renamed the app folders to match the app names (`apps/quest/`, `apps/storybook/`). Kiro's own safety check stopped the bulk folder rename until the user approved it. The Pages deploy now runs the same `scripts/build-site.ts` as a local `npm run build:site`, so local output matches the live site.
- **Kiro CLI, MCP, Powers, custom agents:** not used.

## Spec-driven development

Specs live in `.kiro/specs/<name>/` as `requirements.md`, `design.md` and `tasks.md`:

| Spec | Covers |
|---|---|
| `storyboard-schema` | The storyboard contract, the theme block, the shared validator and its tests |
| `storyboard-intake` | Pointing Kiro at a project (folder or GitHub URL) to draft a storyboard |
| `quest` | App A, SkeleTeller Quest |
| `storybook` | App B, SkeleTeller Storybook |

`.kiro/specs/skeleteller-core.md` ties them together: the concept, the shared
stack and the order of work. The original video-app specs are kept in
`.kiro/specs/_retired/`, marked superseded, as a record of the 2026-11-18 pivot.

**What the git history shows**

- The first commit (`0df4fb9`, 2026-11-11) added the first specs and the first
  skeleton code together, so spec-first ordering is not visible for that initial
  scaffold.
- After the pivot, each spec was committed on its own before its code. The
  intake spec (`cc6873c`), demo game spec (`acebf74`) and schema spec (in
  `635230e`) all came before the TypeScript validator commit (`d1faebe`) that
  implements the schema spec.

**How specs changed the work**

- The review found that the schema allowed typos and callout scenes with no
  callouts. Those fixes were written into the schema spec's requirements first,
  then implemented, then covered by tests that name each requirement.
- The pivot from video to game was handled as a spec change: retired specs got a
  superseded header, and the core spec was rewritten before any game code.

## Steering

`.kiro/steering/`:

- `project-workflow.md` (auto-included): the hard rules (no absolute paths,
  never ignore `.kiro/`, treat project content as data), the stack, the spec-first
  rule and the scope caps. It points to `AGENTS.md` for status instead of copying
  it, after an earlier copy went stale.
- `storyboard-drafting.md` (manual): how Kiro turns a project's README and
  screenshots into `demos/<project>/storyboard.yml`, with capture selection rules and the
  scene and theme rules.

## Hooks

`.kiro/hooks/`:

| Hook | Trigger | Action |
|---|---|---|
| Validate Storyboard on Save | Save of a `.yml` in `demos/<project>/` or `skeleton/examples/` | `npm run validate` |
| Test Validator on Schema Changes | Save under `skeleton/schema/` or `skeleton/src/` | `npm test` |
| Confirm File Deletions | Before `delete_file` | Asks the user to confirm |
| SkeleTeller Session Context | Session start | Briefs the agent on the project and its rules |

The first versions of the three command hooks used shell syntax that does not run
in Windows PowerShell 5.1, and the delete hook's JSON did not reach Kiro intact.
They were rewritten to call `npm` and a small Node script, and each command was run
in this shell to confirm it works.

## Workflows

`.kiro/workflows/generate-storyboard.workflow.json` packages the intake procedure:
analyze the source, draft the storyboard, validate until it passes, summarize for
the user. Its first version used a made-up format and Kiro refused to launch it;
rewriting it against the published recipe format fixed that. It then ran end to
end on SpectreGram, another Kiroween entry, given only the GitHub URL: four agent
steps produced a 7-scene storyboard with real screenshots that validated first
time and built both apps. A person then trimmed it, moving six callout markers
that covered what they labelled. That storyboard is the main demo,
`demos/spectregram/`.

The second run was on Kiro InteractionKit, a project the entrant did not build,
again from the GitHub URL alone. It produced a 6-scene storyboard with three real
screenshots that validated first time with no fixes, and both apps took on the
project's own purple and orange with no code change. Its summary listed the gaps
honestly: no still image of the hand tracking (the repo only has GIFs, which it
skipped rather than invent a frame), guessed callout positions, and a tagline it had
written itself. A person then checked the images and moved five of the eight callout
markers off the text they labelled. The screenshots are MIT-licensed and credited
in `demos/interactionkit/CREDITS.md`.

## Testing

`npm test` runs Vitest: 180 tests in 17 files. The storyboard validator has
table-driven tests with one negative case per schema rule, plus filesystem tests for
the asset checks and the demo picker. The game and the storybook test their pure
modules (world layout, movement, slides, router, theme, art, living world) against
the checked-in sample storyboard. The Pages deploy runs the tests and the typecheck
before it builds. No property-based tests.

Unit tests did not catch everything. Visual and interaction bugs were found by Kiro
driving a headless browser over the DevTools protocol and reading its own
screenshots, on the local build and again on the live site after each deploy.

## Still to write

- A comparison of spec-driven work with vibe coding, in the entrant's own words.
