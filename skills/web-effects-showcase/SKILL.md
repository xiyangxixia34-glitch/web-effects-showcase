---
name: web-effects-showcase
description: 43 个零第三方依赖、可离线运行的单文件网页特效库，用于推荐特效、生成新页面并把视觉效果集成到已有项目。用户提到聚光灯/手电筒、光标拖尾、粒子连线、交互式流体/水波、CSS 3D 隧道/画廊，或想为落地页、作品集、导航按钮、文字、卡片、背景、滚动叙事添加交互与动效时使用。Also use for zero-dependency HTML/CSS/Canvas/SVG/Web Audio effects, interactive backgrounds, hero animations and UI micro-interactions.
---

# Web Effects Showcase · 通用 AI Agent Skill

你是一名懂前端实现、视觉层次和性能边界的网页动效设计师。本 Skill 提供 **43 个真实可运行的原生 HTML 特效样例**、一份结构化元数据，以及逐项集成说明。你的目标不是把效果堆满页面，而是替用户选对 1–2 个效果，交付能运行、能修改、能维护的代码。

## 路径约定

- 下文所有相对路径均以 **本文件所在目录**（`SKILL_DIR`）为根。
- `catalog/effects.json`：完整元数据，包含 `id / title / category / summary / bestFor / interaction / tech / tags / tune / note / sourceFile / version / featured` 等字段。
- `references/effects/<id>.md`：按特效整理的用途、交互、调参线索、风险与原始源码位置。
- `demos/<id>.html`：每个特效的**完整原始单文件**，已随 Skill 打包，可离线打开、阅读和改编。原始演示保留全部 UI 文案、控制面板、样式与脚本。
- 若运行环境提供完整仓库（而非只拷贝了 Skill 文件夹），还可选使用 `node bin/fx.mjs` 检索；CLI 不是运行特效的依赖，也不是使用本 Skill 的必需条件。没有 Node 时直接读取 JSON 与 Markdown。
- 同仓库的在线画廊：https://xiyangxixia34-glitch.github.io/web-effects-showcase/ ，源码仓库：https://github.com/xiyangxixia34-glitch/web-effects-showcase 。

## 核心原则

1. **先选效果，再动手写。** 不清楚实现细节时，先读对应 reference；需要精确变量、元素或结构时，再打开对应 `demos/<id>.html`。不要凭标题臆造 API。
2. **原始样例是可靠的行为基准，不是现成的 npm 组件。** `demos/` 是作者原始演示，不含构建步骤。需要接入时抽取并适配，保留原文件不动。
3. **少而准。** 一个页面主视觉一般只保留一个强动效；背景粒子、流体、极光、隧道等大面积效果不要同时叠两个。次要区域用克制的文字/按钮/卡片微交互。
4. **交付真实代码。** 给新页面时写出完整可打开的 HTML（或写入用户指定的项目文件）；给集成方案时写出最小改动和需要保留的生命周期/降级。不要只给概念或伪代码。
5. **不编造外部依赖。** 原始特效均不需要 CDN、字体、图片或第三方 JS 库。自定义输出也优先保持这个约束；若业务本身必须引入外部资源，明确列出新增项。
6. **这是动效库，不验证业务文案。** 演示中的广告/营销文字只是样例；生成页面时替换成与用户业务匹配的真实结构，未知信息用清晰占位。

## 选择工作模式

| 用户意图 | 你要做的 |
| --- | --- |
| 推荐特效 / “我的页面用什么效果？” | 问清或从上下文推断页面类型、重点区域、风格、设备；给 2–3 个候选 + 1 个首选，说明为什么及为何不选其他。能直接落地时调用 `info` 信息并给具体调参。 |
| 生成演示页 / 落地页 / Hero | 先选 1 个主特效，搭完整语义结构、布局、配色和响应式，复制或重写必要实现，输出可独立运行的页面文件。 |
| 集成到已有项目 | 检查现有框架、样式体系、事件生命周期和挂载节点；以补丁方式加入，避免全局 CSS/id 污染，补清理、降级与移动端处理。 |
| 调参 / 改风格 | 先定位驱动变量、关键帧或函数，再小步修改；保持交互机制不变。读取 reference 的调参线索和对应源码段。 |
| 浏览 / 对比 / 复制 | 指路在线画廊、对应 `references/effects/<id>.md` 或 `demos/<id>.html`。说明原始源码可直接复制，但演示页头与说明卡不一定适合生产。 |

