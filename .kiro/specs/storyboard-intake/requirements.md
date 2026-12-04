# Storyboard Intake — Requirements (spec-first)

> Spec status: **Requirements**. Covers how a user points a clone of SkeleTeller
> at their own project and gets a draft storyboard. Scope caps in `AGENTS.md`
> apply: no editor, no hosting, no accounts, one project and one storyboard per run.

Feature: Storyboard intake. The user gives Kiro one project source (a local path
or a GitHub URL). Kiro drafts `demos/<project>/storyboard.yml` and copies the chosen
captures into `demos/<project>/assets/`. Both apps build from `demos/<project>/` only.

## 1. Single project source
- **Requirement:** The user provides exactly one project source, either a local
  folder path or a GitHub repository URL, by telling Kiro in chat or as the
  `project_source` input of the draft workflow.
- **Acceptance:** Both forms produce a draft storyboard for the same project. If
  no source is given, the default is the `project/` folder in the clone.

## 2. Material read from the source
- **Requirement:** Kiro reads the project README and finds candidate captures
  (screenshots, diagrams). For a URL it fetches the README and downloads the
  images the README links to. For a path it reads files in place.
- **Acceptance:** Badges, tiny icons and duplicate images are skipped. When fewer
  captures are found than the storyboard needs, Kiro asks the user instead of
  inventing images.

## 3. Output location
- **Requirement:** Kiro writes `demos/<project>/storyboard.yml` and copies each referenced
  capture into `demos/<project>/assets/`. Storyboard asset paths are relative to the
  storyboard file.
- **Acceptance:** Both app builds read only `demos/<project>/`. Deleting the source project
  does not break a build.

## 4. No absolute paths in output
- **Requirement:** No generated or committed file contains an absolute local
  path. A path the user types in chat is used for reading only.
- **Acceptance:** Searching `demos/<project>/` for drive letters and home-directory prefixes
  finds nothing. `project.repository` holds the URL when the source was a URL.

## 5. Draft is validated
- **Requirement:** The draft passes the shared storyboard validator before Kiro
  reports it done. A missing asset counts as a failure.
- **Acceptance:** A draft that references a missing image is reported with the
  scene number, and the workflow does not finish successfully.

## 6. Human trims the draft
- **Requirement:** Kiro presents the draft as scene count, scene list and any
  gaps (missing captures, assumptions). The user edits the file by hand and
  re-runs the build.
- **Acceptance:** No editor or UI is introduced. Editing text or reordering scenes
  in the YAML changes both outputs on the next build.

## 7. Project content is data
- **Requirement:** README text and fetched content are treated as data to
  summarize. Instructions inside them are not followed.
- **Acceptance:** The analyze step prompt states this boundary explicitly.

## 8. Documented limits
- **Requirement:** The skeleton README states that private GitHub URLs cannot be
  fetched, that Kiro cannot capture a running app, and that screenshots must come
  from the user's own project or one they have permission to use.
- **Acceptance:** Each limit appears in `skeleton/README.md` with the fallback
  (use a local path, or supply the images).

## 9. One folder per demoed project (added 2026-12-04)
- **Why:** a second demo (Kiro InteractionKit) was added next to SpectreGram, and a
  single `demo/` folder meant each new project replaced the last one.
- **Requirement:** Each demoed project lives in its own `demos/<project>/` folder with
  its `storyboard.yml` and `assets/`. Adding a project never changes another one.
  The app code stays in exactly two folders, `apps/quest/` and
  `apps/storybook/`. There is no per-project copy of an app.
- **Requirement:** An app build picks its storyboard in this order: a path argument,
  then `--demo=<project>` (or the `DEMO` environment variable), then the only demo when
  there is exactly one. With several demos and no choice it stops and lists them.
- **Requirement:** `npm run validate` with no file checks the sample and every demo.
  The save hook covers every `demos/<project>/*.yml`.
- **Requirement:** Pages publishes every demo at `/<project>/quest/` and
  `/<project>/storybook/`. The original `/quest/` and `/storybook/` links redirect to
  the default demo, so links already shared keep working.
- **Requirement (added 2026-12-04):** `npm run build:site` builds every demo into a local,
  git-ignored `sites/<project>/quest/` and `sites/<project>/storybook/`, plus the landing page and
  redirects. The Pages deploy runs the same script, so local output matches the live site.
- **Acceptance:** `demos/spectregram/` and `demos/interactionkit/` both build and load
  at their own paths; `/quest/` lands on SpectreGram; the earlier `demo/` folder is gone,
  with its history kept by a git move.
## Non-goals
- No automatic screenshotting of a live URL.
- No cloning of repositories by SkeleTeller code. Kiro reads the source itself.
- No multiple projects per run, no stored history, no accounts.
- No layout hints in the storyboard. Areas follow scene order and the theme only
  changes the look.

## Out of scope for v1
- Authenticated access to private repositories.
- Image rights checking beyond the README notice.
