# 3D 物体交互展示 · Interactive 3D Object Viewer

> `interactive-3d-object` · 🧊 3D 与空间视效 · v1.1 · 源文件 531 行 / 17.1 KB

## 一句话

不依赖 Three.js，用纯 Canvas 2D 自研 3D 管线展示二十面体、环面扭结与几何星盘仪器：拖拽 360° 旋转、滚轮缩放、带定向光照与线框透视。

## 最适合

- 科技产品/硬件展示
- AI/加密项目 Hero
- 互动教学/图形学演示

## 交互与反馈

- 移动鼠标让模型随视角轻倾
- 按住拖拽 360° 旋转，滚轮缩放
- 切换二十面体 / 环面扭结 / 星盘机械三模型，开关线框透视模式

## 技术要点

- 纯原生 JS 3D 投影管线
- 顶点投影、背面剔除、画家算法排序
- 法线点积定向光照
- Canvas 2D 渲染

## 可调参数与替换点

- 三模型：Torus / Icosahedron / Astrolabe
- 拖拽旋转叠加约 ±16° 鼠标视差，缩放由滚轮更新
- 线框模式开关、顶点数与投影参数在对应函数

## 集成注意

顶点与边数增加会迅速拖慢 Canvas 2D 绘制，移动端控制细分；只在 canvas/容器上监听滚轮并阻止默认滚动或设置明确模式，避免用户无法滚动页面。

## 检索标签

`3D模型` · `交互展示` · `Canvas` · `线框模式` · `二十面体` · `环面扭结` · `星盘仪器` · `3d` · `wireframe` · `torus` · `icosahedron` · `morph`

## 源码定位

- Skill 内置源码：[demos/interactive-3d-object.html](../../demos/interactive-3d-object.html)（单文件、自包含；可直接用 `<iframe src="demos/interactive-3d-object.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/interactive-3d-object.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/interactive-3d-object.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