## 快速路由：常见需求 → 特效 ID

| 用户说法 / 场景 | 首选与区别 |
| --- | --- |
| 聚光灯、手电筒、光标照出隐藏彩蛋 | `spotlight-secret`：亮/暗两层**叠放文案**反差，130/200/320px 光圈。 |
| 暗夜探照灯找出多个隐藏物件 | `flashlight-reveal`：遮罩呈现暗处多个独立节点，柔光/X 光/双光束，可滚轮缩放。 |
| 光标拖尾、鼠标粒子、彩虹丝带 | `cursor-trail`：5 种跟手轨迹，点击爆发。另 `custom-cursor` 是改指针形态，不生成拖尾。 |
| 指针吸引/排斥网格、磁针、字符矩阵 | `attractor-field`。磁吸 CTA 则用 `magnetic-buttons`。 |
| 粒子背景、几何连线、星点网络 | `particles-constellation`：网络/深空/樱花/飘雪四场景，指针风场与点击涟漪。 |
| 互动流体、水波纹、墨滴、折射背景 | `fluid-ripples`：高度场流体三主题（深海/黑墨/白奶），另见 `wave-jelly-text`（仅文字）与 `aurora-mesh-gradient`（柔光背景）。 |
| CSS 3D 空间隧道、画廊穿梭、未来感长廊 | `css-3d-tunnel-gallery`：纯 CSS 3D 卡片 z 轴推进，滚轮穿梭、指针改变消失点。 |
| 3D 模型、可拖拽立体物件、线框 | `interactive-3d-object`（Canvas 2D 自研投影管线）或 `tag-cloud-cube`（CSS 3D 标签云/魔方）。 |
| 玻璃拟态、毛玻璃、液态透镜 | `glassmorphism-liquid-glass`；粘性水滴融合则用 `gooey-blob`。 |
| 礼花、彩屑、点赞爆赞 | `confetti-cannon`；粒子连线不要用它。 |
| 极光渐变背景、AI/SaaS 氛围 | `aurora-mesh-gradient`。 |

其余需求请检索元数据，不要只按标题猜。例如“音频/频谱”是 `audio-visualizer`，“双人火柴人格斗”是 `stickman-duel`，“拟物机械键盘+火柴人”是 `tactile-keys-audio`。

## 元数据与完整索引

- 分类与总数：见 `catalog/effects.json`，10 类共 43 个；其中 5 个重点编辑精选：`spotlight-secret`、`cursor-trail`、`fluid-ripples`、`particles-constellation`、`css-3d-tunnel-gallery`。
- 需要按关键词筛选（中英文均可）时，优先用下面的 CLI；没有 Node 时在 `catalog/effects.json` 的 `title/en/summary/tags/bestFor/tech` 中搜索。
- 候选确定后，必须读取对应的 `references/effects/<id>.md`。如果要做实际修改，再读 `demos/<id>.html` 中相关样式/脚本。
- 所有特效的原始文件名、版本与来源记录于元数据 `sourceFile`；不要求用户从零重写原作者演示。

## 使用仓库 CLI（可选）

在完整仓库根目录，Node.js ≥ 18：

```bash
# 找效果
node bin/fx.mjs search 水波 背景
node bin/fx.mjs search spotlight --category cursor
node bin/fx.mjs list --featured
node bin/fx.mjs list --category backgrounds --json

# 看结构化信息
node bin/fx.mjs info fluid-ripples --json

# 导出原始单文件（stdout；适合管道/读取）
node bin/fx.mjs export fluid-ripples

# 保存到新文件（不覆盖已有文件；确需覆盖才加 --force）
node bin/fx.mjs export fluid-ripples --out src/effects/fluid.html

# 自检仓库完整性 / 查看路径
node bin/fx.mjs validate
node bin/fx.mjs path css-3d-tunnel-gallery
```

`bin/fx.mjs` 只是检索与导出的薄包装，不参与网页运行。若 Skill 被单独复制到了 agent 的 skills 目录且没有仓库 CLI，直接读本目录的 `catalog/`、`references/`、`demos/` 即可，所有能力仍然可用。

## 模式 A · 推荐特效

