# 边框流光追踪 · Glowing Border Tracker

> `glowing-border-track` · 🃏 卡片与容器交互 · v1.0 · 源文件 331 行 / 9.5 KB

## 一句话

指针在功能网格间移动时，多条相邻卡片的细边框同时被彩色流光点亮，并向周围溢出柔和的环境漫反射。

## 最适合

- 功能矩阵/服务列表
- 数据看板卡片
- SaaS 产品 Landing Page

## 交互与反馈

- 在六张卡片之间移动指针
- 切换青蓝 / 紫罗兰 / 琥珀 / 翡翠四套主题
- 观察光晕跨越卡片缝隙连续追踪

## 技术要点

- CSS 变量 --glow-color / --glow-soft
- JS 同步指针坐标到各卡片
- radial-gradient 边框夹层高光
- 多层内阴影/外发光

## 可调参数与替换点

- 边框夹层厚约 1.5px，主体卡片圆角约 24px
- 主题按钮切换 --glow-color 与 --glow-soft
- 卡片数量、网格列数与光斑半径可按布局修改

## 集成注意

效果核心是外层发光壳与内层实底卡片之间的极细缝隙；改成不同圆角或不等高布局时需同步内层圆角和坐标映射。演示保持中性暗色底突出光色。

## 检索标签

`边框流光` · `卡片高亮` · `鼠标跟随` · `发光边框` · `渐变边框` · `glowing border` · `border` · `cards` · `hover` · `gradient`

## 源码定位

- Skill 内置源码：[demos/glowing-border-track.html](../../demos/glowing-border-track.html)（单文件、自包含；可直接用 `<iframe src="demos/glowing-border-track.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/glowing-border-track.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/glowing-border-track.html)
- CSS 自定义属性：`--bg`、`--border-dim`、`--card-bg`、`--glow-color`、`--glow-soft`、`--grid-hover`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
