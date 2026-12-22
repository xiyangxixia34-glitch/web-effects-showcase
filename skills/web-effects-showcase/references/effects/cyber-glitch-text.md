# 赛博故障风文字 · Cyber Glitch Typography

> `cyber-glitch-text` · 🔤 文字与排版动效 · v1.0 · 源文件 399 行 / 11.9 KB

## 一句话

支持任意中英文自定义标语的故障字：RGB 通道错位、水平切片撕裂，提供周期干扰、狂暴过载和仅悬停三种模式。

## 最适合

- 电竞/赛博朋克着陆页
- 音乐节海报
- 科技发布会标题

## 交互与反馈

- 在输入框输入自定义标语，标题实时更新
- 切换周期电子干扰 / 狂暴高压 / 仅悬停触发
- 悬停或自动节拍触发故障

## 技术要点

- ::before / ::after attr(data-text) 两层镜像
- clip-path: inset() 切片
- CSS keyframes 色差偏移

## 可调参数与替换点

- 三档：周期电子干扰 / 狂暴高压过载 / 仅悬停
- --cyan、--pink、--yellow 控制色彩通道
- 动画关键帧与切片幅度在 CSS 中调整

## 集成注意

伪元素读取 data-text 属性，若由 JS 动态更新标题，必须同时设置 data-text 与文本内容，否则镜像层仍是旧文案。

## 检索标签

`赛博故障` · `故障文字` · `RGB分离` · `赛博朋克` · `文字撕裂` · `glitch` · `cyberpunk` · `rgb split` · `text` · `hover`

## 源码定位

- Skill 内置源码：[demos/cyber-glitch-text.html](../../demos/cyber-glitch-text.html)（单文件、自包含；可直接用 `<iframe src="demos/cyber-glitch-text.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/cyber-glitch-text.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/cyber-glitch-text.html)
- CSS 自定义属性：`--bg`、`--border`、`--card`、`--cyan`、`--muted`、`--pink`、`--text`、`--yellow`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
