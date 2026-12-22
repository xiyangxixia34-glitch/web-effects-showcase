# 滚动文字逐字点亮 · Scroll Text Reveal

> `scroll-text-reveal` · 📜 滚动驱动动画 · v1.2 · 源文件 392 行 / 12.0 KB

## 一句话

文字随滚动进度由暗到亮逐字显影：第一段保留 14% 底字的半透明模式，第二段保留 0% 底字的流动文章模式，小屏自动减少动画位数。

## 最适合

- 品牌宣言长文
- 关于我们/故事页
- 引言式阅读体验

## 交互与反馈

- 向下滚动观看第一段文字逐字点亮
- 继续滚动体验第二段从完全透明到显现
- 向上滚动时文字平滑退回未读状态

## 技术要点

- 拆字为逐字 span
- 滚动进度映射 opacity
- sticky 视区 + 进度插值
- 窄屏响应式适配

## 可调参数与替换点

- 第一段基础透明度约 0.14，第二段约 0.00
- 逐字颜色、字号与最大宽度可改 CSS
- 进度映射在 applyRevealProgress 中

## 集成注意

拆字影响原生换行与复制，建议保留可访问的原始文本（aria-label 或 sr-only），每个视觉字符设 aria-hidden；移动端短句换行需实测。

## 检索标签

`逐字点亮` · `滚动文字` · `阅读显影` · `文字揭示` · `长文叙事` · `scroll text reveal` · `text reveal` · `scroll` · `opacity` · `typography`

## 源码定位

- Skill 内置源码：[demos/scroll-text-reveal.html](../../demos/scroll-text-reveal.html)（单文件、自包含；可直接用 `<iframe src="demos/scroll-text-reveal.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/scroll-text-reveal.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/scroll-text-reveal.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--pink`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
