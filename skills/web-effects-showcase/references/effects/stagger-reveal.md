# 元素入场交错 · Staggered Card Reveal

> `stagger-reveal` · ⏳ 页面加载与转场 · v1.2 · 源文件 436 行 / 12.4 KB

## 一句话

八张卡片按 110ms 间隔依次入场，支持上浮淡入、Q 弹果冻、3D 翻牌与对角波浪四种基于 Web Animations API 的动效。

## 最适合

- 功能介绍网格
- 相册/商品列表首屏
- 仪表盘模块入场

## 交互与反馈

- 切换上浮 / 果冻 / 3D 翻牌 / 对角波浪四种模式自动重播
- 点击重播按钮重新触发入场
- 快速连点自动取消上一轮动画避免叠帧

## 技术要点

- Web Animations API element.animate()
- 约 110ms 基准交错间隔
- transform + opacity
- 对角波浪 row + col 延迟
- Animation.cancel 清理

## 可调参数与替换点

- 基准交错 110ms，可调小以免首屏显得慢
- 四种模式：上浮 / 果冻回弹 / 3D翻牌 / 对角波浪
- 单卡时长、位移与缓动在 playStaggerAnimation 及过渡表中

## 集成注意

使用真实首屏内容时缩短延迟避免初始空白；对 prefers-reduced-motion 用户直接显示终态，重播前取消旧动画并在页面不可见时暂停。

## 检索标签

`入场动画` · `交错动画` · `列表渐入` · `翻牌入场` · `WAAPI` · `staggered animation` · `reveal` · `cards` · `web animations api` · `entrance`

## 源码定位

- Skill 内置源码：[demos/stagger-reveal.html](../../demos/stagger-reveal.html)（单文件、自包含；可直接用 `<iframe src="demos/stagger-reveal.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/stagger-reveal.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/stagger-reveal.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--pink`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
