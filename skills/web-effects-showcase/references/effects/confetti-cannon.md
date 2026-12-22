# 彩带礼花喷射 · Confetti & Emoji Cannon

> `confetti-cannon` · 🎱 物理引擎与趣味彩蛋 · v1.2 · 源文件 499 行 / 14.4 KB

## 一句话

高性能 Canvas 礼花喷射器：离屏贴图缓存彩屑，支持双侧加农炮、金色星辰喷泉、点赞/复制触发的爱心爆彩，以及用任意中英文或 emoji 自定义喷射字符。

## 最适合

- 成功提交/支付反馈
- 周年庆/节日营销页
- 直播/游戏胜利瞬间

## 交互与反馈

- 点击主按钮或底部四个触发器从对应位置喷射
- 体验普通礼花、金色星辰、加农炮与爱心爆彩
- 在输入框输入自定义字符或 emoji 后喷射

## 技术要点

- Canvas 2D
- 离屏 Sprite Cache（约 64×64）
- sin/cos 3D 翻滚透视
- 重力/阻力/生命周期粒子
- 触发器中心坐标定位发射源

## 可调参数与替换点

- 离屏字符贴图缓存约 64×64，可按 DPR 调整
- 发射数、初速度、旋转、重力与生命期在发射函数中
- 输入框 #emojiInput 可自定义喷射字符

## 集成注意

只在成功/达成里程碑等真实事件触发，避免自动刷屏；reduced-motion 下改为静态成功提示。缓存大量不同字符图片时控制调色板数量与内存。

## 检索标签

`礼花` · `彩带` · `彩屑` · `庆祝` · `点赞爆彩` · `emoji` · `confetti` · `particles` · `celebration` · `cannon` · `canvas`

## 源码定位

- Skill 内置源码：[demos/confetti-cannon.html](../../demos/confetti-cannon.html)（单文件、自包含；可直接用 `<iframe src="demos/confetti-cannon.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/confetti-cannon.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/confetti-cannon.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--gold`、`--muted`、`--pink`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
