# 前后对比滑块 · Before/After Comparison Slider

> `before-after-slider` · 🧪 实用组件与高级滤镜 · v1.0 · 源文件 517 行 / 17.2 KB

## 一句话

支持拖拽、点击跳转与键盘左右键控制的前后对比滑块，用单一 --split 变量同时驱动双层裁切与分割手柄，含三组内置对比预设。

## 最适合

- 修图/滤镜/设计作品对比
- 产品改版前后展示
- 质检/效果演示

## 交互与反馈

- 按住中央分割线左右拖动
- 点击画面任意位置让分割线跳到该位置
- 获得焦点后按左右方向键按 2% 步进微调，切换三组预设

## 技术要点

- clip-path: inset() 双层叠放
- CSS 变量 --split 驱动裁切与手柄位置
- Pointer Events
- 键盘方向键 + ARIA slider 语义

## 可调参数与替换点

- --split 百分比同时驱动裁切边界与手柄位置
- 支持点击定位与方向键 2% 步进
- 内置三组预设对比（如线稿/霓虹、黑白/HDR、不透明/毛玻璃，以实际按钮为准）

## 集成注意

两张图层必须同尺寸绝对定位叠放；触屏拖拽需要 touch-action: none（仅作用于滑块），保留 role=slider、aria-valuenow 和可见焦点环。

## 检索标签

`前后对比` · `滑块` · `对比图` · `clip-path` · `键盘无障碍` · `before after` · `comparison slider` · `split` · `drag` · `accessibility`

## 源码定位

- Skill 内置源码：[demos/before-after-slider.html](../../demos/before-after-slider.html)（单文件、自包含；可直接用 `<iframe src="demos/before-after-slider.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/before-after-slider.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/before-after-slider.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--split`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
