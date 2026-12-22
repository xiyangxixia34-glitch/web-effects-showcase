# 磁吸按钮 · Magnetic Buttons & Global Core

> `magnetic-buttons` · 🖱️ 鼠标与光标交互 · v1.4 · 源文件 522 行 / 16.4 KB

## 一句话

按钮与右上角全局磁力核心随指针方向偏移，局部按钮与全局核心独立受力，指针离开窗口后弹性归位。

## 最适合

- 作品集 CTA
- 产品发布页
- 品牌互动按钮

## 交互与反馈

- 移动指针，牵引全屏持续生效的紫色核心
- 切换标准 0.52x / 超强吸附 0.82x
- 进入局部蓝色感应区体验双重磁力联动

## 技术要点

- 指针向量位移计算
- CSS transform 过渡
- 弹性回弹缓动
- 局部与全局独立物理参数

## 可调参数与替换点

- 磁力强度两档：0.52x / 0.82x
- 磁力半径、感应圈尺寸与回弹时长在脚本/CSS 中调整
- 全局核心锚点由 globalAnchor 决定

## 集成注意

演示版故意让全局核心在整个页面持续受牵引；集成到已有页面时建议把监听范围限定到目标 section，避免干扰导航和表单控件，同时保留键盘可见焦点。

## 检索标签

`磁吸按钮` · `磁力` · `鼠标跟随` · `CTA` · `按钮动效` · `magnetic button` · `magnet` · `pointer` · `cta`

## 源码定位

- Skill 内置源码：[demos/magnetic-buttons.html](../../demos/magnetic-buttons.html)（单文件、自包含；可直接用 `<iframe src="demos/magnetic-buttons.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/magnetic-buttons.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/magnetic-buttons.html)
- 监听事件：`mouseleave`、`mousemove`
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--purple`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
