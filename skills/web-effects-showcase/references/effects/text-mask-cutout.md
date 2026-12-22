# 文字遮罩与镂空 · Text Masking & Cutout

> `text-mask-cutout` · 🔤 文字与排版动效 · v1.0 · 源文件 410 行 / 12.0 KB

## 一句话

把文字笔画当作窗口，让流光或流体在字里穿行：包含极光渐变填充、暗底视频镂空与浅色剪纸反相三种模式。

## 最适合

- 大型标题海报
- 品牌宣言 Hero
- 活动主视觉

## 交互与反馈

- 切换极光渐变 / 暗黑流体 / 浅色剪纸模式
- 文字内部透出动态 Canvas 流体
- 可替换中央主标题

## 技术要点

- background-clip: text
- mix-blend-mode: multiply / screen
- Canvas 2D 流体
- CSS 多层遮罩

## 可调参数与替换点

- 三种填充/镂空模式由按钮切换
- 标题文案与字号可替换，但建议保持短句
- 流体颜色和速度在 renderFluid 里调整

## 集成注意

multiply / screen 镂空必须配合底层高对比动态画面；如果换成纯色或浅色背景，需要重新选择文字颜色与混合模式。

## 检索标签

`文字遮罩` · `镂空` · `背景裁剪` · `混合模式` · `大标题` · `text mask` · `background clip` · `blend mode` · `cutout` · `typography`

## 源码定位

- Skill 内置源码：[demos/text-mask-cutout.html](../../demos/text-mask-cutout.html)（单文件、自包含；可直接用 `<iframe src="demos/text-mask-cutout.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/text-mask-cutout.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/text-mask-cutout.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
