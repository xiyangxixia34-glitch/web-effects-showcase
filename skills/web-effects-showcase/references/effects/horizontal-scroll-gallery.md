# 横向滚动画廊 · Sticky Horizontal Scroll Gallery

> `horizontal-scroll-gallery` · 📜 滚动驱动动画 · v1.0 · 源文件 468 行 / 14.6 KB

## 一句话

把纵向滚动映射成横向画廊轨道：sticky 视口锁定画面，五张宽幅项目卡横向巡游，带阻尼缓动与背景水印视差。

## 最适合

- 作品集项目巡礼
- 产品系列时间线
- 摄影展/案例长廊

## 交互与反馈

- 持续向下滚动，页面在画廊段暂时锁定并横向推进
- 观察 01–05 项目卡依次进入视口
- 滚回顶部反向还原，小屏自动调整轨道尺度

## 技术要点

- position: sticky; top: 0
- 360vh 外层滚动高度
- scrollY → translate3d(-X)
- Lerp 阻尼平滑
- resize 自适应轨道宽度

## 可调参数与替换点

- 外层滚动高度示例 360vh，可按项目数调整
- Lerp 阻尼约 0.12
- 轨道总宽由卡片数量与间距计算

## 集成注意

触屏纵向滑动同样可驱动；若嵌入固定高度容器，需重新基准化 scrollTop，避免整页 360vh 与宿主滚动冲突。移动端检查每屏可见卡片数与文字可读性。

## 检索标签

`横向滚动` · `滚动画廊` · `粘性视口` · `水平滚动` · `阻尼缓动` · `horizontal scroll` · `sticky` · `gallery` · `lerp`

## 源码定位

- Skill 内置源码：[demos/horizontal-scroll-gallery.html](../../demos/horizontal-scroll-gallery.html)（单文件、自包含；可直接用 `<iframe src="demos/horizontal-scroll-gallery.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/horizontal-scroll-gallery.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/horizontal-scroll-gallery.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