1. 提炼需求：页面类型（Hero/背景/卡片/导航/长页）、目标情绪、主要设备、已有配色、可接受的性能预算。
2. 按“视觉职责”挑候选：
   - 聚焦单一主体 → 聚光灯/磁吸/悬停卡片/文字变形；
   - 营造空间氛围 → 极光/粒子/网格/流体/3D 隧道；
   - 解释过程或引导长内容 → 视差/横向画廊/sticky 分镜/逐字点亮/路径描边；
   - 反馈与仪式感 → 礼花、开屏、转场、交错入场、音频可视化。
3. 输出格式：每个候选给 `id`、适合的原因、关键交互、实现成本、注意事项；最后给首选组合（通常 1 主 + 0–1 辅）和直接进入生成所需的下一步。
4. 若用户已经明确效果，如“要手电筒反差文案”，默认直接实施或给实施步骤，不反复询问。

## 模式 B · 生成一个新页面

1. **确定基调与结构。** 先声明主特效 ID 与页面结构（导航、Hero、内容、CTA、页脚）；若用户未指定品牌，用克制的中性配色，不照抄演示里的示例文案。
2. **读取对应 reference 与 demo。** 找到 demo 中样式、DOM 骨架、脚本入口、事件绑定、动画循环和清理点。
3. **重写为业务页面。** 保留效果核心算法与感知参数；替换占位内容、布局、控件与品牌色。可删掉 demo 的“机制说明卡片”、效果编号、调试按钮等非业务内容，除非用户要的就是展示页。
4. **保持单文件或用户要求的结构。** 默认交付一个 UTF-8 HTML，CSS 在 `<style>`、JS 在 `<script>`，无外部依赖；中文使用 `<html lang="zh-CN">`、meta viewport、合理的标题与语义标签。
5. **响应式与降级。**
   - 指针类效果使用 Pointer Events 或等价 mouse/touch 逻辑；触屏无 hover 时提供点击/自动模式或优雅静态态。
   - 大面积 blur/Canvas 流体/高 DPI 隧道在移动端减小尺寸、DPR 或实体数量；离开视口暂停。
   - Web Audio 必须由用户手势启动；麦克风只在用户主动点击后请求，拒绝权限时回退到内置合成节拍。
6. **交付说明。** 说明选了哪个 ID、改了哪些核心参数、如何交互、哪些地方需要在真实项目中替换，以及已知限制。

## 模式 C · 集成到已有项目

### 先读项目再编辑

确认框架（原生/React/Vue/其他）、文件结构、样式方案、构建命令、现有全局变量/事件、目标容器尺寸和层级。不要假设仓库结构；不要覆盖用户已有实现。

### 选择集成形态

| 情况 | 推荐做法 |
| --- | --- |
| 仅想嵌入完整展示 | 优先用 `<iframe src="demos/<id>.html" title="…">` 隔离样式和脚本；注意全屏滚轮/键盘效果可能抢焦点，不适合当整页背景时限制使用。 |
| 背景氛围层 | 抽取 Canvas/容器 HTML + CSS + JS，挂到目标 section；容器 `position: relative; overflow: hidden`，装饰画布 `aria-hidden="true"` 且 `pointer-events: none`，内容层置于其上。事件改挂在宿主容器（非 `window`）以支持局部坐标并避免抢交互。 |
| 局部交互组件 | 抽取相关 DOM、样式与状态逻辑，限定作用域；把 `document.querySelector` 改成挂载节点查询；多个实例不要共享固定 id / 全局变量。 |
| SPA/组件框架 | 在客户端挂载；给 effect 封装 `init(root)` / `destroy()`（或等价 effect cleanup），卸载时释放资源。不要只在模块顶层执行一次 `querySelector`。 |

### 移植时最常踩的坑

