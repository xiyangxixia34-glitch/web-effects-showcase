# 悬停上下翻滚文字 · Hover Rolling Typography

> `hover-roll-text` · 🔤 文字与排版动效 · v1.1 · 源文件 474 行 / 13.3 KB

## 一句话

悬停时将原文案翻页替换为第二套文案，支持整行平滑、逐字阶梯与 3D 滚筒翻转三种模式，并带复制源码反馈。

## 最适合

- 导航链接文案切换
- CTA 隐藏优惠/彩蛋
- 互动个人签名

## 交互与反馈

- 悬停第一行文案观察替换文案
- 切换整行翻滚 / 逐字波浪 / 3D 滚筒
- 点击底部按钮复制源码并显示 COPIED 状态

## 技术要点

- data-text / data-hover 双文案
- overflow 裁切 + translateY
- 逐字 --i 级联延迟
- preserve-3d 正交翻转

## 可调参数与替换点

- 通过 data-text 与 data-hover 配置两套文案
- 三模式按钮切换
- 滚动时长/逐字延迟在 CSS 变量与 transition 中

## 集成注意

双文案长度相差较大时整行模式会改变宽度，应固定 min-width；触屏无 hover 时可改为点击/聚焦触发。

## 检索标签

`翻滚文字` · `悬停替换` · `导航动效` · `3D文字` · `文字翻滚` · `roll text` · `hover reveal` · `typography` · `3d`

## 源码定位

- Skill 内置源码：[demos/hover-roll-text.html](../../demos/hover-roll-text.html)（单文件、自包含；可直接用 `<iframe src="demos/hover-roll-text.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/hover-roll-text.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/hover-roll-text.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--gold`、`--muted`、`--pink`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
