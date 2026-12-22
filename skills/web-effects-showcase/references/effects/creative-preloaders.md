# 创意开屏加载动画 · Creative Preloaders Trio

> `creative-preloaders` · ⏳ 页面加载与转场 · v1.0 · 源文件 552 行 / 15.8 KB

## 一句话

三套全屏开屏演出：双幕布百分比加载、复古掌机像素开机画面与终端 BIOS 自检日志，可逐张按钮重播并支持 Web Audio 合成提示音。

## 最适合

- 创意机构/作品集开场
- 活动专题封面
- 产品发布倒计时

## 交互与反馈

- 点击三张卡片按钮分别重播幕布 / 复古 / BIOS 开屏
- 幕布从 000% 到 100% 收束揭开，复古掌机带逐像素启动
- 终端自检逐行打印系统日志

## 技术要点

- CSS 幕布/像素动画
- requestAnimationFrame / 计数器
- Web Audio API 合成提示音
- 全屏覆盖层分阶段切换

## 可调参数与替换点

- 三套主题：curtain / retro / bios
- 各套时长与阶段切换在 play* 函数及配套 CSS 中
- 可替换站点 Logo、名称与启动日志文案

## 集成注意

首屏加载演出应短且可跳过，避免每个内页重复播放；Web Audio 需要用户手势才能出声，集成时保留跳过与静音入口。全屏覆盖层结束必须恢复滚动与焦点。

## 检索标签

`开屏动画` · `加载页` · `预加载` · `复古掌机` · `BIOS自检` · `幕布` · `preloader` · `loading` · `boot screen` · `intro` · `retro` · `bios`

## 源码定位

- Skill 内置源码：[demos/creative-preloaders.html](../../demos/creative-preloaders.html)（单文件、自包含；可直接用 `<iframe src="demos/creative-preloaders.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/creative-preloaders.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/creative-preloaders.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