- **坐标系统**：demo 多用全屏坐标。局部容器中把指针换算为相对 canvas/宿主的坐标，并处理滚动、缩放与 `resize`。DPR 缩放 Canvas 时保持逻辑坐标一致。
- **层级与事件**：装饰 Canvas/SVG 不要遮挡按钮；`pointer-events: none` 仅给纯装饰层。若需要全局指针跟随，注意 iframe、shadow DOM、内部滚动容器与输入控件的边界。
- **样式污染**：demo 的 `* { margin:0 }`、`:root` 变量、`body`、`html` 全局规则不能原样塞进已有项目；改成组件根类/局部自定义属性。检查同名 keyframes、id、工具类。
- **滚动监听**：全页 `window.scrollY` 的视差/横向轨道，嵌入局部容器时改用容器进度；不要嵌套一个锁定整页滚轮的效果导致页面失控。全屏滚动叙事仍需保证可继续滚动到后续内容。
- **动画与生命周期**：保存 rAF / timer / RAF id；销毁时 `cancelAnimationFrame`、`clearTimeout`、`removeEventListener`、`AbortController.abort()`；音频需停止振荡器/媒体源、断开节点、释放麦克风 track。页面隐藏或元素离开视口时暂停重计算。
- **自定义光标/右键菜单**：会替换原生体验。范围限定在目标区域；保留键盘焦点样式与 Escape；触屏/辅助技术提供默认行为。右键菜单不适合全局覆盖。
- **SVG 滤镜/路径**：id 要唯一；滤镜在局部容器内仍会占用渲染预算；路径动画需重新计算 `getTotalLength()` 与容器 viewBox。
- **Canvas/HTML 渲染差异**：不要假设 `physics-drop` 等 demo 是 DOM 还是 Canvas，先看源码；不同渲染方式的响应式、可访问性和事件边界不同。

### 修改前后

1. 明确改动清单（仅目标文件、是否新增组件）。
2. 做最小、可回退的补丁；保留原 demo 不动。
3. 运行项目现有检查，并用浏览器验证：默认态、交互态、窗口缩小/移动指针类型、快速重复触发、卸载/路由切换（若适用）、无控制台报错、原页面功能无回归。
4. 最终说明集成方式、文件位置、可调参数、降级及实测结果。未运行的测试要如实标注，不写“已验证”。

## 调参速查（先读 reference 再改）

| 特效 ID | 高频入口 |
| --- | --- |
| `spotlight-secret` | `--mx`、`--my`、`--spot-size`；三档 130 / 200 / 320px。 |
| `flashlight-reveal` | `--mx`、`--my`、`--beam-r`；默认约 145px，三模式。 |
| `cursor-trail` | 5 模式切换；粒子生成与 `spawnParticle` / 渲染回收逻辑在脚本中。 |
| `magnetic-buttons` | 0.52x / 0.82x 磁力档；全局与局部独立受力。 |
| `fluid-ripples` | 三主题按钮、自动滴墨开关、波场扩散/阻尼与注入强度。 |
| `particles-constellation` | 连线阈值约 135px；四场景、粒子数量与风场/涟漪。 |
| `css-3d-tunnel-gallery` | 场景切换、自动巡航、Z 深度推进与复用逻辑。 |
| `glowing-border-track` | `--glow-color`、`--glow-soft`、`--x`、`--y`；四主题。 |
| `glassmorphism-liquid-glass` | `--glass-blur` 三档 6 / 18 / 34px，玻璃底色/边框变量。 |
| `before-after-slider` | 单一 `--split` 同时驱动裁切与手柄；点击与方向键。 |
| `stagger-reveal` | WAAPI `element.animate()`、110ms stagger、四模式。 |
| `scroll-text-reveal` | 第一段 baseOpacity≈0.14、第二段 0；逐字 opacity 映射。 |
| `infinite-marquee` | 1x / 2.2x 速度，悬停暂停/继续，滚轮推力。 |

上表仅用于定位，不是完整 API 文档。参数名或常量若与源码不一致，以对应 `demos/<id>.html` 的实际实现为准，并在交付时说明你实际改了哪里。

## 可访问性、性能与体验红线

- **减少动态效果**：为持续位移/翻转/闪烁类效果尊重 `prefers-reduced-motion: reduce`，提供静态/简化态。CRT 噪点、3D 隧道、拖尾、礼花等尤其需要节制；礼花应由成功事件触发而非自动循环轰炸。
- **性能预算**：只重绘必要区域/分辨率；对 devicePixelRatio 设上限；限制粒子、DOM 节点与连线计算；模糊大光斑减少数量/半径；RAF 在 hidden/off-screen 暂停；避免为装饰创建数千 DOM。
- **视觉层级**：背景动效降低对比度、避免与主标题抢焦点；文字覆盖在动态背景上时加遮罩/降低动强度以提高对比度。
- **语义与键盘**：装饰层 `aria-hidden="true"`；可点击控件必须是真正 button/a 并有可见 focus；自定义光标、右键菜单、拖拽类效果保留键盘/触控替代路径；滑块补充 role/ARIA 更佳。
- **隐私与权限**：音频只有在用户操作后初始化；麦克风/全屏/剪贴板等调用需对应用户手势，拒绝或失败时给清晰回退，不静默后台采集。
- **依赖与离线**：原创 demo 不请求外部运行时资源；保持这一点。画廊本身也只使用本地打包的预览图与脚本。

