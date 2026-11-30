# SkeleTeller demo video: script and shot list

Target length: 2:40 (hard limit under 3:00). Public on YouTube.
Record each shot as its own clip so any one can be redone. Browser in full screen
(F11) so no browser chrome or bookmarks show. No music, or only music you made or
hold rights to. No third-party logos on screen.

Voice-over is optional. If you skip it, the on-screen text carries the points.

| # | Time | On screen | On-screen text | Voice-over |
|---|---|---|---|---|
| 1 | 0:00–0:12 | Quest: the ghost walks into Area 2, the "Press E to view" bubble shows, the panel opens on the SpectreGram screenshot. | **One storyboard file. A game and a storybook.** | "This is a demo of my project SpectreGram, and you can play it." |
| 2 | 0:12–0:20 | Hard cut to the Storybook cover, then one page turn. | **Same story, page by page.** | "And this is the same demo as a storybook. Both came from one file." |
| 3 | 0:20–0:35 | Kiro IDE: `demo/storyboard.yml` open. Scroll slowly past the theme block and two scenes. | **demo/storyboard.yml: 7 scenes, a theme, callouts** | "Making demos is slow. SkeleTeller turns a project's story into one storyboard file, then builds both apps from it." |
| 4 | 0:35–0:55 | Kiro: the `generate-storyboard` workflow given only `https://github.com/lanly-dev/SpectreGram`. Cut straight to the finished run summary. Do not show waiting. | **Kiro drafts it from a GitHub URL** | "I don't write the storyboard by hand. I give Kiro a folder or a GitHub URL, and a workflow reads the project, picks screenshots, drafts the storyboard and validates it." |
| 5 | 0:55–1:10 | Kiro: `.kiro/` tree expanded. Click `specs/demo-game/requirements.md`, then `hooks/validate-storyboard.json`, then `steering/storyboard-drafting.md`. About 4 seconds each. | **Specs → hooks → steering, all in /.kiro** | "Every part was built spec-first in Kiro. A hook validates the storyboard each time I save, and a steering doc teaches Kiro how to draft one." |
| 6 | 1:10–1:45 | Quest play: walk through two areas, brush the pumpkin (it wobbles), press E for the quip, open a station, close it and see the check mark and "Seen 2 / 6", reach the exit and the confetti. | **Walk. Look. Learn the project.** | "In the game, each area is one feature. Walk up to a screen to see it with its callouts. The ghost guides you, the props react, and the counter tracks what you've seen." |
| 7 | 1:45–2:15 | Storybook: turn two pages, tap a numbered hotspot to reveal its note, tap a page object so it reacts, show the guide ghost bubble, press read aloud for two seconds. | **Tap the art. It answers.** | "The storybook is for reading at your own pace. Tap a hotspot to read about that part of the screen, or turn on read aloud." |
| 8 | 2:15–2:30 | Split screen. Left: change one caption in `storyboard.yml` and save (the validate hook fires). Right: after the rebuild, the new caption shows in both apps. Jump-cut the build. | **Edit once. Both apps change.** | "Change the story once, rebuild, and both apps follow." |
| 9 | 2:30–2:40 | README in the repo with the two live URLs and the MIT badge. | **Open source, MIT. Clone it, point Kiro at your project.** github.com/lanly-dev/SkeleTeller | "It's open source. Clone it, point Kiro at your own project, and get both demos." |

## Before recording

- Rehearse shot 6 once so the path through the game is quick.
- For shot 8, prepare the edited caption in the clipboard; paste it, don't type it.
- Pre-build both apps so shot 8 only needs a cut, not a wait.
- Reset the game (reload) before shot 6 so the counter starts at 0.

## After recording

- Jump-cut every pause longer than half a second.
- Check the final length is under 3:00 in the YouTube upload, not only in the editor.
- Set the video to Public, then open the link in a private window to confirm it plays.
