# 玻璃拟态与液态玻璃 · Glassmorphism & Liquid Glass

> `glassmorphism-liquid-glass` · 🃏 卡片与容器交互 · v1.0 · 源文件 471 行 / 13.4 KB

## 一句话

在彩色动态光斑上呈现磨砂玻璃卡片，支持三档预设切换，并可拖动液态玻璃透镜在文字和卡片上滑动，观察折射扭曲。

## 最适合

- Apple 风/极简科技 Hero
- 数据概览卡片
- 音乐/媒体播放器面板

## 交互与反馈

- 在粗 / 中 / 细模糊三档预设间切换
- 按住右上角液态透镜拖动，观察折射扭曲
- 切换彩色光斑/极光背景主题（如页面提供）

## 技术要点

- backdrop-filter: blur + saturate
- 多层半透明边框/内高光
- Pointer 拖拽透镜
- 动态彩色光斑底景

## 可调参数与替换点

- 模糊档位：6px / 18px / 34px
- 边框高光与噪声纹理控制玻璃厚度感
- 可调 --glass-bg / --glass-border / --glass-highlight 等变量（以源码为准）

## 集成注意

backdrop-filter 大面积叠层非常耗 GPU，避免整页堆叠多个玻璃层；不支持该特性的浏览器应提供半透明实色回退，确保文字对比度。

## 检索标签

`玻璃拟态` · `液态玻璃` · `毛玻璃` · `磨砂玻璃` · `backdrop-filter` · `glassmorphism` · `liquid glass` · `blur` · `glass`

## 源码定位

- Skill 内置源码：[demos/glassmorphism-liquid-glass.html](../../demos/glassmorphism-liquid-glass.html)（单文件、自包含；可直接用 `<iframe src="demos/glassmorphism-liquid-glass.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/glassmorphism-liquid-glass.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/glassmorphism-liquid-glass.html)
- 监听事件：`click`
- CSS 自定义属性：`--accent`、`--bg`、`--glass-bg`、`--glass-blur`、`--glass-border`、`--glass-shadow`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
