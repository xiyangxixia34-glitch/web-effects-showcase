# 双人同屏火柴人格斗 · Neon Stickman Duel

> `stickman-duel` · 🥷 意外彩蛋 · v1.1 · 源文件 1388 行 / 43.5 KB

## 一句话

完整可玩的双人街机格斗彩蛋：移动、跳跃、防御、格挡、眩晕、连招、MP 技能、冲击波、粒子后像、AI 音效与延迟开场，全部内联运行。

## 最适合

- 游戏/极客个人主页
- 活动互动彩蛋
- 朋友间趣味对战页

## 交互与反馈

- P1：WASD 移动/跳/蹲/防御，F 轻拳、G 踢腿、H 消耗 MP 放冲击波
- P2：方向键移动/跳/蹲/防御，J 轻拳、K 踢腿、L 消耗 MP 旋风斩
- Enter 重新开始，Esc 重置对局，可切换三套键盘音效主题，AI 对手可切换

## 技术要点

- Canvas 2D
- 自研游戏循环、角色状态机与矩形/圆形碰撞判定
- 粒子、斩击弧、残影、投射物
- Web Audio API 离线/实时合成音效
- 双人本地输入 + 可选 AI

## 可调参数与替换点

- 键位：P1 WASD + F/G/H，P2 方向键 + J/K/L，Enter 重开
- 生命、MP 上限、技能消耗、伤害与冷却见游戏常量
- 三套音效主题按钮切换；AI 模式可在控制区启用

## 集成注意

双人同屏依赖实体键盘，移动端需要额外虚拟摇杆/按键；全局键盘事件只在游戏获得焦点/处于视口内时启用，避免抢占宿主滚动和表单输入。作为彩蛋建议增加显式入口和退出方式。

## 检索标签

`火柴人格斗` · `双人对战` · `小游戏` · `街机` · `Canvas` · `独立游戏` · `stickman` · `fighting game` · `2 player` · `arcade` · `easter egg`

## 源码定位

- Skill 内置源码：[demos/stickman-duel.html](../../demos/stickman-duel.html)（单文件、自包含；可直接用 `<iframe src="demos/stickman-duel.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/stickman-duel.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/stickman-duel.html)
- CSS 自定义属性：`--bg-dark`、`--key-side`、`--key-top`、`--mp-color`、`--p1-color`、`--p1-glow`、`--p2-color`、`--p2-glow`、`--panel-bg`、`--text-dim`、`--text-main`
- 函数/入口定位（行号供阅读源码时搜索参考）：
  - `ensureCtx()` — 约第 5 行
  - `setMode()` — 约第 30 行
  - `playKeyPress()` — 约第 32 行
  - `playSwing()` — 约第 143 行
  - `playHit()` — 约第 180 行
  - `playUlt()` — 约第 269 行
  - `playKO()` — 约第 300 行

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
