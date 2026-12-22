# 粘性液态融合 · Gooey Blob & Metaball Menus

> `gooey-blob` · 🧪 实用组件与高级滤镜 · v1.1 · 源文件 680 行 / 22.6 KB

## 一句话

用 SVG 高斯模糊加 alpha 阈值锐化实现粘性液态融合：水银主滴吞噬蓝滴成长、碰到紫红爆裂因子触发飞溅；另有放射悬浮菜单与沸腾熔岩灯两套场景。

## 最适合

- 创意品牌/艺术活动页
- 趣味悬浮导航/菜单
- 音乐/潮流着陆页

## 交互与反馈

- 场景一：移动指针控制水银主滴，吞噬蓝滴变大，碰紫红因子触发爆裂飞溅与得分
- 切换水银吞噬 / 粘性悬浮菜单 / 沸腾熔岩灯三场景
- 场景二：点击或悬停液态菜单项展开/触发融合动效

## 技术要点

- SVG feGaussianBlur + feColorMatrix alpha 阈值滤镜
- Canvas/CSS 元素在同一滤镜域融合
- 面积守恒半径公式 R=√(R²+r²)
- 粒子飞溅与 DOM 菜单交互

## 可调参数与替换点

- 三场景：水银吞噬 / 粘液悬浮菜单 / 沸腾熔岩灯
- 主滴初始半径约 36px，吃球后按面积公式增长
- 爆裂因子击碎为约 26 颗飞溅液滴

## 集成注意

SVG filter 在大面积/移动端开销较高，应限制滤镜容器尺寸；三场景共享一套过滤与循环，移植时建议拆分独立模块按需加载，避免残留监听。

## 检索标签

`粘性融合` · `Gooey` · `SVG滤镜` · `液态` · `熔岩灯` · `水滴吞噬` · `悬浮菜单` · `gooey` · `blob` · `metaball` · `svg filter` · `liquid`

## 源码定位

- Skill 内置源码：[demos/gooey-blob.html](../../demos/gooey-blob.html)（单文件、自包含；可直接用 `<iframe src="demos/gooey-blob.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/gooey-blob.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/gooey-blob.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
