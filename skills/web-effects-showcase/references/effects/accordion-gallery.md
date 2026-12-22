# 手风琴展开画廊 · Accordion Gallery

> `accordion-gallery` · 🃏 卡片与容器交互 · v1.0 · 源文件 451 行 / 13.5 KB

## 一句话

横向折叠画廊手风琴：悬停或点击将当前项弹性展开，背景图从放大态收回，详情文字延迟浮现，窄屏自动改为纵向堆叠。

## 最适合

- 摄影/设计作品集
- 产品系列展示
- 团队/项目精选

## 交互与反馈

- 悬停任意折叠项平滑展开，其他项自动收窄
- 开启点击锁定后可点选展开项
- 窄屏自动切换为纵向布局

## 技术要点

- Flexbox flex-grow 1 → 5.5
- background-size/transform scale 1.18 → 1
- 详情淡入延迟 220ms
- 媒体查询响应式

## 可调参数与替换点

- 展开弹性比例 flex 1 ↔ 5.5
- 背景缩放 1.18 → 1，过渡约 0.8s
- 文字详情延迟 220ms 淡入

## 集成注意

建议保留 3–5 项，过多会压缩折叠态宽度。替换四张内置插图时用足够分辨率的竖图；点击锁定后要给当前项 aria-expanded 等状态语义。

## 检索标签

`手风琴` · `画廊展开` · `悬停展开` · `点击锁定` · `横向折叠` · `accordion` · `gallery` · `flex` · `hover` · `responsive`

## 源码定位

- Skill 内置源码：[demos/accordion-gallery.html](../../demos/accordion-gallery.html)（单文件、自包含；可直接用 `<iframe src="demos/accordion-gallery.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/accordion-gallery.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/accordion-gallery.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
