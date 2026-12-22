# 无缝页面转场 · Seamless Page Transitions

> `page-transitions` · ⏳ 页面加载与转场 · v1.1 · 源文件 478 行 / 15.1 KB

## 一句话

伪多页 SPA 的转场系统：百叶窗帘、从点击点扩散的圆形波纹、倾斜色块横扫三种转场，覆盖后静默换页再揭幕，包含四页导航状态。

## 最适合

- 多页作品集
- 产品/企业站导航
- 单页应用路由切换

## 交互与反馈

- 点击顶部四个导航、卡片按钮或当前页任意位置切换页面
- 切换百叶 / 圆形波纹 / 色块三种转场
- 圆形波纹从点击坐标扩散，切换期间有并发状态锁

## 技术要点

- 覆盖 → 静默换页 → 揭幕三阶段
- 并发状态锁
- clip-path 圆形/条带/倾斜色块 CSS 动画
- DOM 模板与导航 active 状态替换

## 可调参数与替换点

- 三种转场按钮可作为模板切换点
- 覆盖/换页/揭幕时长在 CSS 过渡与 JS 时序中调整
- 四页内容位于导航数据与页面模板映射中

## 集成注意

这是无路由的演示级换页；真正集成到多页站点应替换为 Router 跳转并保留 History API，确保动画可取消与 loading 状态清理，不在转场中途接受重复点击。

## 检索标签

`页面转场` · `加载过渡` · `百叶窗` · `圆形波纹` · `倾斜色块` · `SPA转场` · `page transition` · `wipe` · `ripple` · `blinds` · `blocks`

## 源码定位

- Skill 内置源码：[demos/page-transitions.html](../../demos/page-transitions.html)（单文件、自包含；可直接用 `<iframe src="demos/page-transitions.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/page-transitions.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/page-transitions.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
