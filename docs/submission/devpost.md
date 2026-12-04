# Devpost submission: copy and paste

Each heading below is a Devpost form field, in form order. Copy the text in the
box under it. Anything in [brackets] still needs you.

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

Upload `docs/icon.png` (3:2 crop works best), or a screenshot of the game with the ghost at a station.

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

- **Specs:** four specs (storyboard schema, intake, game, storybook), each with requirements, design and tasks. Each spec was committed before its code, and the git history shows it.
- **Steering:** one doc holds the hard rules and scope caps; another teaches Kiro how to draft a storyboard from a project.
- **Hooks:** validate the storyboard on save, run tests when the schema changes, confirm before deleting files, and brief the agent at session start.
- **Workflows:** `generate-storyboard` turns a folder or GitHub URL into a validated storyboard in four agent steps.
- **Kiro Web** built half the game overnight in autonomous mode and opened a pull request. **Kiro IDE** did the visual work, checking its own screenshots from a headless browser.

Stack: TypeScript, Vite, Canvas 2D, SVG, Ajv, js-yaml and Vitest, deployed to GitHub Pages with GitHub Actions. All art is drawn in code from the storyboard theme, so there are no image files to license.

## Challenges I ran into

- **Pivoting mid-build.** The first plan rendered a video, but a video isn't an app you can use. I switched to a playable game, and did it through the specs first so the repo stayed clean.
- **Art with no image model.** Every drawing is SVG or canvas code. It took many rounds of screenshots, including a ghost arm that looked like a bone.
- **Windows.** The first hooks used shell syntax that doesn't run in PowerShell 5.1, so they were rewritten to call `npm` and a small Node script.

## Accomplishments that I'm proud of

- One storyboard file really does build two different apps, a game and a book.
- Kiro drafted working storyboards for two real projects, including last year's Grand Prize winner, from only their GitHub URLs. Both passed validation on the first try.
- 180 tests, both apps live for both projects, no login, and it works on phones.

## What I learned

[In your own words. For example: what spec-driven work with Kiro felt like compared with how you usually code, and what a storyboard file taught you about handing work to an agent.]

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
github-actions
github-pages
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
[YouTube URL — must be Public and under 3:00]
```

## 8. Image gallery

Upload in this order. All are 1500×1000 (3:2) and in `docs/submission/screenshots/`:
1. `5-one-storyboard-two-demos.png`: the same scene in both apps. Use it as the thumbnail too.
2. `1-quest-station.png`: the game at a station with the "Press E to view" bubble.
3. `2-quest-panel.png`: an open station with numbered callouts.
4. `3-storybook-cover.png`: the Storybook cover.
5. `4-storybook-hotspot.png`: a Storybook spread with a hotspot note showing.
6. `interactionkit/4-storybook-hotspot.png`: the same app on Kiro InteractionKit, in its own colours.
7. `6-storyboard-yml.png`: the SpectreGram storyboard (theme block and first scenes), the one file both apps are built from.
8. `7-kiro-folder.png`: the `/.kiro` folder at the repo root (hooks, specs, steering, workflows).
9. `8-kiro-spec.png`: the Quest spec's requirements, with the `.kiro/specs/` tree open beside it.

These three are taken on GitHub. If you can, replace 7 or 9 with the same file open in the Kiro IDE, since judges look for Kiro on screen.

---

## 9. Submitter questions

### Category

```
Skeleton Crew
```

### Bonus prizes

```
Bonus Blog Prize
Social Blitz Prize
```
Only tick these once the posts are live. Do not tick Best Student Project, Best Startup, Best Ghost of Kiroween Past or Best Kiro Crew App.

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
Kiro built the skeleton and both apps, spec-first. All evidence is in /.kiro at the repo root.

KIRO IDE vs WEB
- Kiro IDE did the planning, specs and visual work. It drove a headless browser, took screenshots and looked at them, which caught bugs 180 unit tests could not: a ghost arm that looked like a bone, a tree hiding the character, and a back gesture that swallowed page swipes.
- Kiro Web built the first half of the game overnight in autonomous mode from one prompt pointing at AGENTS.md and the task list. It asked no questions, made one commit per task and opened a pull request. The difference: the IDE suited work that needed eyes on the screen; Web suited well-specified tasks that could run unattended.

SPEC-DRIVEN DEVELOPMENT
Four specs in .kiro/specs/ (storyboard-schema, storyboard-intake, quest, storybook), each with requirements.md, design.md and tasks.md. Each spec change was committed before the code that implements it, and tests name the requirement they check. When the project pivoted from a rendered video to a playable game, the pivot went through the specs first; the retired video specs stay in the repo marked superseded.
Compared with vibe coding: specs let work be handed off (Kiro Web built a whole batch overnight because "done" was already written down), made changing direction safe, and held the scope when new ideas came up. [Add a sentence in your own words.]

STEERING
- project-workflow.md (always included): hard rules, stack and scope caps, such as one character who walks and interacts with no combat.
- storyboard-drafting.md: how Kiro reads a project, picks screenshots, places callouts and writes narration in a storybook voice that stays factual.

AGENT HOOKS
- Validate Storyboard on Save: runs the validator when a storyboard is saved, so a broken storyboard is caught before any build.
- Test Validator on Schema Changes: runs the test suite when the schema or validator changes.
- Confirm File Deletions: asks the human before Kiro deletes a file.
- Session Context: briefs the agent on the project rules at session start.

WORKFLOWS
generate-storyboard takes a folder or GitHub URL and runs four agent steps: analyse, draft, validate until it passes, summarise for the human. Given only SpectreGram's GitHub URL it produced a 7-scene storyboard with real screenshots that passed validation first time and built both apps. It then did the same for Kiro InteractionKit, last year's Grand Prize winner, from its URL alone: 6 scenes, valid first time. A separate two-model review workflow reviewed the repo, and its findings drove fixes to the schema and hooks.

NOT USED
Kiro CLI, MCP, Powers, custom agents and property-based testing.
```

### Pre-existing code or work disclosure

```
All code was written during the Submission Period, mainly by Kiro. No pre-existing code was carried over. SpectreGram is my own Kiroween 2026 project, used here as a sample demo subject, not as part of this entry. The Kiro InteractionKit screenshots come from its public repository, Copyright (c) 2025 Harpita Pandian, used under the MIT License and credited in demos/interactionkit/CREDITS.md; the storyboard is not an official part of that project.
```

### Blog post URL

```
[URL — public, on a third-party platform, published before Dec 4 2:00 PM PT, and mentions it's part of the Kiroween 2026 hackathon]
```

### Social post URL

```
[URL — the post must start with #KiroweenHackathon26]
```

---

## Before you press Submit

- [ ] Every [bracket] is filled in or deleted.
- [ ] The video is Public, under 3:00, and plays in a private window.
- [ ] All the "Try it out" links open in a private window with no login.
- [ ] The repo shows the MIT license in its About section and `/.kiro` at the root.
- [ ] Deadline: Fri Dec 4, 2:00 PM PT.
