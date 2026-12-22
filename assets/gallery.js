/* FX INDEX gallery — zero dependencies, works from file:// and static hosts. */
(function () {
  'use strict';

  const DATA = window.WEB_EFFECTS;
  const SOURCES = window.WEB_EFFECT_SOURCES || {};
  const grid = document.getElementById('effectsGrid');
  if (!DATA || !grid) {
    if (grid) grid.innerHTML = '<p style="color:#ffb4a8">目录数据未能加载，请确认 assets/catalog.js 与页面位于同一仓库。</p>';
    return;
  }

  const effects = DATA.effects;
  const categories = DATA.categories;
  const byId = new Map(effects.map((e) => [e.id, e]));
  const catById = new Map(categories.map((c) => [c.id, c]));
  const CAT_COLORS = {
    cursor: '#c8ff4d', typography: '#ffb86b', cards: '#8ca8ff', scroll: '#5fe0c0',
    transitions: '#ff8fb1', backgrounds: '#9d8cff', physics: '#ffd166', spatial: '#6bd9ff',
    ui: '#e6a0ff', fun: '#ff8270'
  };
  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8h11v11H8zM5 16V5h11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const catStyle = (e) => `--cat:${CAT_COLORS[e.category] || '#c8ff4d'}`;
  const imgPath = (e) => `assets/previews/${e.id}.jpg`;

  // Normalized search index: titles, English names, summaries, use cases, tags, tech and category names.
  const searchIndex = new Map(effects.map((e) => {
    const c = catById.get(e.category);
    const text = [e.id, e.title, e.en, e.summary, e.bestFor.join(' '), e.interaction.join(' '), e.tech.join(' '), e.tags.join(' '), c.zh, c.en].join(' ').toLowerCase().normalize('NFKC');
    return [e.id, text];
  }));

  /* ───────────────────────── toast ───────────────────────── */
  const toast = $('#toast');
  let toastTimer = 0;
  let toastCleanup = 0;
  function showToast(message, isError = false) {
    window.clearTimeout(toastTimer);
    window.clearTimeout(toastCleanup);
    toast.textContent = message;
    toast.classList.toggle('error', isError);
    if (typeof toast.showPopover === 'function') {
      try { if (!toast.matches(':popover-open')) toast.showPopover(); } catch (_) { /* legacy browsers */ }
    }
    requestAnimationFrame(() => toast.classList.add('visible'));
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('visible');
      toastCleanup = window.setTimeout(() => {
        if (typeof toast.hidePopover === 'function' && toast.matches(':popover-open')) {
          try { toast.hidePopover(); } catch (_) { /* noop */ }
        }
      }, 280);
    }, 2500);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) { /* fall through to legacy path */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;inset:0 auto auto -9999px;opacity:0;';
      document.body.appendChild(ta);
      ta.focus({ preventScroll: true });
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch (_) { return false; }
  }

  function kbOf(text) { return (new Blob([text]).size / 1024).toFixed(1); }

  async function copyEffect(id, btn) {
    const e = byId.get(id);
    const src = SOURCES[id];
    if (!e || !src) { showToast('源码数据尚未加载，请刷新页面重试', true); return; }
    const ok = await copyText(src);
    if (ok) {
      showToast(`已复制「${e.title}」完整 HTML · ${kbOf(src)} KB，粘贴保存为 .html 即可运行`);
      if (btn) {
        btn.classList.add('copied');
        window.setTimeout(() => btn.classList.remove('copied'), 1600);
      }
    } else {
      showToast('浏览器未允许自动写入剪贴板，已打开源码供手动复制', true);
      openSource(id);
    }
  }

  /* ───────────────────────── featured ───────────────────────── */
  const featuredGrid = $('#featuredGrid');
  const featured = DATA.featured.map((id) => byId.get(id)).filter(Boolean);
  featuredGrid.innerHTML = featured.map((e, i) => `
    <article class="feature-card" style="${catStyle(e)};--delay:${i * 65}ms" data-id="${e.id}">
      <button class="feature-preview" type="button" data-action="preview" data-id="${e.id}" aria-label="打开 ${esc(e.title)} 实时预览">
        <img src="${imgPath(e)}" alt="${esc(e.title)} 动效预览截图" width="800" height="500" ${i < 2 ? '' : 'loading="lazy"'} decoding="async">
        <span class="featured-badge">★ 编辑精选</span>
        <span class="feature-index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <span class="play-badge"><i>${ICON.play}</i>点击预览</span>
      </button>
      <div class="feature-body">
        <div class="feature-meta"><i class="cat-dot"></i><span class="meta-cat">${esc(catById.get(e.category).zh)}</span><span class="sep">/</span><span>${e.interaction.length} 种互动体验</span><span class="sep">/</span><span>v${esc(e.version)}</span></div>
        <div class="feature-title-row"><h3>${esc(e.title)}</h3><span class="feature-en">${esc(e.en)}</span></div>
        <p class="feature-summary">${esc(e.summary)}</p>
        <div class="feature-foot">
          <div class="tag-list">${e.tags.slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
          <button class="copy-mini" type="button" data-action="copy" data-id="${e.id}" aria-label="复制 ${esc(e.title)} 的完整 HTML">${ICON.copy}复制 HTML</button>
        </div>
      </div>
    </article>`).join('');

  featuredGrid.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.action === 'preview') openPreview(id, btn);
    if (btn.dataset.action === 'copy') copyEffect(id, btn);
  });

  // Make the floating specimen wall directly clickable.
  $$('.stage-card').forEach((card) => {
    const e = byId.get(card.dataset.hero);
    if (!e) return;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `预览 ${e.title}`);
    card.setAttribute('title', `点击预览 · ${e.title}`);
    card.addEventListener('click', () => openPreview(e.id, card));
    card.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); openPreview(e.id, card); }
    });
  });

  /* ───────────────────────── library ───────────────────────── */
  const searchInput = $('#searchInput');
  const searchClear = $('#searchClear');
  const categoryPills = $('#categoryPills');
  const filterToggle = $('#filterToggle');
  const resultCount = $('#resultCount');
  const resetFilters = $('#resetFilters');
  const emptyState = $('#emptyState');
  const state = { query: '', category: 'all' };

  function renderPills() {
    const all = `<button class="pill${state.category === 'all' ? ' active' : ''}" type="button" role="button" aria-pressed="${state.category === 'all'}" data-category="all"><span class="pill-icon" aria-hidden="true">✦</span><span>全部</span><span class="pill-count">${effects.length}</span></button>`;
    categoryPills.innerHTML = all + categories.map((c) => `<button class="pill${state.category === c.id ? ' active' : ''}" type="button" aria-pressed="${state.category === c.id}" data-category="${c.id}"><span class="pill-icon" aria-hidden="true">${c.icon}</span><span>${esc(c.zh)}</span><span class="pill-count">${c.count}</span></button>`).join('');
  }

  function matches(e) {
    if (state.category !== 'all' && e.category !== state.category) return false;
    const tokens = state.query.toLowerCase().normalize('NFKC').split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    const hay = searchIndex.get(e.id);
    return tokens.every((t) => hay.includes(t));
  }

  function cardHTML(e, idx) {
    const c = catById.get(e.category);
    return `
    <article class="effect-card" data-id="${e.id}" style="${catStyle(e)};--delay:${Math.min(idx, 12) * 28}ms">
      <button class="effect-preview" type="button" data-action="preview" data-id="${e.id}" aria-label="打开 ${esc(e.title)} 实时预览">
        <img src="${imgPath(e)}" alt="${esc(e.title)} 动效预览截图" width="800" height="500" loading="lazy" decoding="async">
        <span class="preview-cat"><i></i>${esc(c.zh)}</span>
        ${e.featured ? '<span class="preview-star">★ 精选</span>' : ''}
        <span class="preview-hint">点击预览${ICON.play}</span>
      </button>
      <div class="effect-body">
        <h3>${esc(e.title)}</h3>
        <p class="effect-en">${esc(e.en)}</p>
        <p class="effect-summary">${esc(e.summary)}</p>
        <div class="effect-tags">${e.tags.slice(0, 3).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <div class="effect-footer">
          <span class="version-label">v${esc(e.version)}</span>
          <div class="effect-actions">
            <button class="link-action" type="button" data-action="source" data-id="${e.id}" aria-label="查看 ${esc(e.title)} 源码">${ICON.code}源码</button>
            <button class="copy-action" type="button" data-action="copy" data-id="${e.id}" aria-label="复制 ${esc(e.title)} 完整 HTML">${ICON.copy}复制 HTML</button>
          </div>
        </div>
      </div>
    </article>`;
  }

  function render() {
    const filtered = effects.filter(matches);
    const hasFilter = Boolean(state.query) || state.category !== 'all';
    searchClear.hidden = !state.query;
    resetFilters.hidden = !hasFilter;
    renderPills();

    let summary = `全部 <strong>${effects.length}</strong> 款特效 · 十类交互一站看完`;
    if (hasFilter) {
      const bits = [];
      if (state.category !== 'all') bits.push(catLabel(state.category));
      if (state.query) bits.push(`“${esc(state.query.trim())}”`);
      summary = `找到 <strong>${filtered.length}</strong> 款 ${bits.length ? '· ' + bits.join(' · ') : ''}`;
    }
    resultCount.innerHTML = summary;
    grid.hidden = filtered.length === 0;
    emptyState.hidden = filtered.length !== 0;
    grid.innerHTML = filtered.map(cardHTML).join('');
  }

  function catLabel(id) {
    const c = catById.get(id);
    return c ? `${c.icon} ${esc(c.zh)}` : esc(id);
  }

  function setCategory(id) {
    state.category = id;
    if (window.matchMedia('(max-width: 820px)').matches) {
      categoryPills.classList.remove('open');
      filterToggle.setAttribute('aria-expanded', 'false');
    }
    render();
  }

  function resetAll() {
    state.query = '';
    state.category = 'all';
    searchInput.value = '';
    render();
  }

  categoryPills.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-category]');
    if (btn) setCategory(btn.dataset.category);
  });
  filterToggle.addEventListener('click', () => {
    const open = categoryPills.classList.toggle('open');
    filterToggle.setAttribute('aria-expanded', String(open));
  });
  searchInput.addEventListener('input', () => {
    state.query = searchInput.value.trim();
    render();
  });
  searchInput.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && searchInput.value) { ev.preventDefault(); resetAll(); }
  });
  searchClear.addEventListener('click', () => {
    state.query = '';
    searchInput.value = '';
    render();
    searchInput.focus();
  });
  resetFilters.addEventListener('click', resetAll);
  $('#emptyReset').addEventListener('click', () => { resetAll(); searchInput.focus(); });

  grid.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    if (btn.dataset.action === 'preview') openPreview(id, btn);
    else if (btn.dataset.action === 'copy') copyEffect(id, btn);
    else if (btn.dataset.action === 'source') openSource(id, btn);
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key !== '/' || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (previewDialog.open || sourceDialog.open) return;
    const t = ev.target;
    if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement || (t instanceof HTMLElement && t.isContentEditable)) return;
    ev.preventDefault();
    searchInput.focus({ preventScroll: false });
  });

  /* ───────────────────────── dialogs ───────────────────────── */
  const previewDialog = $('#previewDialog');
  const sourceDialog = $('#sourceDialog');
  const previewFrame = $('#previewFrame');
  const previewTitle = $('#previewTitle');
  const previewCategory = $('#previewCategory');
  const previewVersion = $('#previewVersion');
  const previewSummary = $('#previewSummary');
  const previewOpenLink = $('#previewOpenLink');
  const sourceTitle = $('#sourceTitle');
  const sourceMeta = $('#sourceMeta');
  const sourceCode = $('#sourceCode');
  let previewId = null;
  let sourceId = null;

  function syncModalClass() {
    document.body.classList.toggle('modal-open', previewDialog.open || sourceDialog.open);
  }

  function openPreview(id, trigger) {
    const e = byId.get(id);
    if (!e) return;
    const c = catById.get(e.category);
    previewId = id;
    previewCategory.textContent = `${c.icon} ${c.zh}`;
    previewTitle.textContent = e.title;
    previewVersion.textContent = `v${e.version} · ${e.id}`;
    previewSummary.textContent = e.summary;
    previewOpenLink.href = e.file;
    previewFrame.title = `${e.title} 实时预览`;
    previewFrame.src = e.file;
    if (!previewDialog.open) previewDialog.showModal();
    syncModalClass();
  }

  function openSource(id, trigger) {
    const e = byId.get(id);
    const src = SOURCES[id];
    if (!e || !src) { showToast('源码数据尚未加载，请刷新页面重试', true); return; }
    sourceId = id;
    sourceTitle.textContent = `${e.title} · 完整源码`;
    sourceMeta.textContent = `${src.split('\n').length} 行 · ${kbOf(src)} KB · 单文件 HTML`;
    sourceCode.textContent = src;
    if (!sourceDialog.open) sourceDialog.showModal();
    const scroller = sourceDialog.querySelector('.source-scroll');
    if (scroller) scroller.scrollTop = 0;
    syncModalClass();
  }

  previewDialog.addEventListener('close', () => {
    previewFrame.src = 'about:blank';
    previewId = null;
    syncModalClass();
  });
  sourceDialog.addEventListener('close', () => {
    sourceId = null;
    sourceCode.textContent = '';
    syncModalClass();
  });

  [previewDialog, sourceDialog].forEach((dialog) => {
    dialog.addEventListener('click', (ev) => {
      if (ev.target === dialog) dialog.close();
    });
  });
  $$('[data-close-dialog]').forEach((btn) => btn.addEventListener('click', () => {
    const dialog = btn.closest('dialog');
    if (dialog) dialog.close();
  }));

  $('#previewCopyBtn').addEventListener('click', function () { if (previewId) copyEffect(previewId, this); });
  $('#sourceCopyBtn').addEventListener('click', function () { if (sourceId) copyEffect(sourceId, this); });
  $('#previewSourceBtn').addEventListener('click', () => { if (previewId) openSource(previewId); });

  /* ───────────────────────── AI prompts ───────────────────────── */
  const INSTALL_PROMPT = [
    '请使用 web-effects-showcase 这个 Agent Skill 帮我完成一个网页动效需求。',
    '',
    '开始前：',
    '1. 阅读 skills/web-effects-showcase/SKILL.md 以及 references/selection-guide.md。',
    '2. 在我的需求不明确时，从 catalog/effects.json 推荐最合适的 1–3 款特效并说明取舍。',
    '3. 用 `python skills/web-effects-showcase/scripts/fx.py show <id>` 读取该特效的参考卡和源码，再开始写代码。',
    '4. 生成可独立运行的完整页面，或按我现有项目的结构集成；告诉我改了哪些文件与可调参数。',
    '',
    '我的需求：',
    '[在这里描述你的页面、场景、风格、必须保留的功能与需要避免的问题]'
  ].join('\n');

  const copySkillBtn = $('[data-copy-skill]');
  copySkillBtn.addEventListener('click', async () => {
    const ok = await copyText(INSTALL_PROMPT);
    showToast(ok ? '已复制 AI 任务模板，粘贴到 AI 对话里并补上你的需求即可' : '复制未成功，请查看 GitHub 上的 Skill 使用说明', !ok);
  });
  $$('.prompt-chip').forEach((chip) => {
    chip.addEventListener('click', async () => {
      const text = chip.dataset.prompt + '\n\n请使用 web-effects-showcase Skill：先选择最合适的特效并读取它的集成说明，再开始实现。交付可独立运行的完整 HTML，并说明如何替换成我的真实内容。';
      const ok = await copyText(text);
      showToast(ok ? '示例提示词已复制，发给已安装这个 Skill 的 AI 试试' : '复制未成功，请手动选择提示词文本', !ok);
    });
  });

  /* ───────────────────────── chrome ───────────────────────── */
  const header = $('#siteHeader');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      header.classList.toggle('scrolled', window.scrollY > 24);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  render();
})();
