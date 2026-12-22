# Web Effects Showcase · 网页特效合集

> **43 个可直接运行的交互网页特效，装进一个可移植的通用 AI Agent Skill。**

[![在线画廊](https://img.shields.io/badge/在线画廊-Live%20Gallery-c8ff4d?style=for-the-badge&logo=googlechrome&logoColor=111)](https://xiyangxixia34-glitch.github.io/web-effects-showcase/)
[![AI Skill](https://img.shields.io/badge/Agent%20Skill-通用%20Skills%20规范-7dd3fc?style=for-the-badge)](skills/web-effects-showcase/SKILL.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-ffb454?style=for-the-badge)](LICENSE)

![Web Effects Showcase 画廊首屏](assets/social-preview.jpg)

**看得见、点得动、复制即用，也能交给 AI 帮你选。** 每个特效都是一个独立、自包含、无第三方运行时依赖的原生 HTML 文件；仓库同时提供可搜索的在线画廊、43 张可视化预览图、完整的结构化元数据，以及一份让通用 AI Agent 会推荐、会生成页面、会接入已有项目的 Agent Skill。

- 🌐 **在线体验**：https://xiyangxixia34-glitch.github.io/web-effects-showcase/
- 📦 **源码仓库**：https://github.com/xiyangxixia34-glitch/web-effects-showcase
- 📄 **开源许可证**：[MIT](LICENSE)（可使用、修改、商用、分发；保留版权与许可声明）

---

## 这里有什么

| 组成 | 位置 | 说明 |
| --- | --- | --- |
| 🎛️ 交互式画廊 | [`index.html`](index.html) | 浏览器直接打开；分类筛选、关键词搜索、在线试玩、复制原始 HTML、查看完整源码、复制 AI 指令。 |
| ✨ 43 个完整特效 | [`demos/`](demos) | 每个效果一个 UTF-8 单文件 HTML，包含原生 HTML/CSS/JS；不依赖 npm、CDN、字体或图片文件。 |
| 🖼️ 43 张预览图 | [`assets/previews/`](assets/previews) | 从实际运行效果截取，1440 × 900，用于画廊卡片与 README 预览。 |
| 🤖 通用 Agent Skill | [`skills/web-effects-showcase/`](skills/web-effects-showcase) | 标准 `SKILL.md` + 分场景集成说明 + 元数据 + 完整内嵌特效源码，可单独复制进支持的 AI 工具。 |
| 🗂️ 结构化目录 | [`catalog/effects.json`](catalog/effects.json) | 10 个分类、43 个特效；含用途、交互、技术点、可调项、注意事项、标签与精选标记。 |
| 📚 逐项参考卡 | [`skills/web-effects-showcase/references/`](skills/web-effects-showcase/references) | 每个效果一页集成说明；自动摘取函数入口、行号、事件名与 CSS 变量，方便 AI 精准读源码。 |
| 🛠️ 原生 CLI | [`bin/fx.mjs`](bin/fx.mjs) | 可选。用 `list / search / info / export / validate` 检索和导出特效；不参与页面运行。 |
| 🧾 溯源记录 | [`docs/provenance.json`](docs/provenance.json) | 记录每个特效从原作者合集到仓库目标文件的映射、字节数与 SHA-256。 |

### 核心数据

| 独立特效 | 交互分类 | 编辑精选 | 第三方运行时依赖 | 默认许可证 |
| ---: | ---: | ---: | ---: | --- |
| **43** | **10** | **5** | **0** | **MIT** |

**5 个重点精选**（对应你指定的五类）：

| 精选特效 | ID | 预览 | 核心能力 |
| --- | --- | --- | --- |
| 聚光灯 / 手电筒 | [`spotlight-secret`](demos/spotlight-secret.html) | [查看图](assets/previews/spotlight-secret.jpg) | 光标揭开明暗两层反差文案，130 / 200 / 320px 三档光圈。 |
| 光标拖尾与粒子 | [`cursor-trail`](demos/cursor-trail.html) | [查看图](assets/previews/cursor-trail.jpg) | 五种跟手粒子轨迹（含彩虹丝带），点击爆发。 |
| 动态粒子与几何连线 | [`particles-constellation`](demos/particles-constellation.html) | [查看图](assets/previews/particles-constellation.jpg) | 星座网络 / 深空 / 樱花 / 飘雪四场景，指针风场和点击涟漪。 |
| 交互式流体与水波纹 | [`fluid-ripples`](demos/fluid-ripples.html) | [查看图](assets/previews/fluid-ripples.jpg) | 二维波高场 + 折射，深海 / 黑墨 / 白奶三主题。 |
| CSS 3D 空间隧道 / 画廊 | [`css-3d-tunnel-gallery`](demos/css-3d-tunnel-gallery.html) | [查看图](assets/previews/css-3d-tunnel-gallery.jpg) | 纯 CSS 3D 卡片长廊，滚轮穿梭、指针改变消失点、自动巡航。 |

> 小提示：手电筒有两款——想照出**被遮盖的另一句文案**选 `spotlight-secret`；想照亮**暗处多个隐藏物件**选 `flashlight-reveal`。

---

## 立即体验

### 在线画廊

打开 **https://xiyangxixia34-glitch.github.io/web-effects-showcase/** 即可。无需安装，首次加载后所有预览、特效与源码均为本地静态资源。

### 本地运行

- **直接打开**：双击 [`index.html`](index.html)。画廊按普通脚本设计，支持 `file://` 打开；也可直接双击 [`demos/`](demos) 里任意 HTML。
- **本地 HTTP（推荐）**：需要 Python 3 时，在仓库根目录运行：

```bash
python -m http.server 8080
# 浏览器访问 http://localhost:8080
```

无需 `npm install`、无需构建。Node.js 只可选用于 CLI；Python 只可选用于重新生成索引或本地服务器。

### 在画廊里可以做什么

1. **逛**：顶部导航或浏览 10 个分类；每张卡片都有真实预览和交互标签。
2. **筛**：分类筛选 + 多关键词检索（中英文与标签均可，空格分隔为 AND）；`/` 聚焦搜索，`Esc` 清空或关闭弹窗。
3. **试**：点击卡片打开原地预览 iframe，完整保留原作者页面里的按钮、Canvas、Web Audio 等交互；也可在弹窗右上角打开独立新标签页。
4. **复制**：每张卡片可一键复制**原始完整 HTML**；弹窗里可阅读带行号的源码或复制全文。复制内容来自离线内嵌的原始文本，不是运行时抓取。
5. **交给 AI**：点击“交给 AI 用”复制带当前地址的提示词，直接粘贴给你的 Agent；或安装下面的 Skill，让 AI 自己查库。

> 画廊是只读展示层：原始特效文件按字节原样保留在 [`demos/`](demos)，未改写其版权/说明头。作者原始中文目录映射见 [`docs/provenance.json`](docs/provenance.json)。

---

## 把合集变成 AI 的网页特效技能

### 为什么是通用 Agent Skill

Agent Skill 是一份带 YAML frontmatter 的 `SKILL.md` 加上按需加载的资料；主流支持 Skills 的编码 Agent 可以自动发现它。本项目没有绑定某一家的插件 API：安装后的文件夹本身就是完整技能，**即使只拷贝 Skill 文件夹，也自带 43 个原始 HTML、元数据和全部参考卡**。

AI 的工作方式：

1. 读取 `SKILL.md` 的触发条件、路由表和交付准则。
2. 按你的需求筛选，读取 `catalog/effects.json` 或相关 `references/effects/<id>.md`。
3. 需要精确代码时打开内置 `demos/<id>.html`，而不是背猜 API。
4. 根据任务选择：**推荐候选 / 生成完整新页面 / 给已有项目最小集成补丁**。
5. 在交付时说明所选特效、改动位置、可调参数、移动端与降级处理。

`SKILL.md` 内置实用规则，例如：

- 聚光灯反差文案 vs 暗夜多物件揭示如何选；
- 背景装饰层必须 `pointer-events: none`，避免挡住业务按钮；
- 全屏坐标改成局部容器坐标；`*` 全局重置和固定 id 不能直接污染已有项目；
- SPA 中清理 rAF、计时器、监听器、Web Audio 与麦克风轨道；
- 触屏/减少动态偏好/低性能设备的降级，以及键盘与读屏注意事项；
- 让 AI 只选 1–2 个合适动效，不把 43 个全堆上去。

### 安装（把 Skill 文件夹复制到 Agent 的技能目录）

先从 GitHub 克隆或下载仓库：

```bash
git clone https://github.com/xiyangxixia34-glitch/web-effects-showcase.git
```

然后安装 `skills/web-effects-showcase/` 这**一个文件夹**。

**Claude Code（个人级，Windows PowerShell）**

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force ".\web-effects-showcase\skills\web-effects-showcase" "$HOME\.claude\skills\web-effects-showcase"
```

**Claude Code（macOS / Linux）**

```bash
mkdir -p ~/.claude/skills
cp -R skills/web-effects-showcase ~/.claude/skills/
```

**项目级安装（团队共享）**：把 `skills/web-effects-showcase` 复制到你的项目 `.claude/skills/web-effects-showcase`（或你的工具约定的项目 skills 路径），随仓库提交即可。

**其他支持 Agent Skills 的工具 / 自研 Agent**：把 `skills/web-effects-showcase` 放到该工具的 Skill 发现目录，或将 Agent 的 skill 搜索路径指向包含它的目录。只要工具支持 Skills 规范，就会读取 [`SKILL.md`](skills/web-effects-showcase/SKILL.md)。DeepSeek Harness、Codex、Cursor 等具体发现路径取决于当前版本与配置，以其文档为准；也可以直接把 `SKILL.md` 的路径交给 Agent，让它按文件加载。

安装后可以检查目录：

```text
web-effects-showcase/
├── SKILL.md                 ← Agent 入口
├── catalog/effects.json     ← 43 项结构化元数据
├── references/effects/*.md  ← 43 张集成参考卡
└── demos/*.html             ← 43 个完整原始源码（可离线）
```

### 直接这样对 AI 说

- **推荐**：“用 web-effects-showcase 给我选 3 个适合 AI 数据产品官网首屏的背景特效，说明区别和实现成本。”
- **生成页面**：“用 web-effects-showcase 的聚光灯彩蛋给一家咖啡店做一页落地页。表面文案与隐藏文案要有反差，暖色系，手机端也要能点按揭示，输出一个可直接打开的 HTML。”
- **集成已有项目**：“我的作品集已经有导航和 CTA。用 web-effects-showcase 把 `cursor-trail` 的霓虹彩带集成到 Hero，别影响按钮点击，React 路由切走时清理动画。”
- **调参 / 无障碍**：“把 `fluid-ripples` 改成更克制的浅色背景，触屏可用，并适配 prefers-reduced-motion。”
- **找现成代码**：“这个特效对应哪个原始文件？告诉我核心变量和函数位置。”

Skill 会按需读取参考卡和源码；未安装时，你也可以手动打开 [`SKILL.md`](skills/web-effects-showcase/SKILL.md) 或把路径交给 Agent。

---

## 完整特效目录

★ 为编辑精选，共 5 个。ID 即文件 slug，点击进入可独立运行的原始 HTML。

<details open>
<summary><strong>🖱️ 鼠标与光标交互 · Cursor & Pointer（6）</strong></summary>

- ★ [`cursor-trail`](demos/cursor-trail.html) — 光标拖尾与粒子（星星 / 贴纸 / 霓虹彩带 / 像素 / 残影）
- ★ [`spotlight-secret`](demos/spotlight-secret.html) — 聚光灯 / 手电筒反差彩蛋
- [`custom-cursor`](demos/custom-cursor.html) — 自定义趣味光标（四种形态）
- [`magnetic-buttons`](demos/magnetic-buttons.html) — 磁吸按钮与全局磁力核心
- [`attractor-field`](demos/attractor-field.html) — 光标排斥与吸引力场
- [`flashlight-reveal`](demos/flashlight-reveal.html) — 手电筒暗夜探照灯揭示

</details>

<details>
<summary><strong>🔤 文字与排版动效 · Typography & Text（6）</strong></summary>

- [`infinite-marquee`](demos/infinite-marquee.html) — 无限滚动跑马灯
- [`typewriter-scramble`](demos/typewriter-scramble.html) — 打字机与黑客乱码解码
- [`text-mask-cutout`](demos/text-mask-cutout.html) — 文字遮罩与镂空
- [`cyber-glitch-text`](demos/cyber-glitch-text.html) — 赛博故障风文字
- [`wave-jelly-text`](demos/wave-jelly-text.html) — 波浪与果冻文字
- [`hover-roll-text`](demos/hover-roll-text.html) — 悬停上下翻滚文字

</details>

<details>
<summary><strong>🃏 卡片与容器交互 · Cards & Containers（6）</strong></summary>

- [`tilt-parallax-card`](demos/tilt-parallax-card.html) — 3D 倾斜视差卡片
- [`glowing-border-track`](demos/glowing-border-track.html) — 多卡片边框流光追踪
- [`hover-peel-xray`](demos/hover-peel-xray.html) — 悬停穿透、X 光与折角
- [`accordion-gallery`](demos/accordion-gallery.html) — 手风琴展开画册
- [`stacked-shuffle-cards`](demos/stacked-shuffle-cards.html) — 堆叠洗牌卡片
- [`glassmorphism-liquid-glass`](demos/glassmorphism-liquid-glass.html) — 玻璃拟态与液态玻璃

</details>

<details>
<summary><strong>📜 滚动驱动动画 · Scroll-Driven（5）</strong></summary>

- [`parallax-scroll`](demos/parallax-scroll.html) — 多层视差滚动
- [`horizontal-scroll-gallery`](demos/horizontal-scroll-gallery.html) — 横向滚动画廊
- [`sticky-scrollytelling`](demos/sticky-scrollytelling.html) — 固定分屏叙事
- [`scroll-text-reveal`](demos/scroll-text-reveal.html) — 滚动文字逐字点亮
- [`scroll-progress-svg`](demos/scroll-progress-svg.html) — 滚动进度与路径描边

</details>

<details>
<summary><strong>⏳ 页面加载与转场 · Preloaders & Transitions（3）</strong></summary>

- [`creative-preloaders`](demos/creative-preloaders.html) — 创意开屏加载三合集
- [`page-transitions`](demos/page-transitions.html) — 无缝页面转场
- [`stagger-reveal`](demos/stagger-reveal.html) — 元素入场交错

</details>

<details>
<summary><strong>🌌 背景与氛围渲染 · Backgrounds & Shaders（5）</strong></summary>

- [`aurora-mesh-gradient`](demos/aurora-mesh-gradient.html) — 流体渐变极光光斑
- ★ [`particles-constellation`](demos/particles-constellation.html) — 动态粒子与几何连线
- [`retro-crt-grain`](demos/retro-crt-grain.html) — 复古 CRT 扫描线与噪点
- ★ [`fluid-ripples`](demos/fluid-ripples.html) — 交互式流体与水波纹
- [`breathing-grid-dots`](demos/breathing-grid-dots.html) — 动态呼吸网格波点

</details>

<details>
<summary><strong>🎱 物理引擎与趣味彩蛋 · Physics & Fun（3）</strong></summary>

- [`physics-drop`](demos/physics-drop.html) — 2D 物理掉落与碰撞
- [`confetti-cannon`](demos/confetti-cannon.html) — 彩带礼花喷射
- [`tactile-keys-audio`](demos/tactile-keys-audio.html) — 拟物按键、网页音效与火柴人

</details>

<details>
<summary><strong>🥷 意外彩蛋 · Easter Egg（1）</strong></summary>

- [`stickman-duel`](demos/stickman-duel.html) — 双人同屏火柴人格斗

</details>

<details>
<summary><strong>🧊 3D 与空间视效 · 3D & Spatial（4）</strong></summary>

- [`tag-cloud-cube`](demos/tag-cloud-cube.html) — 3D 旋转标签云与立体魔方
- [`interactive-3d-object`](demos/interactive-3d-object.html) — 3D 物体交互展示
- ★ [`css-3d-tunnel-gallery`](demos/css-3d-tunnel-gallery.html) — CSS 3D 空间隧道与画廊穿梭
- [`custom-context-menu`](demos/custom-context-menu.html) — 自定义右键菜单

</details>

<details>
<summary><strong>🧪 实用组件与高级滤镜 · UI Polish & SVG Filters（4）</strong></summary>

- [`gooey-blob`](demos/gooey-blob.html) — 粘性液态融合
- [`pixel-mosaic-transition`](demos/pixel-mosaic-transition.html) — 像素化与马赛克过渡
- [`before-after-slider`](demos/before-after-slider.html) — 前后对比滑块
- [`audio-visualizer`](demos/audio-visualizer.html) — 声波律动音频可视化

</details>

> 每个 ID 都有一张对应的集成参考卡，入口见 [Skill 索引](skills/web-effects-showcase/references/effect-index.md)。

---

## 命令行工具（可选）

需要 Node.js ≥ 18。它是零依赖 ESM 脚本，只负责查目录、导出原文和自检，**网页本身不需要 Node**。

```bash
# 全局登记 fx 命令（可选；不登记也可以直接 node bin/fx.mjs）
npm link
fx --help

# 查看 / 搜索
fx list
fx list --featured
fx list --category backgrounds
fx search 水波 背景
fx search spotlight --category cursor
fx search canvas --category backgrounds --json

# 查看集成信息
fx info fluid-ripples
fx info css-3d-tunnel-gallery --json

# 导出原始 HTML：默认写到 stdout
fx export cursor-trail

# 保存到新文件（自动创建父目录；默认不覆盖已有文件）
fx export fluid-ripples --out src/effects/fluid-ripples.html
fx export fluid-ripples --out src/effects/fluid-ripples.html --force

# 目录、路径、校验
fx categories
fx path spotlight-secret
fx root
fx validate
fx validate --json
```

**给自动化 / 脚本使用**：`fx info <id> --json` 返回附加了 `categoryInfo`、`source` 路径的 JSON；`fx export <id>` 是精确的 UTF-8 原文；`fx export … --out … --json` 返回保存元数据。退出码 `0` 成功，`2` 参数/未知 ID/写入保护触发，`1` 仓库校验失败。`--no-color` 或 `NO_COLOR=1` 关闭 ANSI 色彩。

如果在 README/脚本文件中引用导出的页面，请保留原文件的 MIT 许可与版权声明，或在新项目里附上本项目 LICENSE。

---

## 重新生成与开发

### 从元数据重建 Skill 资料

[`catalog/effects.json`](catalog/effects.json) 是人工整理的元数据源。编辑它以后运行：

```bash
python scripts/build_catalog.py
```

会重新生成：

- `assets/catalog.js`：画廊读取的离线目录；
- `assets/sources.js`：画廊查看/复制用的原始 HTML 文本；
- `skills/web-effects-showcase/references/effects/*.md`：43 张参考卡（由对应原始文件自动摘录 CSS 变量、函数与行号）；
- `skills/web-effects-showcase/catalog/effects.json` 与 `skills/web-effects-showcase/demos/*.html`：可移植 Skill 自带副本；
- `skills/web-effects-showcase/references/effect-index.md`：分类总索引。

只需 Python ≥ 3.10 标准库，无需额外包。

### 校验与测试

```bash
# 零依赖 CLI 测试与仓库完整性校验（Node.js ≥ 18）
npm test

# 也可分开运行
node scripts/test_cli.mjs
node bin/fx.mjs validate

# 语法检查
node --check assets/gallery.js
node --check bin/fx.mjs
```

`fx validate` 会检查：43 个 ID 唯一、分类归属正确、5 个精选、预览/参考卡/演示存在、Skill 内置副本与仓库原件字节一致、原始 HTML 不含外部脚本/样式/字体依赖、生成数据同步。`npm test` 还会逐个验证 43 个导出与原始源码完全一致。

### 更新预览图

预览图由开发者用本机 Chrome + Playwright 捕获，产物已提交在 [`assets/previews/`](assets/previews)。重拍脚本依赖 Playwright（仅维护者可选安装，不是项目运行时依赖），因此不放入 `npm test`。如只需添加新特效：

1. 把完整单个 HTML 放入 `demos/<id>.html`（或按源目录结构整理并更新 provenance）；
2. 在 `catalog/effects.json` 中补充条目；
3. 添加 `assets/previews/<id>.jpg`（建议 1440×900）；
4. 运行 `python scripts/build_catalog.py` 与 `npm test`；
5. 刷新画廊检查筛选、预览、复制与移动端布局。

### 目录结构

```text
web-effects-showcase/
├── index.html                    # 交互式画廊（无框架、本地数据）
├── assets/
│   ├── gallery.css / gallery.js  # 画廊样式与逻辑
│   ├── catalog.js / sources.js   # 构建生成：离线目录 / 原文
│   ├── previews/                 # 43 张实际运行截图
│   └── social-preview.jpg        # 1200×630 Open Graph 封面
├── demos/                        # 43 个原始单文件特效（ASCII slug）
├── catalog/effects.json          # 分类、精选、结构化元数据
├── skills/web-effects-showcase/  # 可单独安装的通用 Agent Skill
│   ├── SKILL.md
│   ├── catalog/effects.json
│   ├── references/               # 43 张卡片 + 总索引
│   └── demos/                    # Skill 自带 43 个原始 HTML
├── bin/fx.mjs                    # 可选 CLI
├── scripts/
│   ├── build_catalog.py          # 重建索引 / 参考卡 / Skill 内嵌副本
│   └── test_cli.mjs              # node:test 回归
├── docs/provenance.json          # 原始路径、大小与 SHA-256
├── package.json                  # CLI 包信息与脚本；网页不需安装
├── LICENSE                       # MIT
└── README.md
```

### 发布到 GitHub Pages

仓库已按纯静态站点组织，根目录的 [`index.html`](index.html) 即可直接发布。仓库所有者可在 **Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root)** 启用；之后访问上面的在线画廊地址。推送分支后也可用 GitHub API 检查 Pages 状态。

---

## 兼容性、边界与作者须知

- **浏览器**：目标为支持现代 CSS（`backdrop-filter`、CSS 自定义属性、CSS 3D）、Canvas 2D、Pointer Events 与 ES2020 的桌面 Chrome/Edge。其余现代浏览器多数能力可用；Safari/Firefox 对个别 3D/滤镜/音频表现可能有差异，建议发布前用真实目标浏览器抽查。本项目实际自动化验证环境是 Windows + Chrome（桌面 1440×1000、移动视口 390×844）；未对每个真实手机型号逐一实测。
- **仅 HTML 运行 ≠ 所有设备体验相同**：鼠标跟随、滚轮、右键、实体键盘、Web Audio 与麦克风需要对应输入能力/权限。移动端无 hover，Skill 会指导改为点击或降级；双人火柴人格斗等原演示依赖实体键盘。
- **性能**：大面积 `filter: blur()`、Canvas 流体、高 DPI 粒子、SVG gooey filter 等可能对中低端设备较重。生成或集成时代码层要限制 DPR/粒子数，离屏或切后台暂停，并尊重 `prefers-reduced-motion`。
- **演示性质**：原始特效是完整视觉演示页，不等于带业务状态、路由、表单校验的生产组件。接入已有项目时需要按 Skill 的集成步骤抽取并清理全局样式/id/监听器。
- **元数据准确性**：参考卡的用途/调参线索经过人工审阅；行号、变量与函数由脚本从原始源码摘录。若线索与实现细节不一致，以对应 `demos/*.html` 的实际代码为准；欢迎提 Issue/PR 修正元数据或做适配。
- **隐私**：画廊不收集数据、不设统计脚本；所有目录、源码、预览来自本地静态文件。除用户主动打开的 GitHub 链接与 README 徽章外，画廊运行时不发起外部请求。音频可视化的麦克风只在用户主动开启时请求，演示默认使用内置合成鼓点。

### 许可证建议：为什么选 MIT

你希望别人**拿得走、改得动、用于自己的网页甚至商用**，同时保留作者署名；MIT 是最直接、生态兼容性最好的选择之一：

| 许可证 | 是否要求衍生作品开源 | 适合场景 | 对本项目 |
| --- | --- | --- | --- |
| **MIT（已采用）** | 否 | 代码片段、模板、组件库，鼓励广泛采用 | 与“复制即用、帮助别人做网页”最匹配，简单易懂。 |
| Apache-2.0 | 否 | 企业采用、重视明确专利授权 | 也适合，但文本更长、对小型创意合集偏重。 |
| MPL-2.0 | 修改其文件时需开源 | 希望改进回馈、又允许用于闭源项目 | 约束更强，可能降低别人复用意愿。 |
| GPL-3.0 | 是（分发衍生作品时） | 强调软件自由与强互惠 | 与“复制片段进任意网页”的初衷摩擦较大。 |

**当前采用 MIT**：允许使用、复制、修改、合并、发布、分发、再许可及销售，条件是在副本或重要部分保留版权声明和许可文本；软件按“原样”提供，不附带担保。版权行目前署名为 `2026 xiyangxixia34-glitch`；版权持有人可自行改为真实姓名或组织名，并更新项目内所有副本的许可声明。

> 如未来有人向你贡献代码，可考虑再加 `CONTRIBUTING.md` 与贡献者许可协议；当前 v1.0 不强制。第三方商标、字体或用户自行替换的业务内容不在本仓库许可范围内。

### 原始文件与完整性

- 原始合集由作者提供，共 43 个独立 HTML；仓库保持其代码与内容原样，仅将文件名规范为 ASCII slug 并平铺到 `demos/`，同时生成 Skill 内嵌副本。
- 每个文件的原始相对路径、字节数和 SHA-256 见 [`docs/provenance.json`](docs/provenance.json)。克隆仓库后可校验：`fx validate` 会检查演示文件是否与记录哈希一致。
- 已知问题：作者反馈暂无已知问题；本项目在桌面/移动视口冒烟测试中未发现控制台异常或预览加载失败。真实项目集成时的响应式、无障碍与性能改造属于使用方需结合业务完成的工作，Skill 已提供明确指引。

---

## 参与贡献

欢迎提交新特效、修正兼容性问题、补充参考卡或改进画廊。建议：

1. 新特效保持单个自包含 HTML、无外部运行时依赖，并说明原始交互与已知限制；
2. 同步更新 `catalog/effects.json`，附上预览图与完整源码；
3. 运行 `python scripts/build_catalog.py && npm test`；
4. PR 描述改动范围、测试环境与截图。请勿提交他人的原创作品而不注明来源与许可。

如果这个合集对你有帮助，给仓库点一个 ⭐，或把它分享给正在做网页的人。

## License

[MIT](LICENSE) © 2026 xiyangxixia34-glitch