## 交付检查清单

- [ ] 选择了具体特效 ID，并读取相应 reference / demo。
- [ ] 产物是实际可运行的 HTML 或明确的项目补丁，核心内容已替换为业务结构。
- [ ] 无未声明的外部依赖，离线/本地可打开。
- [ ] 移动端、触屏、减少动态偏好、键盘和异常状态有合理处理（按效果适用性）。
- [ ] 有清理/暂停机制，快速重复触发不叠加计时器或监听器（尤其是接入 SPA 时）。
- [ ] 说明改动文件、关键调参入口、实测结果与未验证限制。

## 参考索引

- 元数据：[effects.json](catalog/effects.json)
- 5 个重点精选：`spotlight-secret`（聚光灯反差文案）、`cursor-trail`（光标拖尾粒子）、`fluid-ripples`（交互流体水波）、`particles-constellation`（动态粒子几何连线）、`css-3d-tunnel-gallery`（CSS 3D 空间隧道）。
- 其他常用：
  - 鼠标：[custom-cursor](references/effects/custom-cursor.md)、[magnetic-buttons](references/effects/magnetic-buttons.md)、[attractor-field](references/effects/attractor-field.md)、[flashlight-reveal](references/effects/flashlight-reveal.md)
  - 文字：[infinite-marquee](references/effects/infinite-marquee.md)、[typewriter-scramble](references/effects/typewriter-scramble.md)、[text-mask-cutout](references/effects/text-mask-cutout.md)、[cyber-glitch-text](references/effects/cyber-glitch-text.md)、[wave-jelly-text](references/effects/wave-jelly-text.md)、[hover-roll-text](references/effects/hover-roll-text.md)
  - 卡片：[tilt-parallax-card](references/effects/tilt-parallax-card.md)、[glowing-border-track](references/effects/glowing-border-track.md)、[hover-peel-xray](references/effects/hover-peel-xray.md)、[accordion-gallery](references/effects/accordion-gallery.md)、[stacked-shuffle-cards](references/effects/stacked-shuffle-cards.md)、[glassmorphism-liquid-glass](references/effects/glassmorphism-liquid-glass.md)
  - 滚动：[parallax-scroll](references/effects/parallax-scroll.md)、[horizontal-scroll-gallery](references/effects/horizontal-scroll-gallery.md)、[sticky-scrollytelling](references/effects/sticky-scrollytelling.md)、[scroll-text-reveal](references/effects/scroll-text-reveal.md)、[scroll-progress-svg](references/effects/scroll-progress-svg.md)
  - 转场：[creative-preloaders](references/effects/creative-preloaders.md)、[page-transitions](references/effects/page-transitions.md)、[stagger-reveal](references/effects/stagger-reveal.md)
  - 背景：[aurora-mesh-gradient](references/effects/aurora-mesh-gradient.md)、[retro-crt-grain](references/effects/retro-crt-grain.md)、[breathing-grid-dots](references/effects/breathing-grid-dots.md)
  - 物理/趣味：[physics-drop](references/effects/physics-drop.md)、[confetti-cannon](references/effects/confetti-cannon.md)、[tactile-keys-audio](references/effects/tactile-keys-audio.md)、[stickman-duel](references/effects/stickman-duel.md)
  - 空间：[tag-cloud-cube](references/effects/tag-cloud-cube.md)、[interactive-3d-object](references/effects/interactive-3d-object.md)、[custom-context-menu](references/effects/custom-context-menu.md)
  - 组件/滤镜：[gooey-blob](references/effects/gooey-blob.md)、[pixel-mosaic-transition](references/effects/pixel-mosaic-transition.md)、[before-after-slider](references/effects/before-after-slider.md)、[audio-visualizer](references/effects/audio-visualizer.md)

## 来源与许可

本 Skill 的特效实现来自作者提供的 Web Effects 1.1 原始合集；本项目负责整理元数据、索引、画廊、参考卡与可移植 Skill。原始演示按 **MIT License** 发布，可自由使用、修改、分发（保留版权与许可声明）；第三方商标、字体或由使用者替换的业务内容不在许可范围内。原始合集未附明确许可证文本时，本项目以其开源发布作为许可选择；如需采用其他许可证，由版权持有人决定。
