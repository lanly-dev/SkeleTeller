# demos/

One folder per project being demoed. Both apps build from any of them.

```
demos/
  <project>/
    storyboard.yml   the storyboard: Kiro drafts it, you trim it
    assets/          the screenshots it references, copied in by Kiro
    CREDITS.md       where the screenshots came from, if they are not yours
```

| Demo | Project | Live |
|---|---|---|
| `spectregram/` | [SpectreGram](https://github.com/lanly-dev/SpectreGram), a Kiroween 2026 entry | [Quest](https://lanly-dev.github.io/SkeleTeller/spectregram/quest/) · [Storybook](https://lanly-dev.github.io/SkeleTeller/spectregram/storybook/) |
| `interactionkit/` | [Kiro InteractionKit](https://github.com/Harpita-P/Kiro-InteractionKit), the Kiroween 2025 Grand Prize winner | [Quest](https://lanly-dev.github.io/SkeleTeller/interactionkit/quest/) · [Storybook](https://lanly-dev.github.io/SkeleTeller/interactionkit/storybook/) |

## Add a demo

Ask Kiro to draft a storyboard from your project's folder or GitHub URL into
`demos/<project>/storyboard.yml` (see `skeleton/README.md`). Then, from the repository root:

```bash
npm run validate -- demos/<project>/storyboard.yml
npm run dev -w apps/quest --demo=<project>
npm run dev -w apps/storybook --demo=<project>
```

To build every demo at once, grouped by project the same way as the live site:

```bash
npm run build:site        # writes sites/<project>/quest/ and sites/<project>/storybook/
```

When only one demo exists, `--demo` can be left out. Pushing to `main` publishes
every demo at `/<project>/quest/` and `/<project>/storybook/`.

For a minimal working example, see `skeleton/examples/taskflow/storyboard.yml`.
