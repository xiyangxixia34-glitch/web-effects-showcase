# 滚动进度与路径描边 · Scroll Progress & SVG Path

> `scroll-progress-svg` · 📜 滚动驱动动画 · v1.1 · 源文件 461 行 / 14.2 KB

## 一句话

滚动时同步推进顶部 4px 进度条、右下角旋转徽章和贯穿长页的 S 形发光 SVG 轨迹，抵达节点时对应里程碑卡片浮起并变亮。

## 最适合

- 年度总结/里程碑时间线
- 产品路线图
- 个人履历长页

## 交互与反馈

- 向下滚动，顶部进度条增长且 S 形光轨逐步描出
- 到达里程碑节点时对应卡片浮起发光
- 点击右下角旋转徽章平滑回到顶部

## 技术要点

- scrollY / (scrollHeight - innerHeight)
- stroke-dasharray / stroke-dashoffset
- path.getTotalLength()
- CSS 旋转与回顶按钮

## 可调参数与替换点

- 进度条高 4px，使用青紫渐变
- 徽章旋转系数约 scrollY × 0.25deg
- 里程碑触发百分比阈值在 updateScrollEffects 中

## 集成注意

SVG 节点与卡片顺序要对应；替换长页后让路径以 viewBox / preserveAspectRatio 适配，移动端检查路径与卡片是否重叠，回顶按钮要能被键盘触发。

## 检索标签

`滚动进度` · `路径描边` · `SVG轨迹` · `里程碑时间线` · `回顶按钮` · `scroll progress` · `svg stroke` · `timeline` · `reveal` · `dashoffset`

## 源码定位

- Skill 内置源码：[demos/scroll-progress-svg.html](../../demos/scroll-progress-svg.html)（单文件、自包含；可直接用 `<iframe src="demos/scroll-progress-svg.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/scroll-progress-svg.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/scroll-progress-svg.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--pink`、`--purple`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
