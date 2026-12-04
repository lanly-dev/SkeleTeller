# SkeleTeller demo video script

**Length:** 2:27 (the limit is under 3:00).
**Structure:** contest intro (what Skeleton Crew means) → problem (why it's worth it) → what it is → how to use it → quick run of both outputs → close.
**Rules:** contest framing first, gameplay on screen by 0:18. No waiting on screen. Paste, don't type. No music you don't own. Full-screen browser (F11) so no tabs or bookmarks show.

Record each shot as its own clip. The voice-over is written to be read at a calm pace; each line fits its time slot.

---

## Intro: The contest (0:00–0:18)

### Shot 0: Title card (0:00–0:18)
- **On screen:** title card — the SkeleTeller icon and name, then the two lines below fade in.
- **Text:** `SkeleTeller` / `A Skeleton Crew entry — Kiroween 2026` / `Two applications. One skeleton.`
- **Voice-over:** "This is SkeleTeller — my Skeleton Crew entry for Kiroween 2026. Skeleton Crew means two applications sharing one skeleton. Here, the skeleton is one storyboard file — and the two applications it becomes are a game you can play, and a storybook you can read."

---

## Act 1: The problem and why it matters (0:18–0:48)

### Shot 1: Hook (0:18–0:25)
- **On screen:** SkeleTeller Quest. The ghost walks into an area, the "Press E to view" bubble appears, and the SpectreGram screenshot opens with its numbered callouts.
- **Text:** `A demo you can play.`
- **Voice-over:** "This is a demo of my app SpectreGram. You don't watch it. You walk through it."

### Shot 2: The problem (0:25–0:39)
- **On screen:** a plain GitHub README scrolling, a wall of text. Then a black card.
- **Text:** `Most projects never get a good demo.` then `Making one takes days.`
- **Voice-over:** "Most projects never get a good demo. Recording, editing and redoing it every time the app changes takes days, so people skip it, and visitors leave the README without ever seeing what the project does."

### Shot 3: The promise (0:39–0:48)
- **On screen:** split screen, the game on the left and the Storybook on the right, both showing the same scene.
- **Text:** `One file. Two demos. Drafted by Kiro.`
- **Voice-over:** "SkeleTeller fixes that. Kiro drafts one storyboard file from your project, and it becomes two demos: a game and a storybook."

---

## Act 2: What it is and how to use it (0:48–1:27)

### Shot 4: Step 1, point Kiro at a project (0:48–1:02)
- **On screen:** Kiro IDE chat. Paste `https://github.com/lanly-dev/SpectreGram` and start the `generate-storyboard` workflow. Jump-cut straight to the finished run summary.
- **Text:** `Step 1: give Kiro a folder or a GitHub URL`
- **Voice-over:** "Step one: give Kiro a project folder or a GitHub URL. A Kiro workflow reads the README, picks the best screenshots, writes the story and checks it."

### Shot 5: Step 2, the storyboard (1:02–1:16)
- **On screen:** `demos/spectregram/storyboard.yml` open in Kiro. Scroll past the theme block (mood, avatar, props) and two scenes with captions and callouts.
- **Text:** `Step 2: trim the storyboard`
- **Voice-over:** "Step two: read the draft and trim it. It's one plain YAML file: seven scenes, the captions, numbered callouts on each screenshot, and a theme that picks the character and the look."

### Shot 6: Step 3, the Kiro layer (1:16–1:27)
- **On screen:** the `.kiro/` folder in Kiro. Click `specs/quest/requirements.md`, then `hooks/validate-storyboard.json`, then `steering/storyboard-drafting.md`, about 3 seconds each. Then save the storyboard and show the hook's validation passing.
- **Text:** `Specs, hooks and steering in /.kiro`
- **Voice-over:** "The whole thing was built spec-first in Kiro. A hook validates the storyboard every time you save, and a steering doc teaches Kiro how to write one."

### Shot 7: Step 4, build (1:27–1:35)
- **On screen:** terminal. Paste `npm run build:site`. Jump-cut to the last line ("Built 2 demos (interactionkit, spectregram) into sites/"), then show the `sites/` folder in the explorer: `spectregram/quest/`, `spectregram/storybook/`, `interactionkit/quest/`, `interactionkit/storybook/`.
- **Text:** `Step 3: build. Both apps, no app code.`
- **Voice-over:** "Step three: build. One command turns every storyboard into both apps, and you never touch app code."

---

## Act 3: Quick run of the outputs (1:35–2:18)

### Shot 8: SkeleTeller Quest (1:35–1:48)
- **On screen:** reload the game so the counter starts at 0. Walk right, brush the pumpkin so it wobbles, press E next to it for the ghost's remark, open a station, close it, and see the check mark and `Seen 1 / 6`. Walk on to the exit and the confetti. Jump-cut the walking between areas.
- **Text:** `Output 1: a game. One area per feature.`
- **Voice-over:** "Output one is a game. Each area is one feature. Walk up to a screen to see it with its callouts. The ghost guides you, the props react, and the counter shows what you've seen."

### Shot 9: SkeleTeller Storybook (1:48–1:59)
- **On screen:** the cover, then turn a page. Tap a numbered hotspot so its note appears. Tap a drawn object so it reacts. Show the ghost guide's hint. Press Read aloud for two seconds.
- **Text:** `Output 2: a storybook. Read at your own pace.`
- **Voice-over:** "Output two is a storybook of the same story. Turn the pages yourself, tap a hotspot to learn what that part of the screen does, or have it read aloud."

### Shot 9b: Any project, even last year's winner (1:59–2:10)
- **On screen:** split screen, side by side. Left: the Kiro InteractionKit Quest — walk the purple-and-orange world to the Holo-Board station and open it so its numbered gesture list shows. Right: its Storybook, pages turning to the same Holo-Board chapter at the same time.
- **Text:** `Same apps. Another project: Kiro InteractionKit, Kiroween 2025 Grand Prize (MIT, Harpita Pandian)`
- **Voice-over:** "And it works on any project. This is last year's Grand Prize winner, drafted by Kiro from its GitHub URL alone. Same apps, its own look."

### Shot 10: Edit once, both change (2:10–2:18)
- **On screen:** split screen. Left: paste a new caption into `storyboard.yml` and save. Right: jump-cut to the rebuilt game and Storybook, both showing the new caption.
- **Text:** `Edit once. Both demos update.`
- **Voice-over:** "When your app changes, edit one line, rebuild, and both demos follow."

---

## Close (2:18–2:27)

### Shot 11: Call to action (2:18–2:27)
- **On screen:** the repo README with the two live links and the MIT license. End on a card.
- **Text:** `Open source, MIT` / `github.com/lanly-dev/SkeleTeller` / `Play: lanly-dev.github.io/SkeleTeller`
- **Voice-over:** "SkeleTeller is open source. Clone it, point Kiro at your project, and give it a demo people will actually try."

---

## Full voice-over (for reading or text-to-speech)

> This is SkeleTeller — my Skeleton Crew entry for Kiroween 2026. Skeleton Crew means two applications sharing one skeleton. Here, the skeleton is one storyboard file — and the two applications it becomes are a game you can play, and a storybook you can read.
>
> This is a demo of my app SpectreGram. You don't watch it. You walk through it.
>
> Most projects never get a good demo. Recording, editing and redoing it every time the app changes takes days, so people skip it, and visitors leave the README without ever seeing what the project does.
>
> SkeleTeller fixes that. Kiro drafts one storyboard file from your project, and it becomes two demos: a game and a storybook.
>
> Step one: give Kiro a project folder or a GitHub URL. A Kiro workflow reads the README, picks the best screenshots, writes the story and checks it.
>
> Step two: read the draft and trim it. It's one plain YAML file: seven scenes, the captions, numbered callouts on each screenshot, and a theme that picks the character and the look.
>
> The whole thing was built spec-first in Kiro. A hook validates the storyboard every time you save, and a steering doc teaches Kiro how to write one.
>
> Step three: build. One command turns every storyboard into both apps, and you never touch app code.
>
> Output one is a game. Each area is one feature. Walk up to a screen to see it with its callouts. The ghost guides you, the props react, and the counter shows what you've seen.
>
> Output two is a storybook of the same story. Turn the pages yourself, tap a hotspot to learn what that part of the screen does, or have it read aloud.
>
> And it works on any project. This is last year's Grand Prize winner, drafted by Kiro from its GitHub URL alone. Same apps, its own look.
>
> When your app changes, edit one line, rebuild, and both demos follow.
>
> SkeleTeller is open source. Clone it, point Kiro at your project, and give it a demo people will actually try.

---

## Prep checklist

- [ ] Run `npm run build:site` once beforehand, so the build shot is only a jump cut.
- [ ] Copy the GitHub URL and the new caption to the clipboard before recording, so you paste rather than type.
- [ ] Have a finished `generate-storyboard` run ready to cut to.
- [ ] Rehearse the game path in shot 8 once.
- [ ] After shot 10, undo the caption edit in `demos/spectregram/storyboard.yml` before committing anything.
- [ ] Final cut under 3:00. Upload as Public on YouTube and check it plays in a private window.
