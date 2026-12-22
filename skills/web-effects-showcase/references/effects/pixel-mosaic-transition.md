# 像素化与马赛克过渡 · Pixel Mosaic Transition

> `pixel-mosaic-transition` · 🧪 实用组件与高级滤镜 · v1.1 · 源文件 495 行 / 16.2 KB

## 一句话

将悬停去马赛克、模拟图片加载或局部窥视镜中的画面从粗马赛克逐级还原为清晰画面，内置程序化绘制的霓虹风合成插画，零外部图片。

## 最适合

- 图片/摄影作品集预览
- 复古游戏/音乐页
- 创意加载占位

## 交互与反馈

- 悬停去马赛克：指针对准方格画面，像素块由粗到细快速还原
- 渐进加载：点击重播按钮模拟马赛克到高清图的加载过渡
- 局部窥视镜：移动指针局部变清晰，周围保持马赛克

## 技术要点

- Canvas 2D
- 离屏低分辨率缓冲 + imageSmoothingEnabled = false
- 阶梯量化像素块
- 像素块随机显露/时间序列
- 程序化绘制的合成插画

## 可调参数与替换点

- 三套演示模式与重播按钮（replayBtn）
- 像素块大小/缩减阶梯在 drawPixelatedImage / renderLoop 中
- 嵌入真实图片时替换程序化绘制为离屏预加载的 drawImage

## 集成注意

真实图片注意 CORS 与加载完成时机；局部模式持续重绘像素，应限制 canvas 尺寸、使用离屏缓冲，并处理触屏坐标。

## 检索标签

`像素化` · `马赛克` · `图片加载` · `悬停过渡` · `局部揭示` · `Canvas` · `pixelate` · `mosaic` · `reveal` · `loading` · `retro` · `pixel art`

## 源码定位

- Skill 内置源码：[demos/pixel-mosaic-transition.html](../../demos/pixel-mosaic-transition.html)（单文件、自包含；可直接用 `<iframe src="demos/pixel-mosaic-transition.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/pixel-mosaic-transition.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/pixel-mosaic-transition.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--pink`、`--text`
- 函数/入口定位（行号供阅读源码时搜索参考）：
  - `drawMountainLayer()` — 约第 65 行

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
