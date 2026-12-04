import fs from 'node:fs';
import path from 'node:path';

/** Folder, relative to the repository root, that holds one subfolder per demo. */
export const DEMOS_DIR = 'demos';

/** Names of the demos that have a storyboard: each `demos/<name>/storyboard.yml`, sorted. */
export function listDemos(repoRoot: string): string[] {
  const dir = path.join(repoRoot, DEMOS_DIR);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(dir, d.name, 'storyboard.yml')))
    .map((d) => d.name)
    .sort();
}

/** Path of a demo's storyboard, relative to the repository root, with forward slashes. */
export function demoStoryboard(name: string): string {
  return `${DEMOS_DIR}/${name}/storyboard.yml`;
}

export type DemoPick = { ok: true; storyboard: string } | { ok: false; message: string };

/**
 * Choose the storyboard to build. An explicit path wins, then a demo name
 * (`--demo=<name>`), then the only demo when there is exactly one.
 * The returned path is absolute.
 */
export function pickDemo(repoRoot: string, opts: { path?: string; name?: string; cwd?: string }): DemoPick {
  if (opts.path) return { ok: true, storyboard: path.resolve(opts.cwd ?? process.cwd(), opts.path) };
  const demos = listDemos(repoRoot);
  if (opts.name) {
    if (demos.includes(opts.name)) return { ok: true, storyboard: path.join(repoRoot, demoStoryboard(opts.name)) };
    const known = demos.length ? `Known demos: ${demos.join(', ')}.` : 'There are no demos yet.';
    return { ok: false, message: `No storyboard at ${demoStoryboard(opts.name)}. ${known}` };
  }
  if (demos.length === 1) return { ok: true, storyboard: path.join(repoRoot, demoStoryboard(demos[0])) };
  if (!demos.length) {
    return { ok: false, message: `No storyboard found. Draft one into ${demoStoryboard('<project>')}, or pass a storyboard path.` };
  }
  return { ok: false, message: `Several demos found (${demos.join(', ')}). Pick one with --demo=<name>.` };
}
