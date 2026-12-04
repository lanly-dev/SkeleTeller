# Devpost submission: copy and paste

Each numbered heading below is a Devpost form field, in form order. Copy the text in
the box under it. Deadline: **Fri Dec 4, 2026, 2:00 PM PT.** Submit early; you can
still edit the entry until the deadline.

## Only these need you

| # | Field | What to do |
|---|---|---|
| A | 7. Video demo link | Paste the YouTube URL. The cut is 2:57; set it to Public. |
| B | 4. "What I learned" | Write 2 to 4 sentences in your own words. Starter notes are in the box; replace them. |
| C | 9. "How was Kiro used?" | Add one sentence of your own after "Compared with vibe coding". |
| D | 9. Disclosure | Say how `docs/icon.png` was made (drawn by you, or which tool). |
| E | 9. Blog and social URLs | Paste them if the posts are live; otherwise leave both blank and untick those two prizes. |

Everything else is final. Search this file for `[` to find each spot.

---

## 1. Project name

```
SkeleTeller
```

## 2. Elevator pitch (200 characters max)

```
Point Kiro at any project and get two demos from one storyboard file: a game you walk through and a storybook you page through.
```

## 3. Thumbnail

Upload `docs/submission/screenshots/5-one-storyboard-two-demos.png`. It is already
3:2 and shows both apps on the same scene. (`docs/icon.png` is square and gets cropped.)

---

## 4. About the project (Markdown)

Paste everything inside this box into the "About the project" field.

````markdown
## Inspiration

Most side projects never get a good demo. Recording, editing and redoing a video every time the app changes takes days, so people skip it, and visitors leave the README without ever seeing what the project does. I wanted a tool where Kiro does that work, and where the demo is something you try, not only watch.

## What it does

SkeleTeller is an open-source skeleton for making project demos. You give Kiro a project folder or a public GitHub URL. A Kiro workflow reads the README and screenshots and drafts a **storyboard**: one YAML file with the project's story as scenes, captions, numbered callouts on screenshots, and a theme. You trim it, and the same storyboard feeds **two separate applications** built on the skeleton:

- **SkeleTeller Quest, a demo you play.** A ghost walks through one area per feature. Walk up to a screen to open the real screenshot with its callouts. Props wobble when you brush past, the ghost makes remarks, and a "Seen 3 / 6" counter shows what's left. It works with keyboard and touch, and respects reduced motion.
- **SkeleTeller Storybook, a demo you read.** The same scenes become pages of an illustrated book. Turn pages yourself, tap numbered hotspots to learn what each part of the screen does, tap the drawings to make them react, or turn on read aloud.

Both apps share one schema, one validator and the same five scene types, and each lives in its own folder (`apps/quest/` and `apps/storybook/`). Edit one caption, rebuild, and both demos change, with no app code touched.

### Two sample projects, one skeleton

The live site runs both apps on two sample projects. Each one is only a storyboard in `demos/<project>/`; the app code is the same.

- **SpectreGram**, my own audio analyser, is the main demo: 7 scenes drafted by Kiro from its GitHub URL.
- **Kiro InteractionKit**, last year's Grand Prize winner by Harpita Pandian (MIT), shows it works on a project I didn't build. Kiro drafted its storyboard from the GitHub URL alone, it passed validation first time, and both apps took on its purple-and-orange look with no code changes.

**Who it's for:** hackathon builders, open-source maintainers and students who need to show what they built.

## How I built it

Kiro built the skeleton and both apps, spec-first. Everything is in `/.kiro` at the repo root:

- **Specs:** four specs (storyboard schema, intake, game, storybook), each with requirements, design and tasks. Each spec change was committed before its code, and the git history shows it.
- **Steering:** one doc holds the hard rules and scope caps; another teaches Kiro how to draft a storyboard from a project.
- **Hooks:** validate the storyboard on save, run tests when the schema changes, confirm before deleting files, and brief the agent at session start.
- **Workflows:** `generate-storyboard` turns a folder or GitHub URL into a validated storyboard in four agent steps.
- **Kiro Web** built half the game overnight in autonomous mode and opened a pull request. **Kiro IDE** did the visual work, checking its own screenshots from a headless browser.

Stack: TypeScript, Vite, Canvas 2D, SVG, Ajv, js-yaml and Vitest, deployed to GitHub Pages with GitHub Actions. One command, `npm run build:site`, builds both apps for every demo, and the deploy runs the same script. All art is drawn in code from the storyboard theme, so there are no image files to license.

## Challenges I ran into

- **Pivoting mid-build.** The first plan rendered a video, but a video isn't an app you can use. I switched to a playable game, and did it through the specs first so the repo stayed clean.
- **Art with no image model.** Every drawing is SVG or canvas code. It took many rounds of screenshots, including a ghost arm that looked like a bone.
- **Growing from one demo to many.** Adding a second project showed that a single `demo/` folder made each new project replace the last. The fix went into the spec first: one folder per project in `demos/`, while the code stays in exactly two app folders.
- **Windows.** The first hooks used shell syntax that doesn't run in PowerShell 5.1, so they were rewritten to call `npm` and a small Node script.

## Accomplishments that I'm proud of

- One storyboard file really does build two different apps, a game and a book.
- Kiro drafted working storyboards for two real projects, including last year's Grand Prize winner, from only their GitHub URLs. Both passed validation on the first try.
- 180 tests, both apps live for both projects, no login, and it works on phones.

## What's next for SkeleTeller

- Publish it as a GitHub template so a new demo starts in one click.
- More moods, characters and props, and demos of more projects.
- An embed snippet so maintainers can put the storybook in their own README or docs.
````

---

## 5. Built with (tags)

