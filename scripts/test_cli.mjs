// Zero-dependency CLI regression tests. Run with: node --test scripts/test_cli.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(ROOT, 'bin', 'fx.mjs');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'catalog', 'effects.json'), 'utf8'));
function fx(...args) {
  return spawnSync(process.execPath, [CLI, ...args], { cwd: ROOT, encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' } });
}
function json(...args) {
  const r = fx(...args);
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
}

test('help and version work without catalog side effects', () => {
  const help = fx('--help');
  assert.equal(help.status, 0);
  for (const cmd of ['list', 'search', 'info', 'export', 'validate']) assert.match(help.stdout, new RegExp(cmd));
  assert.equal(fx('version').stdout.trim(), '1.0.0');
  assert.match(fx('help', 'export').stdout, /--out/);
  assert.equal(fx().status, 0);
});

test('list returns all 43 effects and five featured', () => {
  const all = json('list', '--json');
  assert.equal(all.count, 43);
  assert.equal(all.effects.length, 43);
  assert.equal(new Set(all.effects.map((e) => e.id)).size, 43);
  const featured = json('list', '--featured', '--json');
  assert.equal(featured.count, 5);
  assert.deepEqual(new Set(featured.effects.map((e) => e.id)), new Set(['spotlight-secret', 'cursor-trail', 'fluid-ripples', 'particles-constellation', 'css-3d-tunnel-gallery']));
  const text = fx('list', '--category', 'scroll');
  assert.equal(text.status, 0);
  assert.match(text.stdout, /横向滚动画廊/);
  assert.doesNotMatch(text.stdout, /\x1b\[/);
});

test('categories match catalog counts', () => {
  const result = json('categories', '--json');
  assert.equal(result.count, 10);
  assert.equal(result.categories.reduce((sum, c) => sum + c.count, 0), 43);
  assert.equal(result.categories.find((c) => c.id === 'backgrounds').count, 5);
  assert.equal(fx('list', '--category', 'not-real').status, 2);
});

test('search supports Chinese, English, multiple AND terms and category filter', () => {
  const cn = json('search', '水波', '背景', '--json');
  assert.equal(cn.count, 1);
  assert.equal(cn.effects[0].id, 'fluid-ripples');
  const en = json('search', 'spotlight', '--json');
  assert.ok(en.count >= 2);
  assert.ok(en.effects.some((e) => e.id === 'spotlight-secret'));
  const scoped = json('search', 'canvas', '--category', 'backgrounds', '--json');
  assert.equal(scoped.count, 4);
  assert.deepEqual(new Set(scoped.effects.map((e) => e.id)), new Set(['particles-constellation', 'retro-crt-grain', 'fluid-ripples', 'breathing-grid-dots']));
  const none = json('search', 'zzzz-not-a-real-token', '--json');
  assert.equal(none.count, 0);
  assert.equal(fx('search').status, 2);
});

test('info --json includes integration metadata for all effects', () => {
  const one = json('info', 'cursor-trail', '--json');
  assert.equal(one.id, 'cursor-trail');
  assert.equal(one.category, 'cursor');
  assert.equal(one.categoryInfo.id, 'cursor');
  assert.equal(one.source, 'demos/cursor-trail.html');
  assert.ok(one.tune.length >= 2 && one.note.length > 20);
  for (const e of catalog.effects) {
    const info = json('info', e.id, '--json');
    assert.equal(info.title, e.title);
    assert.ok(info.bestFor.length && info.interaction.length && info.tech.length && info.tags.length && info.tune.length);
  }
  const bad = fx('info', 'flux-capacitor');
  assert.equal(bad.status, 2);
  assert.match(bad.stderr, /unknown effect/);
});

test('export emits the exact original HTML for every effect', () => {
  for (const e of catalog.effects) {
    const expected = fs.readFileSync(path.join(ROOT, e.file), 'utf8');
    const r = fx('export', e.id);
    assert.equal(r.status, 0, e.id);
    assert.equal(r.stdout, expected, `${e.id}: raw export differs`);
    assert.match(r.stdout, /<!DOCTYPE html>/i);
  }
  assert.equal(fx('copy', 'cursor-trail').stdout, fs.readFileSync(path.join(ROOT, 'demos', 'cursor-trail.html'), 'utf8'));
});

test('export --out creates folders, protects existing files and --force overwrites', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'fx-cli-'));
  try {
    const out = path.join(tmp, 'nested', 'my-page.html');
    const first = fx('export', 'spotlight-secret', '--out', out, '--json');
    assert.equal(first.status, 0, first.stderr);
    const meta = JSON.parse(first.stdout);
    assert.equal(meta.id, 'spotlight-secret');
    assert.equal(meta.out, out);
    assert.equal(fs.readFileSync(out, 'utf8'), fs.readFileSync(path.join(ROOT, 'demos', 'spotlight-secret.html'), 'utf8'));
    fs.writeFileSync(out, 'keep me');
    const blocked = fx('export', 'fluid-ripples', '--out', out);
    assert.equal(blocked.status, 2);
    assert.match(blocked.stderr, /refusing to overwrite/);
    assert.equal(fs.readFileSync(out, 'utf8'), 'keep me');
    const forced = fx('export', 'fluid-ripples', '--out', out, '--force');
    assert.equal(forced.status, 0, forced.stderr);
    assert.match(fs.readFileSync(out, 'utf8'), /交互式流体/);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test('path and root reveal real workspace files', () => {
  const p = fx('path', 'stickman-duel').stdout.trim();
  assert.ok(path.isAbsolute(p) && fs.existsSync(p) && p.endsWith(path.join('demos', 'stickman-duel.html')));
  assert.equal(fx('root').stdout.trim(), ROOT);
  assert.equal(json('path', 'fluid-ripples', '--json').path, path.join(ROOT, 'demos', 'fluid-ripples.html'));
});

test('unknown options and commands are rejected with non-zero exit', () => {
  assert.equal(fx('info', 'fluid-ripples', '--bogus').status, 2);
  assert.equal(fx('frobnicate').status, 2);
  assert.equal(fx('list', '--category').status, 2);
});

test('repository integrity validation passes', () => {
  const report = json('validate', '--json');
  assert.equal(report.ok, true, JSON.stringify(report.errors));
  assert.equal(report.stats.effects, 43);
  assert.equal(report.stats.demos, 43);
  assert.equal(report.stats.previews, 43);
  assert.equal(report.stats.references, 43);
  assert.equal(fx('validate').status, 0);
});
