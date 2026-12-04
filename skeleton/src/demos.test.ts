import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { demoStoryboard, listDemos, pickDemo } from './demos';

let root: string;

function addDemo(name: string, withStoryboard = true): void {
  fs.mkdirSync(path.join(root, 'demos', name), { recursive: true });
  if (withStoryboard) fs.writeFileSync(path.join(root, 'demos', name, 'storyboard.yml'), 'version: "1.0"\n');
}

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'skt-demos-'));
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

describe('listDemos', () => {
  it('is empty when there is no demos folder', () => {
    expect(listDemos(root)).toEqual([]);
  });

  it('lists only folders with a storyboard, sorted', () => {
    addDemo('spectregram');
    addDemo('interactionkit');
    addDemo('draft-without-storyboard', false);
    expect(listDemos(root)).toEqual(['interactionkit', 'spectregram']);
  });
});

describe('pickDemo', () => {
  it('uses an explicit path first, resolved against cwd', () => {
    addDemo('a');
    const r = pickDemo(root, { path: 'x/storyboard.yml', name: 'a', cwd: root });
    expect(r).toEqual({ ok: true, storyboard: path.join(root, 'x/storyboard.yml') });
  });

  it('uses a named demo', () => {
    addDemo('a');
    addDemo('b');
    expect(pickDemo(root, { name: 'b' })).toEqual({ ok: true, storyboard: path.join(root, demoStoryboard('b')) });
  });

  it('rejects an unknown name and lists the known demos', () => {
    addDemo('a');
    const r = pickDemo(root, { name: 'nope' });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.message).toContain('Known demos: a');
  });

  it('uses the only demo when there is exactly one', () => {
    addDemo('solo');
    expect(pickDemo(root, {})).toEqual({ ok: true, storyboard: path.join(root, demoStoryboard('solo')) });
  });

  it('asks for --demo when there are several', () => {
    addDemo('a');
    addDemo('b');
    const r = pickDemo(root, {});
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.message).toContain('--demo=<name>');
  });

  it('explains how to start when there are none', () => {
    const r = pickDemo(root, {});
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.message).toContain('demos/<project>/storyboard.yml');
  });
});
