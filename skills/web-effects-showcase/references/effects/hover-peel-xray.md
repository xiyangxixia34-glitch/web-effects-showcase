# 悬停穿透 · 透视 · 折角 · Hover X-Ray, Peel & Iris Reveal

> `hover-peel-xray` · 🃏 卡片与容器交互 · v1.0 · 源文件 387 行 / 12.0 KB

## 一句话

三张卡片分别展示半透明 X 光透视、右上角纸张折角掀起，以及从鼠标进入点扩散的虹膜圆形揭幕，底层藏有独立内容。

## 最适合

- 优惠券/盲盒彩蛋
- 产品核心功能揭秘
- 创意作品集项目

## 交互与反馈

- 移入卡片 01：表层变半透明呈现 X 光红色底层
- 移入卡片 02：右上角折角按不同进入方向掀起
- 移入卡片 03：从进入落点扩散虹膜圆窗，移出复原

## 技术要点

- 表层/底层叠放
- opacity: 0.22 透视
- clip-path polygon 动态折角
- clip-path circle at (x,y)
- mouseenter 记录动态原点

## 可调参数与替换点

- X 光态表层透明度约 0.22
- 折角大小由 polygon 坐标控制，进入方向由 mouseenter 计算
- 虹膜圆窗随指针位置变化，过渡时长约 0.6s

## 集成注意

每张卡必须准备真正不同的底层内容；若表层含链接/按钮，移入触发透明后需确认可操作性。不要把关键信息只放在 hover 态，给触屏和键盘用户提供点击/焦点替代。

## 检索标签

`悬停穿透` · `X光透视` · `折角` · `虹膜揭示` · `圆形裁剪` · `卡片交互` · `hover reveal` · `xray` · `peel` · `iris` · `clip path`

## 源码定位

- Skill 内置源码：[demos/hover-peel-xray.html](../../demos/hover-peel-xray.html)（单文件、自包含；可直接用 `<iframe src="demos/hover-peel-xray.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/hover-peel-xray.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/hover-peel-xray.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--gold`、`--ix`、`--iy`、`--muted`、`--pink`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
