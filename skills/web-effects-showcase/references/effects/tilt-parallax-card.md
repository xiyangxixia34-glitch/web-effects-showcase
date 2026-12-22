# 3D 倾斜视差卡片 · 3D Tilt Parallax Card

> `tilt-parallax-card` · 🃏 卡片与容器交互 · v1.0 · 源文件 397 行 / 12.2 KB

## 一句话

卡片随指针产生 3D 透视倾斜，内部徽章、图标、名字、描述以不同 translateZ 浮空分层，并叠加随角度移动的全息高光。

## 最适合

- 作品集项目卡
- 会员/VIP 权益卡
- 游戏抽卡展示

## 交互与反馈

- 在卡片上移动指针观察 3D 倾斜与内部图层景深
- 切换标准 16° / 立体 26° 两档倾角
- 开关全息镭射反光

## 技术要点

- perspective + transform-style: preserve-3d
- rotateX / rotateY + translateZ
- CSS 变量 --gx / --gy
- radial-gradient 全息高光

## 可调参数与替换点

- 倾角：标准 16° / 立体 26°
- 内部景深层级约 25px–55px
- 全息反光为 overlay 混合模式，可一键关闭

## 集成注意

移动端无 hover 会保持平放，这是可接受降级；不要在倾斜卡内放需要精确点击的小控件，并限制同时启用 3D 的大卡片数量。

## 检索标签

`3D卡片` · `倾斜卡片` · `视差` · `全息高光` · `悬浮卡片` · `tilt card` · `parallax` · `3d` · `holographic` · `hover`

## 源码定位

- Skill 内置源码：[demos/tilt-parallax-card.html](../../demos/tilt-parallax-card.html)（单文件、自包含；可直接用 `<iframe src="demos/tilt-parallax-card.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/tilt-parallax-card.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/tilt-parallax-card.html)
- 监听事件：`mouseenter`、`mouseleave`、`mousemove`
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--gx`、`--gy`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
