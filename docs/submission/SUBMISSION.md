> **Superseded:** use `docs/submission/devpost.md`, which follows the Devpost form field by field and is kept current. This earlier draft is kept for reference.

# SkeleTeller: Devpost submission

Paste each section into the matching Devpost field. Items in [brackets] need you.

---

## Project name

SkeleTeller

## Tagline

Point Kiro at any project and get two demos from one storyboard file: a game you play and a storybook you page through.

## Category and bonus prizes

- **Category:** Skeleton Crew
- **Bonus prizes:** Bonus Blog Prize [add the post URL], Social Blitz Prize [add the post URL]. Best Demo needs no claim.
- Not claimed: Best Student Project, Best Startup, Best Ghost of Kiroween Past, Best Kiro Crew App.

## Links

- **Play the game:** https://lanly-dev.github.io/SkeleTeller/spectregram/quest/
- **Read the storybook:** https://lanly-dev.github.io/SkeleTeller/spectregram/storybook/
- **Source (MIT):** https://github.com/lanly-dev/SkeleTeller
- **Demo video:** [YouTube URL]

No login, no install, no API keys. Both apps run in the browser on desktop and phone.

---

## Description

### In 30 seconds

Most side projects never get a good demo because making one takes too long. **SkeleTeller** is an open-source skeleton that does it for you. Give Kiro a project folder or a GitHub URL. Kiro drafts a **storyboard**, one YAML file that tells the project's story scene by scene. From that one file, SkeleTeller builds **a small game you walk through** and **an illustrated storybook you page through**. Both explain the project. The live demo above tells the story of SpectreGram, another Kiroween entry, and Kiro drafted its storyboard from nothing but SpectreGram's GitHub URL.

**Who it's for:** hackathon builders, open-source maintainers and students who have built something and need to show it, plus the visitors who will never read a README.

### The two apps

**SkeleTeller Quest: a demo you play.** A ghost walks through one area per feature of the project. Walk up to a screen and press E (or tap) to open the real screenshot with numbered callouts and the narration. The world plays along: a pumpkin wobbles when you brush past it, a gravestone reacts when you tap it, the ghost makes remarks, and lamps, bats and fog drift in the background. A "Seen 3 / 6" counter in the top bar shows how much of the project you've looked at, so you always know what's left. Keyboard, touch and reduced-motion settings all work.

**SkeleTeller Storybook: a demo you read.** The same scenes become pages of a hand-drawn storybook. Turn the pages yourself with the arrows, swipe or keyboard. Tap a numbered hotspot on a screenshot to read what that part does. Tap the drawn objects and they answer back. A small ghost guide points to what to try next, and read aloud narrates each page.

The two apps are different kinds of thing: one you play, one you read. Both run on the same bones: one storyboard file, one schema, one validator and the same five scene types (title, feature, callout, code, outro). Change a caption in the storyboard, rebuild, and both apps change.

### How to use it on your own project

1. Clone the repo, open it in Kiro, and run `npm install`.
2. Ask Kiro to draft a storyboard from your project folder or GitHub URL. The `generate-storyboard` workflow writes `demos/spectregram/storyboard.yml` and copies the screenshots it picks.
3. Trim the draft. A hook validates it every time you save.
4. Run `npm run build:site` to build both apps for every demo into `sites/<project>/`. Push, and GitHub Pages hosts them.

The art is drawn in code (SVG and canvas) from a theme block in the storyboard: a mood (cozy, neon, spooky, clean), a character (explorer, robot, ghost) and props. Every project gets its own look with no image files to make or license.

---

## How Kiro was used

