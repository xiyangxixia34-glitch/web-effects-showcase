# 动态粒子与几何连线 · Particles & Constellation Network

> `particles-constellation` · 🌌 背景与氛围渲染 · v1.1 · 源文件 561 行 / 16.7 KB · **★ 重点推荐**

## 一句话

Canvas 粒子系统提供几何连线网络、深空流星、樱花雨与飘雪四种场景；左右移动指针形成风场，点击空白释放涟漪推开粒子。

## 最适合

- 科技/AI 产品背景
- 节日/季节主题页
- 互动大屏与展厅

## 交互与反馈

- 在空白处移动鼠标，节点靠拢/受风场影响
- 点击空白释放发光涟漪推开粒子
- 切换几何连线 / 深空流星 / 樱花雨 / 飘雪四种场景

## 技术要点

- Canvas 2D
- 欧氏距离动态连线（阈值约 135px）
- 指针风场与点击扩散波纹
- 贝塞尔花瓣 + 正弦翻转
- 高 DPI DPR 适配

## 可调参数与替换点

- 连线距离阈值约 135px
- 四种场景由底部按钮切换，各场景粒子数/速度/颜色独立
- 点击涟漪半径与推力、指针风场强度在交互逻辑中

## 集成注意

全屏高 DPI Canvas 在大屏耗性能，需限制 DPR 上限与粒子数量；作页面背景时设置 pointer-events: none，并把交互监听挂在 window 或宿主背景容器，避免阻断正文操作。

## 检索标签

`粒子背景` · `几何连线` · `星座网络` · `樱花雨` · `流星` · `雪花` · `canvas` · `particles` · `constellation` · `network` · `lines` · `sakura` · `snow`

## 源码定位

- Skill 内置源码：[demos/particles-constellation.html](../../demos/particles-constellation.html)（单文件、自包含；可直接用 `<iframe src="demos/particles-constellation.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/particles-constellation.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/particles-constellation.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
