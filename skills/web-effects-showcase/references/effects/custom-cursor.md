# 自定义趣味光标 · Custom Cursor Morphs

> `custom-cursor` · 🖱️ 鼠标与光标交互 · v1.2 · 源文件 465 行 / 14.9 KB

## 一句话

替换系统指针为四种可切换形态：跟随光环、复古像素、战术准星与智能反色圆点，仅在真实可交互元素上变形。

## 最适合

- 创意作品集
- 品牌活动微站
- 游戏化个人主页

## 交互与反馈

- 切换跟随光环 / 像素指针 / 准星 / 反色圆点
- 悬停按钮、链接等语义元素时触发 VIEW 文案变形
- 实时显示指针坐标

## 技术要点

- pointermove 实时定位
- requestAnimationFrame 跟随插值
- CSS 混合模式/transform

## 可调参数与替换点

- 四种光标样式由底部模式按钮切换
- 跟随光环延迟、尺寸与文案在 animateFollower 及对应 CSS 中调整
- 原生 cursor 需在桌面端隐藏并保留可点击区域

## 集成注意

系统光标被隐藏后需同时提供键盘焦点可见样式；触屏设备没有 hover 指针，建议在指针为 coarse 的设备停用或降级为默认光标。

## 检索标签

`自定义光标` · `鼠标指针` · `光标跟随` · `反色` · `像素指针` · `custom cursor` · `cursor` · `pointer` · `morph`

## 源码定位

- Skill 内置源码：[demos/custom-cursor.html](../../demos/custom-cursor.html)（单文件、自包含；可直接用 `<iframe src="demos/custom-cursor.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/custom-cursor.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/custom-cursor.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
