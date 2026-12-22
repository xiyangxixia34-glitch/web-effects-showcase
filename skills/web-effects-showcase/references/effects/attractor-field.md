# 光标排斥与吸引力场 · Cursor Repel & Attract Field

> `attractor-field` · 🖱️ 鼠标与光标交互 · v1.0 · 源文件 411 行 / 11.8 KB

## 一句话

全屏高密度点阵或字符矩阵随指针排斥、吸附、指向或偏转，内置弹簧回弹与点击脉冲冲击波。

## 最适合

- 科技展厅首页
- AI/数据产品背景
- 互动海报

## 交互与反馈

- 在屏幕空白处滑动拨动节点或字符
- 点击页面释放扩散脉冲波
- 切换排斥力场 / 黑洞引力 / 字符矩阵 / 磁针矩阵

## 技术要点

- Canvas 2D
- 胡克定律弹簧回弹
- 距离映射尺寸与青紫渐变色
- 点击脉冲

## 可调参数与替换点

- 四种模式：排斥 / 引流 / 字符矩阵 / 磁针
- 网格密度、弹簧刚度/阻尼与冲击波强度在 initGrid / animate 中
- 色彩按偏离位移距离映射

## 集成注意

演示中 Canvas 覆盖全屏并监听指针；嵌入真实页面时用 pointer-events: none 或仅在背景容器监听，避免遮挡 CTA，移动端需降低网格密度。

## 检索标签

`光标排斥` · `吸引力场` · `点阵` · `字符矩阵` · `磁针` · `粒子交互` · `attractor` · `repel` · `field` · `canvas` · `spring`

## 源码定位

- Skill 内置源码：[demos/attractor-field.html](../../demos/attractor-field.html)（单文件、自包含；可直接用 `<iframe src="demos/attractor-field.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/attractor-field.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/attractor-field.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
