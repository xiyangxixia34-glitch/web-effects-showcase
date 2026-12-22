# 聚光灯 / 手电筒反差彩蛋 · Spotlight Secret Message

> `spotlight-secret` · 🖱️ 鼠标与光标交互 · v1.1 · 源文件 392 行 / 11.3 KB · **★ 重点推荐**

## 一句话

移动鼠标像手电筒一样照亮画面，用光圈揭开与表层相反的第二层文案，一键切换 130 / 200 / 320px 光束。

## 最适合

- 告白/彩蛋式落地页
- 隐藏信息解密活动
- 创意个人主页

## 交互与反馈

- 移动鼠标，光圈跟随并照亮中央舞台
- 切换窄光束 / 标准 / 强力三档尺寸
- 光束同步点亮网格与下方卡片高光

## 技术要点

- CSS 变量 --mx / --my / --spot-size
- radial-gradient 遮罩裁剪
- 实底叠层防重影
- GPU 合成层

## 可调参数与替换点

- 光圈尺寸三档：130px / 200px / 320px
- 位置与半径由 --mx、--my、--spot-size 控制
- 表层/底层文案分别放在 stage 与 stageReveal 对应层

## 集成注意

两套文案必须分别放在亮色/暗色实底图层，才能避免切换时叠字。集成到局部容器时需把视口坐标改为相对舞台的坐标。

## 检索标签

`聚光灯` · `手电筒` · `光标跟随` · `遮罩` · `隐藏文案` · `反差彩蛋` · `spotlight` · `flashlight` · `cursor` · `reveal` · `mask`

## 源码定位

- Skill 内置源码：[demos/spotlight-secret.html](../../demos/spotlight-secret.html)（单文件、自包含；可直接用 `<iframe src="demos/spotlight-secret.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/spotlight-secret.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/spotlight-secret.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--card-x`、`--card-y`、`--local-x`、`--local-y`、`--muted`、`--mx`、`--my`、`--spot-size`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
