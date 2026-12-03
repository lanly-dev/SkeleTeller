# SkeleTeller demo video script

**Length:** about 2:20 (the limit is under 3:00).
**Structure:** problem (why it's worth it) → what it is → how to use it → quick run of both outputs → close.
**Rules:** gameplay on screen by 0:10. No waiting on screen. Paste, don't type. No music you don't own. Full-screen browser (F11) so no tabs or bookmarks show.

Record each shot as its own clip. The voice-over is written to be read at a calm pace; each line fits its time slot.

---

## Act 1: The problem and why it matters (0:00–0:36)

### Shot 1: Hook (0:00–0:10)
- **On screen:** SkeleTeller Quest. The ghost walks into an area, the "Press E to view" bubble appears, and the SpectreGram screenshot opens with its numbered callouts.
- **Text:** `A demo you can play.`
- **Voice-over:** "This is a demo of my app SpectreGram. You don't watch it. You walk through it."

### Shot 2: The problem (0:10–0:26)
- **On screen:** a plain GitHub README scrolling, a wall of text. Then a black card.
- **Text:** `Most projects never get a good demo.` then `Making one takes days.`
- **Voice-over:** "Most projects never get a good demo. Recording, editing and redoing it every time the app changes takes days, so people skip it, and visitors leave the README without ever seeing what the project does."

### Shot 3: The promise (0:26–0:36)
- **On screen:** split screen, the game on the left and the Storybook on the right, both showing the same scene.
- **Text:** `One file. Two demos. Drafted by Kiro.`
- **Voice-over:** "SkeleTeller fixes that. Kiro drafts one storyboard file from your project, and it becomes two demos: a game and a storybook."

---

## Act 2: What it is and how to use it (0:36–1:26)

### Shot 4: Step 1, point Kiro at a project (0:36–0:51)
- **On screen:** Kiro IDE chat. Paste `https://github.com/lanly-dev/SpectreGram` and start the `generate-storyboard` workflow. Jump-cut straight to the finished run summary.
- **Text:** `Step 1: give Kiro a folder or a GitHub URL`
- **Voice-over:** "Step one: give Kiro a project folder or a GitHub URL. A Kiro workflow reads the README, picks the best screenshots, writes the story and checks it."

### Shot 5: Step 2, the storyboard (0:51–1:06)
- **On screen:** `demo/storyboard.yml` open in Kiro. Scroll past the theme block (mood, avatar, props) and two scenes with captions and callouts.
- **Text:** `Step 2: trim the storyboard`
- **Voice-over:** "Step two: read the draft and trim it. It's one plain YAML file: seven scenes, the captions, numbered callouts on each screenshot, and a theme that picks the character and the look."

### Shot 6: Step 3, the Kiro layer (1:06–1:18)
- **On screen:** the `.kiro/` folder in Kiro. Click `specs/demo-game/requirements.md`, then `hooks/validate-storyboard.json`, then `steering/storyboard-drafting.md`, about 3 seconds each. Then save the storyboard and show the hook's validation passing.
- **Text:** `Specs, hooks and steering in /.kiro`
- **Voice-over:** "The whole thing was built spec-first in Kiro. A hook validates the storyboard every time you save, and a steering doc teaches Kiro how to write one."

### Shot 7: Step 4, build (1:18–1:26)
- **On screen:** terminal. Paste `npm run build -w apps/demo-game` and `npm run build -w apps/slide-walkthrough`. Jump-cut to both builds finished.
- **Text:** `Step 3: build. Both apps, no app code.`
- **Voice-over:** "Step three: build. Both apps come out of the same file, and you never touch app code."

---

## Act 3: Quick run of the outputs (1:26–2:12)

### Shot 8: SkeleTeller Quest (1:26–1:44)
- **On screen:** reload the game so the counter starts at 0. Walk right, brush the pumpkin so it wobbles, press E next to it for the ghost's remark, open a station, close it, and see the check mark and `Seen 1 / 6`. Walk on to the exit and the confetti. Jump-cut the walking between areas.
- **Text:** `Output 1: a game. One area per feature.`
- **Voice-over:** "Output one is a game. Each area is one feature. Walk up to a screen to see it with its callouts. The ghost guides you, the props react, and the counter shows what you've seen."

### Shot 9: SkeleTeller Storybook (1:44–2:02)
- **On screen:** the cover, then turn a page. Tap a numbered hotspot so its note appears. Tap a drawn object so it reacts. Show the ghost guide's hint. Press Read aloud for two seconds.
- **Text:** `Output 2: a storybook. Read at your own pace.`
- **Voice-over:** "Output two is a storybook of the same story. Turn the pages yourself, tap a hotspot to learn what that part of the screen does, or have it read aloud."

### Shot 10: Edit once, both change (2:02–2:12)
- **On screen:** split screen. Left: paste a new caption into `storyboard.yml` and save. Right: jump-cut to the rebuilt game and Storybook, both showing the new caption.
- **Text:** `Edit once. Both demos update.`
- **Voice-over:** "When your app changes, edit one line, rebuild, and both demos follow."

---

## Close (2:12–2:22)

### Shot 11: Call to action
- **On screen:** the repo README with the two live links and the MIT license. End on a card.
- **Text:** `Open source, MIT` / `github.com/lanly-dev/SkeleTeller` / `Play: lanly-dev.github.io/SkeleTeller`
- **Voice-over:** "SkeleTeller is open source. Clone it, point Kiro at your project, and give it a demo people will actually try."

---

## Full voice-over (for reading or text-to-speech)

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
> Step three: build. Both apps come out of the same file, and you never touch app code.
>
> Output one is a game. Each area is one feature. Walk up to a screen to see it with its callouts. The ghost guides you, the props react, and the counter shows what you've seen.
>
> Output two is a storybook of the same story. Turn the pages yourself, tap a hotspot to learn what that part of the screen does, or have it read aloud.
>
> When your app changes, edit one line, rebuild, and both demos follow.
>
> SkeleTeller is open source. Clone it, point Kiro at your project, and give it a demo people will actually try.

---

## Prep checklist

- [ ] Pre-build both apps, so the build shot is only a jump cut.
- [ ] Copy the GitHub URL and the new caption to the clipboard before recording, so you paste rather than type.
- [ ] Have a finished `generate-storyboard` run ready to cut to.
- [ ] Rehearse the game path in shot 8 once.
- [ ] After shot 10, undo the caption edit in `demo/storyboard.yml` before committing anything.
- [ ] Final cut under 3:00. Upload as Public on YouTube and check it plays in a private window.
