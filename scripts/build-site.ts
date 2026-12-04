/**
 * Build every demo into one static site, grouped by project:
 *
 *   <out>/index.html                         landing page (.github/pages/index.html)
 *   <out>/<project>/quest/                   SkeleTeller Quest for demos/<project>/
 *   <out>/<project>/storybook/               SkeleTeller Storybook for the same storyboard
 *   <out>/quest/ and <out>/storybook/        redirects to the default demo (older links)
 *
 * Usage: npm run build:site [-- <out>]      (default out: sites/)
 * The default demo is $DEFAULT_DEMO when it exists, else the first demo.
 * With no demos yet, the skeleton sample is built as <out>/sample/.
 * The Pages workflow runs this same script, so local output matches the live site.
 */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { demoStoryboard, listDemos } from '../skeleton/src/demos';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.resolve(process.cwd(), process.argv[2] ?? 'sites');
const SAMPLE = 'skeleton/examples/taskflow/storyboard.yml';

/** App folder under apps/ and the route it is published at. */
const APPS = [
  { app: 'quest', route: 'quest' },
  { app: 'storybook', route: 'storybook' },
];

function run(args: string[]): void {
  const r = spawnSync('npm', args, { cwd: repoRoot, stdio: 'inherit', shell: process.platform === 'win32' });
  if (r.status !== 0) {
    console.error(`Failed: npm ${args.join(' ')}`);
    process.exit(r.status ?? 1);
  }
}

const demos = listDemos(repoRoot);
const builds = demos.length
  ? demos.map((name) => ({ name, storyboard: demoStoryboard(name) }))
  : [{ name: 'sample', storyboard: SAMPLE }];
if (!demos.length) console.log(`No demos yet, building the skeleton sample as /sample/`);

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const { name, storyboard } of builds) {
  for (const { app, route } of APPS) {
    console.log(`\n== ${name} / ${route} (from ${storyboard})`);
    // prepare resolves its path argument from the app folder.
    run(['run', 'prepare', '-w', `apps/${app}`, '--', `../../${storyboard}`]);
    run(['exec', '-w', `apps/${app}`, '--', 'vite', 'build', '--outDir', path.join(out, name, route), '--emptyOutDir']);
  }
}

fs.copyFileSync(path.join(repoRoot, '.github/pages/index.html'), path.join(out, 'index.html'));

const names = builds.map((b) => b.name);
const preferred = process.env.DEFAULT_DEMO;
const first = preferred && names.includes(preferred) ? preferred : names[0];
for (const { route } of APPS) {
  const target = `../${first}/${route}/`;
  fs.mkdirSync(path.join(out, route), { recursive: true });
  fs.writeFileSync(
    path.join(out, route, 'index.html'),
    `<!doctype html><meta charset="utf-8"><title>Moved</title><meta http-equiv="refresh" content="0; url=${target}">` +
      `<link rel="canonical" href="${target}"><script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>` +
      `<a href="${target}">Moved here</a>\n`,
  );
}
fs.writeFileSync(path.join(out, '.nojekyll'), '');

console.log(`\nBuilt ${names.length} demo${names.length === 1 ? '' : 's'} (${names.join(', ')}) into ${path.relative(process.cwd(), out) || '.'}/`);
console.log(`/quest/ and /storybook/ redirect to ${first}.`);
