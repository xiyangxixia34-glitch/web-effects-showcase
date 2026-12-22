# 光标拖尾与粒子 · Cursor Trail & Particles

> `cursor-trail` · 🖱️ 鼠标与光标交互 · v1.0 · 源文件 453 行 / 13.1 KB · **★ 重点推荐**

## 一句话

在指针轨迹上实时生成粒子拖尾，支持星星、贴纸、霓虹彩带、像素块与光晕残影五种风格，并带点击爆发。

## 最适合

- 作品集/个人主页
- 节日活动页
- 游戏化着陆页

## 交互与反馈

- 移动鼠标生成连续拖尾
- 点击画面触发一圈粒子爆发
- 切换五种拖尾风格

## 技术要点

- Canvas 2D
- 指针轨迹插值补点
- 粒子生命周期回收
- 独立透明画布

## 可调参数与替换点

- 五种风格：闪烁星星 / 飘浮贴纸 / 霓虹彩带 / 像素方块 / 光晕残影
- 粒子数量、重力、生命期与配色在 spawnParticle / render 中调整
- 需要限制高频采样与最大粒子数时不改交互也可独立限流

## 集成注意

全屏 Canvas 应位于业务按钮下方并设置 pointer-events: none；移动端没有真实 hover 拖尾，可按 pointermove 兼容并在低端设备减少粒子数量。

## 检索标签

`光标拖尾` · `粒子` · `鼠标跟随` · `点击爆发` · `彩带` · `星星` · `cursor trail` · `particles` · `cursor` · `canvas` · `neon`

## 源码定位

- Skill 内置源码：[demos/cursor-trail.html](../../demos/cursor-trail.html)（单文件、自包含；可直接用 `<iframe src="demos/cursor-trail.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/cursor-trail.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/cursor-trail.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
