# 无限滚动跑马灯 · Infinite Marquee

> `infinite-marquee` · 🔤 文字与排版动效 · v1.0 · 源文件 436 行 / 13.6 KB

## 一句话

双份克隆轨道首尾衔接的无限跑马灯，悬停平滑减速，滚轮可叠加推力，并可切换方向、速度和悬停行为。

## 最适合

- 合作品牌 Logo 墙
- 公告/活动信息条
- 个人技能标签流

## 交互与反馈

- 鼠标悬停触发丝滑减速或暂停
- 上下滚动滚轮叠加瞬时推力
- 切换方向、1x / 2.2x 速度与悬停行为

## 技术要点

- 克隆轨道 + 偏移循环
- transform translate3d
- Lerp 速度平滑
- wheel 动能加速

## 可调参数与替换点

- 速度档：标准 1x / 高速 2.2x
- 悬停行为可设为丝滑暂停或继续
- 基础速度与滚轮推力在 animateMarquee 中调整

## 集成注意

至少保留两份相同内容才能无缝衔接；长列表需给克隆组设置 aria-hidden。集成时轨道的 hover 区域不要覆盖其他操作按钮。

## 检索标签

`跑马灯` · `无限滚动` · `文字滚动` · `悬停暂停` · `滚轮加速` · `marquee` · `infinite scroll` · `ticker` · `wheel`

## 源码定位

- Skill 内置源码：[demos/infinite-marquee.html](../../demos/infinite-marquee.html)（单文件、自包含；可直接用 `<iframe src="demos/infinite-marquee.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/infinite-marquee.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/infinite-marquee.html)
- 监听事件：`mouseenter`、`mouseleave`
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--pink`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
