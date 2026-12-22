# 视差滚动 · Parallax Layered Landscape

> `parallax-scroll` · 📜 滚动驱动动画 · v1.0 · 源文件 427 行 / 13.4 KB

## 一句话

多层 SVG 山景、超大标题与三列卡片以不同速度差动，标题在山峦之间穿行，形成有前后纵深的滚动叙事。

## 最适合

- 品牌故事长页
- 户外/旅行主题站
- 产品发布叙事

## 交互与反馈

- 上下滚动页面浏览首屏山景
- 观察远景星月、中景山、前景山与大标题不同速度
- 继续下滚查看三列卡片以不同方向错位浮动

## 技术要点

- scroll + requestAnimationFrame 节流
- translate3d 分层位移
- 多层内联 SVG 山峰与 z-index 遮挡
- 滚动进度映射

## 可调参数与替换点

- 速度示例：远景 0.15x、中景 0.45x、前景 1.0x
- 下方三列速度约 -0.08x / +0.09x / -0.14x
- 替换内联 SVG 素材即可换主题

## 集成注意

应把 SVG 与文字作为一组放进目标 section；若宿主改用内部滚动容器，监听需由 window.scrollY 改为容器 scrollTop。不要堆叠过多 will-change 图层。

## 检索标签

`视差滚动` · `多层背景` · `滚动叙事` · `山景` · `首屏视差` · `parallax` · `scrolling` · `mountains` · `svg` · `depth`

## 源码定位

- Skill 内置源码：[demos/parallax-scroll.html](../../demos/parallax-scroll.html)（单文件、自包含；可直接用 `<iframe src="demos/parallax-scroll.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/parallax-scroll.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/parallax-scroll.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
