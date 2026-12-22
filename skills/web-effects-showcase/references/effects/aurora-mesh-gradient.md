# 极光流体渐变光斑 · Aurora Mesh Gradient

> `aurora-mesh-gradient` · 🌌 背景与氛围渲染 · v1.0 · 源文件 394 行 / 12.0 KB

## 一句话

四团高饱和极光色在超大高斯模糊下以 screen 混合缓慢流动，第五个光斑随光标滑动；提供四套主题、流速切换与细颗粒噪点。

## 最适合

- AI/SaaS 产品 Hero
- 音乐/创意机构背景
- 深色主题着陆页

## 交互与反馈

- 移动鼠标牵引第五道流动光斑
- 切换极光漩涡 / 日落熔岩 / 深海冰川 / 翡翠森光四套配色
- 切换缓慢流动 / 加速巡航两档速度

## 技术要点

- mix-blend-mode: screen
- filter: blur(约 85px)
- SVG feTurbulence 细颗粒噪点
- CSS 变量 --c1..--c4 / --blur-amount / --speed-mult

## 可调参数与替换点

- 四套主题由按钮切换 --c1..--c4
- --blur-amount 约 85px，--speed-mult 控制流动速度
- 噪点纹理透明度约 4% 用于消除渐变色带

## 集成注意

大面积高半径 blur 很耗 GPU，移动端应降低模糊半径或光斑数量；背景放正文下层并验证对比度。提供 reduced-motion 静止回退。

## 检索标签

`极光背景` · `流体渐变` · `光斑背景` · `氛围背景` · `毛玻璃色彩` · `aurora` · `gradient` · `mesh gradient` · `background` · `blur` · `glow`

## 源码定位

- Skill 内置源码：[demos/aurora-mesh-gradient.html](../../demos/aurora-mesh-gradient.html)（单文件、自包含；可直接用 `<iframe src="demos/aurora-mesh-gradient.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/aurora-mesh-gradient.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/aurora-mesh-gradient.html)
- 监听事件：`click`
- CSS 自定义属性：`--bg`、`--blur-amount`、`--c1`、`--c2`、`--c3`、`--c4`、`--muted`、`--speed-mult`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
