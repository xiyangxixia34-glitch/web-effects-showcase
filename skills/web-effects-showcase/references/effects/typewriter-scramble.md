# 打字机与黑客乱码解码 · Typewriter & Scramble Text

> `typewriter-scramble` · 🔤 文字与排版动效 · v1.0 · 源文件 518 行 / 14.6 KB

## 一句话

输入自定义文本，以终端打字机节奏逐字敲出，并用随机符号高频替换解码，悬停加密条目也能触发实时字符跳动。

## 最适合

- 极客个人主页
- 技术产品终端风 Hero
- 口令/秘密揭示

## 交互与反馈

- 在输入框替换自定义文本并点击立即解码
- 点击重播打字机输出
- 悬停下方加密条目触发逐字解码

## 技术要点

- 逐字符起止帧时间轴
- 随机符号替换
- 随机敲击节奏
- requestAnimationFrame + 取消旧动画

## 可调参数与替换点

- 解码帧时长与随机字符集在 triggerMainDecode 中
- 打字机 50ms–130ms 随机敲击抖动由 runTypewriter 控制
- 输入值来自 #customInput，展示节点为 #scrambleDisplay / #twEl

## 集成注意

把示例文案替换为实际业务句子即可；保留输入框与展示节点的绑定关系，或在移植时同步更新 id。中文、英文、符号均可解码。

## 检索标签

`打字机` · `乱码解码` · `黑客风` · `终端` · `文字动画` · `typewriter` · `scramble` · `terminal` · `decode` · `hacker`

## 源码定位

- Skill 内置源码：[demos/typewriter-scramble.html](../../demos/typewriter-scramble.html)（单文件、自包含；可直接用 `<iframe src="demos/typewriter-scramble.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/typewriter-scramble.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/typewriter-scramble.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--cyan`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
