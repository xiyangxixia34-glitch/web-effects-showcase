# 交互式流体与水波纹 · Interactive Fluid & Ripples

> `fluid-ripples` · 🌌 背景与氛围渲染 · v1.3 · 源文件 651 行 / 20.4 KB · **★ 重点推荐**

## 一句话

实时二维波动仿真：指针划过注入墨量并激起水波，点击产生水花，支持深海折射、白底浓黑水墨与黑底白色牛奶流体三种主题，并可自动滴墨。

## 最适合

- 创意互动 Hero
- 艺术/品牌沉浸页
- 互动背景与装置预览

## 交互与反馈

- 移动或按住拖动指针在画布上注入扰动
- 点击画布激起环状水花
- 切换深海 / 水墨 / 牛奶三种流体主题，开启或关闭自动滴墨

## 技术要点

- Canvas 2D 高度场/波动方程（双缓冲脚本）
- 前后帧高度梯度扭曲背景折射
- 指针速度注入 + 点击水花
- 高 DPI 适配与主题着色

## 可调参数与替换点

- 三种流体主题按钮切换配色/着色策略
- 自动滴墨开关（rainBtn）
- 波传播系数、阻尼、注入半径与强度在两个脚本中

## 集成注意

逐像素仿真对 CPU 压力大，限制仿真分辨率与 DPR；作为局部背景时把指针坐标转换为 canvas 坐标并保留触摸操作，移动端减小仿真画布后拉伸显示。

## 检索标签

`流体` · `水波纹` · `交互式背景` · `水墨` · `牛奶流体` · `折射` · `fluid` · `ripple` · `water` · `canvas` · `ink` · `simulation`

## 源码定位

- Skill 内置源码：[demos/fluid-ripples.html](../../demos/fluid-ripples.html)（单文件、自包含；可直接用 `<iframe src="demos/fluid-ripples.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/fluid-ripples.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/fluid-ripples.html)
- CSS 自定义属性：`--bg`、`--border`、`--btn-active-bg`、`--btn-active-text`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
