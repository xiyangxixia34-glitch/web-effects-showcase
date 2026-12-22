# 拟物按键与网页音效 · Tactile Keys & Web Audio

> `tactile-keys-audio` · 🎱 物理引擎与趣味彩蛋 · v1.1 · 源文件 735 行 / 26.3 KB

## 一句话

拟物机械键盘与掌机按钮带实时合成音效，同时操控上方舞台的火柴人移动、跳跃、蹲下、出拳与飞踢；无需任何音频文件。

## 最适合

- 极客个人作品集
- 音乐/键盘品牌互动页
- 游戏化个人介绍

## 交互与反馈

- 按住虚拟键盘/掌机按钮或用电脑实体键盘控制火柴人
- WASD / 方向键 / ZX 等键位映射动作，含跳跃、下蹲、出拳、飞踢
- 切换青轴 Clicky / 红轴 Thock / 8-bit Retro 三套合成音色

## 技术要点

- Canvas 2D 火柴人骨架/姿态动画
- Web Audio API 实时合成（振荡器+噪声+包络）
- Pointer 与键盘事件统一
- 按键状态机与角色动作状态机

## 可调参数与替换点

- 三套音色：Clicky / Thock / Retro 8-bit
- 火柴人动作与键位映射在 triggerStickmanAction 等函数
- 合成器频率、衰减、噪声与滤波参数在声音函数中

## 集成注意

AudioContext 必须在用户手势后 resume；全局键盘监听要跳过输入框并限定本组件激活时，避免抢占宿主快捷键。移动端没有实体键盘，需保留足够大的屏幕按键。

## 检索标签

`机械键盘` · `拟物按键` · `网页音效` · `Web Audio` · `火柴人` · `键盘互动` · `合成器` · `tactile` · `keyboard` · `synth` · `stickman` · `audio`

## 源码定位

- Skill 内置源码：[demos/tactile-keys-audio.html](../../demos/tactile-keys-audio.html)（单文件、自包含；可直接用 `<iframe src="demos/tactile-keys-audio.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/tactile-keys-audio.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/tactile-keys-audio.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--muted`、`--panel`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
