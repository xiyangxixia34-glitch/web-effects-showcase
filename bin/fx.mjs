#!/usr/bin/env node
/**
 * web-effects-showcase CLI — zero dependencies, Node.js >= 18.
 * Discovery, exact source export and integrity checks for AI agents and humans.
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CATALOG_PATH = path.join(ROOT, 'catalog', 'effects.json');
let COLOR = Boolean(process.stdout.isTTY) && !('NO_COLOR' in process.env);
const paint = (code, s) => COLOR ? `\x1b[${code}m${s}\x1b[0m` : String(s);
const bold = (s) => paint('1', s);
const dim = (s) => paint('2', s);
const cyan = (s) => paint('36', s);
const lime = (s) => paint('92', s);
const yellow = (s) => paint('33', s);

const HELP = `${bold('FX INDEX')} ${dim('·')} Web Effects Showcase ${dim('v1.0.0')}

给 AI Agent 和开发者用的网页特效发现 / 导出工具。无需安装依赖。

${bold('USAGE')}
  node bin/fx.mjs <command> [options]
  ${dim('（npm link 之后也可以直接用 fx <command>）')}

${bold('COMMANDS')}
  list [--category <id>] [--featured]     列出全部特效，可用分类和精选过滤
  search <关键词...> [--category <id>]    检索中英文标题、标签、用途、调参点（多个词为 AND）
  info <id> [--json]                      查看完整参考卡：用途、交互、技术、调参点、注意事项
  export <id> [--out <file>] [--force]    导出完整单文件 HTML；省略 --out 时写到标准输出
  copy <id>                               同 export（写到标准输出，方便管道/重定向）
  path <id>                               打印特效单文件 HTML 的绝对路径
  categories                              列出 10 个分类及数量
  validate [--json]                       校验目录、源文件、预览图、生成物与文档完整性
  root                                    打印仓库根目录的绝对路径
  help [command]                          查看总帮助或某个命令的帮助
  version                                 查看版本

${bold('COMMON OPTIONS')}
  --json            机器可读输出（list / search / info / validate / categories）
  --category <id>   cursor | typography | cards | scroll | transitions
                    backgrounds | physics | spatial | ui | fun
  --featured        只返回 5 个重点推荐
  --out <file>      导出路径（相对当前目录或绝对路径）
  --force           允许覆盖已存在的导出文件
  -h, --help        帮助          --version  版本
  --no-color        关闭彩色输出（也支持环境变量 NO_COLOR=1）

${bold('EXAMPLES')}
  node bin/fx.mjs list --featured
  node bin/fx.mjs search 水波 背景
  node bin/fx.mjs search "particles" --category backgrounds
  node bin/fx.mjs info cursor-trail
  node bin/fx.mjs export fluid-ripples --out my-page/fluid.html
  node bin/fx.mjs export spotlight-secret > secret.html
  node bin/fx.mjs validate --json

${bold('AGENT CONTRACT')}
  1. 先用 search/list 找到 1–3 个候选，再用 info 阅读调参点与集成注意。
  2. 用 export 或 path 取得完整原始 HTML；不要凭空重写既有效果。
  3. 以最终产物为目标：新页面可直接改写文案/配色；集成已有项目时只抽取必要结构并遵守其技术栈。
  4. 预览图仅作静态展示；真实交互与常量以 demos/<id>.html 为准。
`;

const COMMAND_HELP = {
  list: '用法：fx list [--category <id>] [--featured] [--json]',
  search: '用法：fx search <关键词...> [--category <id>] [--json]\n多个关键词按 AND 匹配，大小写不敏感，匹配标题、英文名、标签、摘要、交互、技术、可调项。',
  info: '用法：fx info <id> [--json]\n显示人工整理的参考卡；源码定位包含文件路径、行号及预览图。',
  export: '用法：fx export <id> [--out <file>] [--force]\n默认把完整 UTF-8 HTML 写到 stdout；--out 写入文件，已存在时需 --force。\ncopy <id> 为只输出到 stdout 的别名。',
  copy: '用法：fx copy <id>\n把完整单文件 HTML 写到 stdout（Windows PowerShell 重定向若出现编码问题请改用 export --out）。',
  path: '用法：fx path <id> [--json]',
  categories: '用法：fx categories [--json]',
  validate: '用法：fx validate [--json]',
  root: '用法：fx root',
  help: '用法：fx help [command]',
  version: '用法：fx version',
};

function fail(message) {
  process.stderr.write(`${paint('31', 'fx:')} ${message}\n`);
  process.exit(2);
}

function loadCatalog() {
  try {
    return JSON.parse(fs.readFileSync(CATALOG_PATH, 'utf8').replace(/^\uFEFF/, ''));
  } catch (error) {
    fail(`cannot load catalog/effects.json: ${error.message}`);
  }
}

function parseArgs(argv) {
  const values = new Set(['category', 'out']);
  const booleans = new Set(['json', 'featured', 'force', 'help', 'version', 'no-color']);
  const aliases = { '-h': 'help', '-v': 'version' };
  const opts = {};
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--') { positional.push(...argv.slice(i + 1)); break; }
    if (arg.startsWith('-')) {
      const raw = arg.replace(/^--?/, '');
      const eq = raw.indexOf('=');
      const name = aliases[raw] || aliases[`-${raw}`] || (eq >= 0 ? raw.slice(0, eq) : raw);
      if (booleans.has(name)) {
        if (eq >= 0) fail(`option ${arg} does not take a value`);
        opts[camel(name)] = true;
      } else if (values.has(name)) {
        const value = eq >= 0 ? raw.slice(eq + 1) : argv[++i];
        if (value === undefined || value === '') fail(`option --${name} needs a value`);
        opts[camel(name)] = value;
      } else {
        fail(`unknown option ${arg}`);
      }
    } else {
      positional.push(arg);
    }
  }
  return { opts, positional };
}

function camel(s) { return s.replace(/-([a-z])/g, (_, c) => c.toUpperCase()); }
function brief(e) {
  return { id: e.id, title: e.title, en: e.en, category: e.category, version: e.version, featured: Boolean(e.featured), summary: e.summary, tags: e.tags, file: e.file };
}
function jsonOut(value) { process.stdout.write(JSON.stringify(value, null, 2) + '\n'); }
function requireId(positional, catalog, key = 'id') {
  const id = positional[0];
  if (!id) fail(`missing <${key}>`);
  const effect = catalog.effects.find((e) => e.id === id);
  if (!effect) {
    const guess = catalog.effects.filter((e) => e.id.includes(id.toLowerCase()) || e.title.includes(id)).slice(0, 4);
    fail(`unknown effect "${id}"${guess.length ? ` — did you mean: ${guess.map((e) => e.id).join(', ')}?` : ''}\nRun "fx list" to see all 43 ids.`);
  }
  return effect;
}
function categoryOf(catalog, id) {
  const category = catalog.categories.find((c) => c.id === id);
  if (!category) fail(`unknown category "${id}". Available: ${catalog.categories.map((c) => c.id).join(', ')}`);
  return category;
}
function tokens(query) {
  return String(query).toLocaleLowerCase().split(/\s+/).filter(Boolean);
}
function haystack(e, catalog) {
  const cat = catalog.categories.find((c) => c.id === e.category) || {};
  return [e.id, e.title, e.en, e.category, cat.zh, cat.en, e.summary,
    ...(e.tags || []), ...(e.bestFor || []), ...(e.interaction || []), ...(e.tech || []), ...(e.tune || []), e.note]
    .join('\n').toLocaleLowerCase();
}
function filterEffects(catalog, opts, query = '') {
  if (opts.category) categoryOf(catalog, opts.category);
  const terms = tokens(query);
  return catalog.effects.filter((e) => {
    if (opts.category && e.category !== opts.category) return false;
    if (opts.featured && !e.featured) return false;
    if (!terms.length) return true;
    const hay = haystack(e, catalog);
    return terms.every((term) => hay.includes(term));
  });
}

function printList(catalog, effects, opts) {
  if (opts.json) { jsonOut({ count: effects.length, effects: effects.map(brief) }); return; }
  const heading = opts.category ? categoryOf(catalog, opts.category).zh : '全部特效';
  process.stdout.write(`${bold(heading)} ${dim(`— ${effects.length} 个${opts.featured ? '重点推荐' : '特效'}`)}\n\n`);
  if (!effects.length) { process.stdout.write('没有匹配结果。\n'); return; }
  for (const c of catalog.categories) {
    const group = effects.filter((e) => e.category === c.id);
    if (!group.length) continue;
    if (!opts.category) process.stdout.write(`${c.icon} ${bold(c.zh)} ${dim(c.en)}\n`);
    for (const e of group) {
      const star = e.featured ? yellow('★') : ' ';
      process.stdout.write(`  ${star} ${cyan(e.id.padEnd(28))} ${e.title} ${dim('v' + e.version)}\n`);
      if (!opts.category) process.stdout.write(`    ${dim(e.summary)}\n`);
    }
    if (!opts.category) process.stdout.write('\n');
  }
  process.stdout.write(dim('下一步：fx info <id> 查看参考卡 · fx export <id> --out <file> 导出完整 HTML\n'));
}

function printSearch(catalog, effects, query, opts) {
  if (opts.json) { jsonOut({ query, count: effects.length, effects: effects.map(brief) }); return; }
  process.stdout.write(`${bold('检索')} ${dim(JSON.stringify(query))} ${dim(`— ${effects.length} 个结果`)}\n\n`);
  if (!effects.length) {
    process.stdout.write('没有匹配结果。试试更宽泛的词：聚光灯、粒子、卡片、滚动、3D、流体。\n');
    return;
  }
  const terms = tokens(query);
  effects.forEach((e, i) => {
    const c = catalog.categories.find((x) => x.id === e.category);
    process.stdout.write(`${String(i + 1).padStart(2, ' ')}. ${e.featured ? yellow('★') : ' '} ${cyan(e.id)}  ${bold(e.title)}\n`);
    process.stdout.write(`    ${c.icon} ${c.zh} ${dim('· ' + e.en)} ${dim('· v' + e.version)}\n`);
    process.stdout.write(`    ${e.summary}\n`);
    const matched = e.tags.filter((tag) => terms.some((term) => tag.toLocaleLowerCase().includes(term))).slice(0, 6);
    if (matched.length) process.stdout.write(`    ${dim('命中标签：' + matched.join(' / '))}\n`);
    process.stdout.write('\n');
  });
  process.stdout.write(dim('下一步：fx info <id> 阅读调参点与集成注意。\n'));
}

function printInfo(e, catalog, opts) {
  const c = catalog.categories.find((x) => x.id === e.category);
  const detail = {
    ...e,
    categoryInfo: c,
    source: `demos/${e.id}.html`,
    preview: `assets/previews/${e.id}.jpg`,
    reference: `skills/web-effects-showcase/references/effects/${e.id}.md`,
  };
  if (opts.json) { jsonOut(detail); return; }
  process.stdout.write(`${bold(e.title)} ${e.featured ? yellow(' ★ 重点推荐') : ''}\n`);
  process.stdout.write(`${cyan(e.id)} ${dim('· ' + e.en + ' · v' + e.version)}\n`);
  process.stdout.write(`${c.icon} ${c.zh} ${dim('(' + c.en + ')')}\n\n`);
  process.stdout.write(`${bold('一句话')}\n${e.summary}\n\n`);
  for (const [label, key] of [['最适合', 'bestFor'], ['交互与反馈', 'interaction'], ['技术要点', 'tech'], ['可调参数与替换点', 'tune']]) {
    process.stdout.write(`${bold(label)}\n${e[key].map((x) => '  • ' + x).join('\n')}\n\n`);
  }
  process.stdout.write(`${bold('集成注意')}\n${e.note}\n\n`);
  process.stdout.write(`${bold('检索标签')}\n  ${e.tags.join(' · ')}\n\n`);
  process.stdout.write(`${bold('文件定位')}\n`);
  process.stdout.write(`  HTML   ${path.join(ROOT, e.file)}\n`);
  process.stdout.write(`  参考卡 ${path.join(ROOT, 'skills', 'web-effects-showcase', 'references', 'effects', e.id + '.md')}\n`);
  process.stdout.write(`  预览图 ${path.join(ROOT, 'assets', 'previews', e.id + '.jpg')}\n`);
}

function doExport(e, opts) {
  const source = fs.readFileSync(path.join(ROOT, e.file), 'utf8');
  if (!opts.out || opts.out === '-') {
    if (opts.json) fail('--json cannot be combined with raw HTML stdout export');
    process.stdout.write(source);
    return;
  }
  const out = path.resolve(process.cwd(), opts.out);
  if (fs.existsSync(out) && !opts.force) fail(`refusing to overwrite ${out} — pass --force or choose another --out`);
  try {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, source, 'utf8');
  } catch (error) { fail(`cannot write ${out}: ${error.message}`); }
  if (opts.json) jsonOut({ id: e.id, out, bytes: Buffer.byteLength(source, 'utf8') });
  else process.stdout.write(`已导出 ${e.title} → ${out} (${Buffer.byteLength(source, 'utf8')} bytes)\n`);
}

function countLines(text) { return text.split(/\r?\n/).length - (text.endsWith('\n') ? 1 : 0); }

function validate(catalog) {
  const errors = [];
  const stats = { effects: catalog.effects.length, categories: catalog.categories.length, demos: 0, previews: 0, references: 0, demoBytes: 0 };
  const err = (msg) => errors.push(msg);
  const skillRoot = path.join(ROOT, 'skills', 'web-effects-showcase');
  const featured = (catalog.effects || []).filter((e) => e.featured === true);
  if (featured.length !== 5) err(`expected 5 featured effects, got ${featured.length}`);
  for (const id of ['spotlight-secret', 'cursor-trail', 'fluid-ripples', 'particles-constellation', 'css-3d-tunnel-gallery']) {
    if (!featured.some((e) => e.id === id)) err(`expected featured effect missing: ${id}`);
  }
  let provenanceRecords = new Map();
  try {
    const provenance = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', 'provenance.json'), 'utf8'));
    if (!Array.isArray(provenance.files) || provenance.files.length !== 43) err('docs/provenance.json: expected 43 source records');
    for (const f of provenance.files || []) provenanceRecords.set(f.target, f);
  } catch (error) { err(`cannot read docs/provenance.json: ${error.message}`); }
  try {
    const rootCatalog = fs.readFileSync(CATALOG_PATH);
    const bundledCatalog = path.join(skillRoot, 'catalog', 'effects.json');
    if (!fs.existsSync(bundledCatalog) || !rootCatalog.equals(fs.readFileSync(bundledCatalog))) err('skills/web-effects-showcase/catalog/effects.json is stale — run python scripts/build_catalog.py');
  } catch (error) { err(`cannot verify bundled catalog: ${error.message}`); }
  if (!Array.isArray(catalog.effects) || catalog.effects.length !== 43) err(`expected 43 effects, got ${catalog.effects?.length}`);
  if (!Array.isArray(catalog.categories) || catalog.categories.length !== 10) err('expected 10 categories');
  const catIds = new Set(); const ids = new Set();
  for (const c of catalog.categories || []) {
    if (!/^[a-z]+$/.test(c.id || '')) err(`invalid category id: ${c.id}`);
    if (catIds.has(c.id)) err(`duplicate category id: ${c.id}`); catIds.add(c.id);
    for (const k of ['zh', 'en', 'icon', 'blurb']) if (typeof c[k] !== 'string' || !c[k]) err(`category ${c.id} missing ${k}`);
  }
  for (const e of catalog.effects || []) {
    const where = `effect ${e.id || '(missing id)'}`;
    if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(e.id || '')) err(`${where}: invalid id`);
    if (ids.has(e.id)) err(`${where}: duplicate id`); ids.add(e.id);
    if (!catIds.has(e.category)) err(`${where}: unknown category ${e.category}`);
    for (const k of ['title', 'en', 'summary', 'note', 'version']) if (typeof e[k] !== 'string' || !e[k]) err(`${where}: missing ${k}`);
    for (const k of ['bestFor', 'interaction', 'tech', 'tags', 'tune']) if (!Array.isArray(e[k]) || !e[k].length || e[k].some((x) => typeof x !== 'string' || !x)) err(`${where}: ${k} must be a non-empty string array`);
    if (e.file !== `demos/${e.id}.html`) err(`${where}: unexpected file path ${e.file}`);
    if (e.source && e.sourceFile && e.sourceFile !== e.source) err(`${where}: source metadata mismatch`);
    const demo = path.join(ROOT, 'demos', `${e.id}.html`);
    if (!fs.existsSync(demo)) { err(`${where}: missing ${e.file}`); continue; }
    stats.demos++;
    const demoRaw = fs.readFileSync(demo);
    const text = demoRaw.toString('utf8'); stats.demoBytes += demoRaw.length;
    const provenance = provenanceRecords.get(e.file);
    if (!provenance || provenance.id !== e.id || !provenance.sha256 || provenance.bytes !== demoRaw.length) {
      err(`${where}: provenance record missing or byte count mismatch`);
    } else if (createHash('sha256').update(demoRaw).digest('hex') !== provenance.sha256) {
      err(`${where}: demo SHA-256 differs from docs/provenance.json`);
    }
    const bundledDemo = path.join(skillRoot, 'demos', `${e.id}.html`);
    if (!fs.existsSync(bundledDemo) || !demoRaw.equals(fs.readFileSync(bundledDemo))) err(`${where}: bundled skill demo missing or differs from canonical demo`);
    if (!/<html[\s>]/i.test(text) || !/<style[\s>]/i.test(text) || !/<script[\s>]/i.test(text)) err(`${where}: demo does not look like a complete self-contained HTML page`);
    if (/<script\b[^>]*\bsrc\s*=/i.test(text)) err(`${where}: external script src found`);
    if (/<link\b[^>]*\bhref\s*=\s*["'](?:https?:)?\/\//i.test(text)) err(`${where}: remote stylesheet/link resource found`);
    if (/@import\s+(?:url\()?["']?(?:https?:)?\/\//i.test(text)) err(`${where}: remote CSS @import found`);
    if (/<(?:img|audio|video|source|iframe)\b[^>]*\bsrc\s*=\s*["']https?:\/\//i.test(text)) err(`${where}: remote embedded media found`);
    if (/(?:fetch|import)\s*\(\s*["']https?:\/\//i.test(text)) err(`${where}: remote fetch/import found`);
    if (/\bfrom\s+["']https?:\/\//i.test(text)) err(`${where}: remote module import found`);
    const preview = path.join(ROOT, 'assets', 'previews', `${e.id}.jpg`);
    if (fs.existsSync(preview) && fs.statSync(preview).size > 12000) stats.previews++; else err(`${where}: preview missing or too small: assets/previews/${e.id}.jpg`);
    const ref = path.join(ROOT, 'skills', 'web-effects-showcase', 'references', 'effects', `${e.id}.md`);
    if (fs.existsSync(ref) && fs.readFileSync(ref, 'utf8').includes(`../../demos/${e.id}.html`)) stats.references++; else err(`${where}: generated reference card missing`);
  }
  for (const rel of ['index.html', 'assets/gallery.css', 'assets/gallery.js', 'assets/catalog.js', 'assets/sources.js', 'assets/social-preview.jpg', 'docs/provenance.json', 'skills/web-effects-showcase/SKILL.md', 'skills/web-effects-showcase/references/effect-index.md', 'README.md', 'LICENSE']) {
    if (!fs.existsSync(path.join(ROOT, rel))) err(`missing required repository file: ${rel}`);
  }
  // Generated browser catalog must equal the machine-readable source catalog.
  try {
    const js = fs.readFileSync(path.join(ROOT, 'assets', 'catalog.js'), 'utf8');
    const marker = 'window.WEB_EFFECTS =';
    const at = js.indexOf(marker);
    if (at < 0 || !js.slice(0, at).includes('Generated by scripts/build_catalog.py')) err('assets/catalog.js: generated header missing');
    const generated = JSON.parse(js.slice(at + marker.length).trim().replace(/;$/, ''));
    if (JSON.stringify(generated) !== JSON.stringify(catalog)) err('assets/catalog.js is stale — run python scripts/build_catalog.py');
  } catch (error) { err(`cannot verify assets/catalog.js: ${error.message}`); }
  try {
    const js = fs.readFileSync(path.join(ROOT, 'assets', 'sources.js'), 'utf8');
    const marker = 'window.WEB_EFFECT_SOURCES =';
    if (js.indexOf(marker) < 0 || !js.slice(0, js.indexOf(marker)).includes('Generated by scripts/build_catalog.py')) err('assets/sources.js: generated header missing');
    const generated = JSON.parse(js.slice(js.indexOf(marker) + marker.length).trim().replace(/;$/, ''));
    for (const e of catalog.effects) {
      const demo = path.join(ROOT, 'demos', `${e.id}.html`);
      if (!fs.existsSync(demo)) continue;
      const actual = fs.readFileSync(demo, 'utf8').replace(/\r\n/g, '\n');
      if (generated[e.id] !== actual) err(`assets/sources.js is stale for ${e.id} — run python scripts/build_catalog.py`);
    }
    if (Object.keys(generated).length !== 43) err('assets/sources.js: expected 43 embedded sources');
  } catch (error) { err(`cannot verify assets/sources.js: ${error.message}`); }
  return { ok: errors.length === 0, errors, stats };
}

function main() {
  const { opts, positional } = parseArgs(process.argv.slice(2));
  if (opts.noColor) COLOR = false;
  if (opts.version && !positional.length) { process.stdout.write('1.0.0\n'); return; }
  if (opts.help || !positional.length) {
    const target = positional[0];
    process.stdout.write((target && COMMAND_HELP[target] ? COMMAND_HELP[target] : HELP) + '\n');
    return;
  }
  const command = positional.shift().toLowerCase();
  const catalog = loadCatalog();
  switch (command) {
    case 'list': printList(catalog, filterEffects(catalog, opts), opts); break;
    case 'search': {
      const query = positional.join(' ').trim();
      if (!query) fail('missing search keywords. Example: fx search 水波 背景');
      printSearch(catalog, filterEffects(catalog, opts, query), query, opts);
      break;
    }
    case 'info': printInfo(requireId(positional, catalog), catalog, opts); break;
    case 'export': case 'copy': doExport(requireId(positional, catalog), opts); break;
    case 'path': {
      const e = requireId(positional, catalog);
      if (opts.json) jsonOut({ id: e.id, path: path.join(ROOT, e.file) }); else process.stdout.write(path.join(ROOT, e.file) + '\n');
      break;
    }
    case 'categories': {
      const counts = Object.fromEntries(catalog.categories.map((c) => [c.id, catalog.effects.filter((e) => e.category === c.id).length]));
      if (opts.json) jsonOut({ count: catalog.categories.length, categories: catalog.categories.map((c) => ({ ...c, count: counts[c.id] })) });
      else { process.stdout.write(bold(`${catalog.categories.length} 个分类 · ${catalog.effects.length} 个特效\n\n`)); for (const c of catalog.categories) process.stdout.write(`${c.icon} ${cyan(c.id.padEnd(13))} ${c.zh} ${dim('(' + c.en + ')')} — ${counts[c.id]} 个\n`); }
      break;
    }
    case 'validate': {
      const report = validate(catalog);
      if (opts.json) jsonOut(report);
      else if (report.ok) {
        process.stdout.write(`${lime('✓')} ${bold('仓库完整性校验通过')}\n`);
        process.stdout.write(`  ${report.stats.effects} 个特效 / ${report.stats.categories} 个分类\n  ${report.stats.demos} 个自包含 HTML，共 ${(report.stats.demoBytes / 1024).toFixed(1)} KB\n  ${report.stats.previews} 张预览图 · ${report.stats.references} 张参考卡\n  浏览器目录与源码快照均与 catalog/effects.json 一致\n`);
      } else process.stdout.write(`✗ ${report.errors.length} 个问题\n` + report.errors.map((x) => '  - ' + x).join('\n') + '\n');
      if (!report.ok) process.exitCode = 1;
      break;
    }
    case 'root': process.stdout.write(ROOT + '\n'); break;
    case 'help': process.stdout.write((COMMAND_HELP[positional[0]] || HELP) + '\n'); break;
    case 'version': process.stdout.write('1.0.0\n'); break;
    default: fail(`unknown command "${command}"\nRun "fx help" for usage.`);
  }
}

try { main(); } catch (error) { fail(error?.message || String(error)); }
