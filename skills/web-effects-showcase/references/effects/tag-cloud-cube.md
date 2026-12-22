# 3D 旋转标签云与魔方 · 3D Tag Cloud & Cube

> `tag-cloud-cube` · 🧊 3D 与空间视效 · v1.0 · 源文件 417 行 / 13.4 KB

## 一句话

28 个技能标签分布在 3D 球形标签云与玻璃魔方两种模型上，可拖拽带惯性自转、切换自动巡航，并按深度缩放、淡化和排序。

## 最适合

- 技能/技术栈展示
- 个人介绍/团队页
- 创意空间导航

## 交互与反馈

- 拖拽舞台任意方向旋转，松手后惯性滑行
- 切换球形标签云 / 玻璃魔方两种模型
- 开启或关闭自动巡航

## 技术要点

- 球面斐波那契/黄金角分布
- CSS 3D perspective + transform
- requestAnimationFrame 惯性阻尼
- 动态 z-index/深度透明度缩放

## 可调参数与替换点

- 技能标签数组按需替换，建议保持约 20–35 个
- 前后景缩放约 1.15→0.25 并随深度降透明度
- 惯性阻尼系数约 0.96，自转速度与魔方点位在对应函数

## 集成注意

标签太多会拥挤模糊，移动端拖拽需阻止页面滚动；3D transform 下小字号可能发虚，应限制运动速度并保证关键文字可选择/可读。

## 检索标签

`3D标签云` · `魔方` · `CSS3D` · `旋转标签云` · `拖拽惯性` · `自动巡航` · `tag cloud` · `3d cube` · `sphere` · `interactive` · `skill cloud`

## 源码定位

- Skill 内置源码：[demos/tag-cloud-cube.html](../../demos/tag-cloud-cube.html)（单文件、自包含；可直接用 `<iframe src="demos/tag-cloud-cube.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/tag-cloud-cube.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/tag-cloud-cube.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