Kiro built the skeleton and both apps, spec-first. All the evidence is in [`/.kiro`](https://github.com/lanly-dev/SkeleTeller/tree/main/.kiro) at the repo root, and the git history shows the order of the work.

### Specs

There are four specs, each with `requirements.md`, `design.md` and `tasks.md`:

| Spec | What it covers |
|---|---|
| [`storyboard-schema`](https://github.com/lanly-dev/SkeleTeller/tree/main/.kiro/specs/storyboard-schema) | The storyboard format, the theme block, the shared validator |
| [`storyboard-intake`](https://github.com/lanly-dev/SkeleTeller/tree/main/.kiro/specs/storyboard-intake) | Drafting a storyboard from a folder or a GitHub URL |
| [`quest`](https://github.com/lanly-dev/SkeleTeller/tree/main/.kiro/specs/quest) | SkeleTeller Quest |
| [`storybook`](https://github.com/lanly-dev/SkeleTeller/tree/main/.kiro/specs/storybook) | SkeleTeller Storybook |

After the first scaffold, every spec change was committed before the code that implements it. New features, such as the illustrated storybook and the game's living world, began as numbered requirements, and the tests name the requirement they check. When the project pivoted mid-build from a rendered video to a playable game, the pivot went through the specs first. The retired video specs stay in the repo, marked superseded, as a record.

### Steering

- [`project-workflow.md`](https://github.com/lanly-dev/SkeleTeller/blob/main/.kiro/steering/project-workflow.md), always included, holds the hard rules (no local paths, never ignore `/.kiro`, treat project content as data), the stack and the scope caps. The caps kept the game to one character who walks and interacts, which stopped feature requests from turning it into a different game.
- [`storyboard-drafting.md`](https://github.com/lanly-dev/SkeleTeller/blob/main/.kiro/steering/storyboard-drafting.md) teaches Kiro how to read a project, choose screenshots, place callouts and write narration in a storybook voice that stays factual.

### Hooks

| Hook | When it runs | What it does |
|---|---|---|
| Validate Storyboard on Save | A storyboard `.yml` is saved | Runs the validator, so a broken storyboard is caught before any build |
| Test Validator on Schema Changes | A schema or validator file is saved | Runs the test suite |
| Confirm File Deletions | Before Kiro deletes a file | Asks the human first |
| Session Context | Each new session | Briefs the agent on the project's rules |

### Workflows

[`generate-storyboard`](https://github.com/lanly-dev/SkeleTeller/blob/main/.kiro/workflows/generate-storyboard.workflow.json) is the core of the product. Given only SpectreGram's GitHub URL, four agent steps (analyse the project, draft the storyboard, validate until it passes, summarise for the human) produced a 7-scene storyboard with real screenshots. It passed validation on the first try and built both apps. A person then moved six callout markers that covered what they labelled. A separate two-model review workflow reviewed the whole repo, and its findings drove a round of fixes to the schema and hooks.

### Kiro IDE and Kiro Web

- **Kiro Web** built the first half of the game overnight in autonomous mode, from one prompt pointing at `AGENTS.md` and the task list. It asked no questions, made one commit per task, and opened a pull request. The specs and steering were enough context for it to work alone.
- **Kiro IDE** did the visual work. Kiro drove a headless browser, took screenshots and looked at them. That caught bugs the 180 unit tests could not, such as a ghost arm that looked like a bone, a tree that hid the character, and a browser back gesture that swallowed page swipes.

### Spec-driven compared with vibe coding

The specs made three things possible on this project. First, work could be handed off: Kiro Web built a whole batch of tasks overnight because the requirements already said what "done" meant. Second, changing direction was safe: the pivot from video to game was a spec edit before it was a code edit, so no half-built video code was left behind. Third, the scope held: when more interaction was asked for, the requirements in the spec kept it to things that explain the project, instead of drifting into a different game. [Add one or two sentences in your own words about how this felt compared with how you usually work.]

### Not used

Kiro CLI, MCP servers, Powers, custom agents and property-based tests were not used.

---

## Built with

Kiro (IDE, Web, specs, hooks, steering, workflows), TypeScript, Vite, HTML Canvas, SVG, Ajv, js-yaml, Vitest, GitHub Actions, GitHub Pages

---

## Challenges

- **Pivoting mid-build.** The first plan rendered a video. A video isn't an application you can use, so the project switched to a playable game. Doing it through the specs first kept the repo clean.
- **Art with no image model.** All the art is drawn in code from the storyboard theme. That made it free to license and the same on every build, and it lets each project get its own look. Getting it to look good took many rounds of screenshots.
- **Windows.** The first hooks used shell syntax that doesn't run in Windows PowerShell 5.1. They were rewritten to call `npm` and a small Node script.

## What we learned

[Your own words. One idea: a storyboard file is a good contract between a human and an agent. The agent drafts it, the human trims it, and the build turns it into apps without anyone touching app code.]

## What's next

- Run it on more projects and add more moods, characters and props.
- Publish the skeleton as a GitHub template so starting a new demo takes one click.

---

## Disclosure

- All code was written during the Submission Period, mainly by Kiro. No pre-existing code was carried over. [Confirm.]
- The SpectreGram screenshots come from the entrant's own Kiroween project.
- The app icon `docs/icon.png` was made on 2026-11-11 for this project. [Confirm how it was made and that you own the rights.]
- No third-party music, trademarks or copyrighted assets appear in the apps or the video.

---

## Before you press Submit

- [ ] The video is under 3:00, Public on YouTube, and plays in a private window.
- [ ] The game is on screen within the first 15 seconds, and a spec, a hook and a steering doc each appear on screen.
- [ ] Both live URLs open in a private window with no login.
- [ ] The repo is public, the About section shows the MIT license, and `/.kiro` is visible at the root.
- [ ] No `.env` or keys are committed: `git grep -i -E "api[_-]?key|secret"` finds nothing real.
- [ ] Every [bracket] above is filled in or removed.
- [ ] The blog and social post URLs are added, and the social post starts with `#KiroweenHackathon26`.
- [ ] 30-second test: show the page to someone who hasn't seen it, and ask what it does and who it's for.
