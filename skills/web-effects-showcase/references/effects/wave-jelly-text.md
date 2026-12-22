# 波浪与果冻文字 · Wave & Jelly Typography

> `wave-jelly-text` · 🔤 文字与排版动效 · v1.0 · 源文件 414 行 / 12.6 KB

## 一句话

把句子拆成独立字符：鼠标横扫产生高斯波浪，橡皮糖式挤压回弹，或自动正弦律动，支持实时输入自定义文字。

## 最适合

- 轻松/童趣品牌
- 个性签名 Hero
- 活动趣味标题

## 交互与反馈

- 在文字上方左右移动指针，拨动连续波浪
- 切换鼠标涟漪 / 果冻弹跳 / 自动正弦波浪
- 输入框实时替换文案

## 技术要点

- 字符拆分 + --i 索引变量
- 高斯钟形衰减
- Squash & Stretch 体积守恒形变
- CSS transform

## 可调参数与替换点

- 指针高斯衰减的宽度/振幅在响应函数中
- --i 控制逐字波浪延迟
- 三种模式按钮切换，自动模式无需指针

## 集成注意

拆字会改变选择与读屏体验，给容器补充 aria-label 并给视觉字符层 aria-hidden；中英文混排时字宽与行高需实测。

## 检索标签

`波浪文字` · `果冻文字` · `弹性文字` · `鼠标跟随` · `字符动画` · `wave text` · `jelly` · `bounce` · `typography` · `hover`

## 源码定位

- Skill 内置源码：[demos/wave-jelly-text.html](../../demos/wave-jelly-text.html)（单文件、自包含；可直接用 `<iframe src="demos/wave-jelly-text.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/wave-jelly-text.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/wave-jelly-text.html)
- 监听事件：`animationend`、`mouseenter`
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--pink`、`--text`、`--yellow`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
