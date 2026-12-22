# 动态呼吸网格波点 · Breathing Grid & Dots

> `breathing-grid-dots` · 🌌 背景与氛围渲染 · v1.0 · 源文件 401 行 / 12.2 KB

## 一句话

极简二维网格与点阵随指针和时间呼吸：局部高斯引力凹陷、放大渐变波点以及带投影的三维等高波浪三种模式。

## 最适合

- 科技/数据产品背景
- 极简企业官网 Hero
- 音乐/冥想氛围页

## 交互与反馈

- 移动指针使网格局部凹陷或波点被放大变色
- 点击触发环形冲击波向外扩散
- 切换引力网格 / 呼吸波点 / 三维波浪

## 技术要点

- Canvas 2D
- 高斯衰减权重（约 180px 影响半径）
- 正弦相位呼吸动画
- 点击 ripple 扩散

## 可调参数与替换点

- 指针影响半径约 180px
- 网格间距、点半径、呼吸速度与振幅在 initMesh / render 中
- 三种模式按钮切换

## 集成注意

视觉克制但全屏重绘仍消耗资源；作背景时监听宿主容器并避免拦截按钮，移动端降低网格行列数，reduced-motion 下可静止为首帧。

## 检索标签

`网格背景` · `波点背景` · `呼吸动效` · `极简背景` · `点阵` · `引力凹陷` · `grid` · `mesh` · `dots` · `breathing` · `canvas` · `minimal`

## 源码定位

- Skill 内置源码：[demos/breathing-grid-dots.html](../../demos/breathing-grid-dots.html)（单文件、自包含；可直接用 `<iframe src="demos/breathing-grid-dots.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/breathing-grid-dots.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/breathing-grid-dots.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