Enter these one at a time:

```
kiro
typescript
vite
html5-canvas
svg
ajv
js-yaml
vitest
```

## 6. "Try it out" links

```
https://lanly-dev.github.io/SkeleTeller/
https://lanly-dev.github.io/SkeleTeller/spectregram/quest/
https://lanly-dev.github.io/SkeleTeller/spectregram/storybook/
https://lanly-dev.github.io/SkeleTeller/interactionkit/quest/
https://lanly-dev.github.io/SkeleTeller/interactionkit/storybook/
https://github.com/lanly-dev/SkeleTeller
```

## 7. Video demo link

```
[YouTube URL]
```

## 8. Image gallery

Upload in this order. All are 1500×1000 (3:2) and in `docs/submission/screenshots/`:

1. `5-one-storyboard-two-demos.png`: the same scene in both apps.
2. `1-quest-station.png`: the game at a station with the "Press E to view" bubble.
3. `2-quest-panel.png`: an open station with numbered callouts.
4. `3-storybook-cover.png`: the Storybook cover.
5. `4-storybook-hotspot.png`: a Storybook spread with a hotspot note showing.
6. `interactionkit/4-storybook-hotspot.png`: the same app on Kiro InteractionKit, in its own colours.
7. `6-storyboard-yml.png`: the SpectreGram storyboard, the one file both apps are built from.
8. `7-kiro-folder.png`: the `/.kiro` folder at the repo root.
9. `8-kiro-spec.png`: the Quest spec's requirements, with the `.kiro/specs/` tree beside it.

Optional: 7 to 9 are taken on GitHub. A screenshot of the same file open in the
Kiro IDE is stronger proof, if you have time.

---

## 9. Submitter questions

### Category

```
Skeleton Crew
```

### URL to the working app

```
https://lanly-dev.github.io/SkeleTeller/
```

### Login credentials for judges

```
None needed. Both apps are public, free and need no account or install. The landing page links to SkeleTeller Quest and SkeleTeller Storybook for each sample project.
```

### Public GitHub repository

```
https://github.com/lanly-dev/SkeleTeller
```

### How was Kiro used?

```
Kiro built the skeleton and both apps, spec-first. All evidence is in /.kiro at the repo root; .kiro/KIRO-USAGE.md is the full write-up.

KIRO IDE vs WEB
- Kiro IDE did the planning, specs and visual work. It drove a headless browser, took screenshots and looked at them, which caught bugs 180 unit tests could not: a ghost arm that looked like a bone, a tree hiding the character, and a back gesture that swallowed page swipes. After every deploy it checked the live site the same way.
- Kiro Web built the first half of the game overnight in autonomous mode from one prompt pointing at AGENTS.md and the task list. It asked no questions, made one commit per task and opened a pull request. The difference: the IDE suited work that needed eyes on the screen; Web suited well-specified tasks that could run unattended.

SPEC-DRIVEN DEVELOPMENT
Four specs in .kiro/specs/ (storyboard-schema, storyboard-intake, quest, storybook), each with requirements.md, design.md and tasks.md. Each spec change was committed before the code that implements it, and tests name the requirement they check. When the project pivoted from a rendered video to a playable game, the pivot went through the specs first; the retired video specs stay in .kiro/specs/_retired/. When a second demo showed that one demo folder was not enough, the new layout was written as a numbered requirement before any file moved.
Compared with vibe coding: specs let work be handed off (Kiro Web built a whole batch overnight because "done" was already written down), made changing direction safe, and held the scope when new ideas came up. [Add one sentence of your own here.]

STEERING
- project-workflow.md (always included): hard rules, stack and scope caps, such as one character who walks and interacts with no combat.
- storyboard-drafting.md: how Kiro reads a project, picks screenshots, places callouts and writes narration in a storybook voice that stays factual.

AGENT HOOKS
- Validate Storyboard on Save: runs the validator when any demo's storyboard is saved, so a broken storyboard is caught before any build.
- Test Validator on Schema Changes: runs the test suite when the schema or validator changes.
- Confirm File Deletions: asks the human before Kiro deletes a file.
- Session Context: briefs the agent on the project rules at session start.

WORKFLOWS
generate-storyboard takes a folder or GitHub URL and runs four agent steps: analyse, draft, validate until it passes, summarise for the human. Given only SpectreGram's GitHub URL it produced a 7-scene storyboard with real screenshots that passed validation first time and built both apps. It then did the same for Kiro InteractionKit, last year's Grand Prize winner, from its URL alone: 6 scenes, valid first time, and its summary listed its own gaps (no still image of the hand tracking, guessed callout positions) for a person to check. A separate two-model review workflow reviewed the repo, and its findings drove fixes to the schema and hooks.

NOT USED
Kiro CLI, MCP, Powers, custom agents and property-based testing.
```

### Pre-existing code or work disclosure

```
All code was written during the Submission Period, mainly by Kiro. No pre-existing code was carried over. SpectreGram is my own Kiroween 2026 project, used here as a sample demo subject, not as part of this entry. The Kiro InteractionKit screenshots come from its public repository, Copyright (c) 2025 Harpita Pandian, used under the MIT License and credited in demos/interactionkit/CREDITS.md; the storyboard is not an official part of that project. All in-app art is drawn in code. The app icon (docs/icon.png) was also generated by AI.
```

---

## Before you press Submit

- [ ] Every `[` bracket in what you pasted is filled in or removed.
- [ ] The video is Public, under 3:00, and plays in a private window.
- [ ] The "Try it out" links open in a private window with no login.
- [ ] The repo shows the MIT license in its About section and `/.kiro` at the root.
- [ ] Submitted before Fri Dec 4, 2:00 PM PT.
