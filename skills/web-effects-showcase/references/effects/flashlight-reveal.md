# 手电筒暗夜探照灯揭示 · Spotlight Mask Reveal

> `flashlight-reveal` · 🖱️ 鼠标与光标交互 · v1.0 · 源文件 421 行 / 13.6 KB

## 一句话

在黑暗舞台中用手电筒光圈照亮隐藏的彩蛋卡片，支持柔光羽化、X 光圆镜与双人镜像三种遮罩模式，可用滚轮缩放光圈。

## 最适合

- 游戏化活动彩蛋
- 产品隐藏卖点
- 沉浸式互动叙事

## 交互与反馈

- 将指针移入黑暗舞台照亮隐藏节点，滚轮缩放光圈
- 切换柔光手电筒 / 锐利 X 光 / 双人同步镜像
- 实时查看光束模式与半径 HUD

## 技术要点

- radial-gradient + mask-image
- clip-path: circle()
- CSS 变量 --mx / --my / --beam-r
- wheel 缩放

## 可调参数与替换点

- 默认光束半径约 145px，可用滚轮增减
- 三模式按钮切换：柔和羽化 / X 光 / 双光束
- --mx / --my / --beam-r 驱动位置与半径

## 集成注意

它揭示的是暗处多个独立节点，区别于 spotlight-secret 的两套叠放文案。舞台需有确定尺寸才能正确换算相对坐标，滚轮监听只作用于舞台。

## 检索标签

`手电筒` · `探照灯` · `暗夜揭示` · `遮罩` · `X光透视` · `滚轮缩放` · `flashlight` · `spotlight` · `mask reveal` · `cursor` · `clip path`

## 源码定位

- Skill 内置源码：[demos/flashlight-reveal.html](../../demos/flashlight-reveal.html)（单文件、自包含；可直接用 `<iframe src="demos/flashlight-reveal.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/flashlight-reveal.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/flashlight-reveal.html)
- CSS 自定义属性：`--accent`、`--beam-r`、`--bg`、`--border`、`--card`、`--muted`、`--mx`、`--my`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
