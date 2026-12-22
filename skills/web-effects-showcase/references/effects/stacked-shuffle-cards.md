# 堆叠洗牌卡片 · Stacked Shuffle Cards

> `stacked-shuffle-cards` · 🃏 卡片与容器交互 · v1.0 · 源文件 488 行 / 15.4 KB

## 一句话

可点击甩出、拖拽甩出与随机洗牌的循环堆叠卡包，带前中后景缩放模糊、动态 z-index、惯性旋转与未达阈值的弹性回弹。

## 最适合

- 每日灵感/推荐卡片
- 评价证言轮播
- 游戏化内容发现

## 交互与反馈

- 左右拖拽或轻甩顶部卡片，超过阈值飞出，否则弹性回弹
- 点击顶部卡片或“下一张”按顺序切牌
- “随机洗牌”打乱牌序，深度按钮切换景深模糊与 3D 叠层

## 技术要点

- Pointer Events
- 动态 z-index / transform 层叠
- 约 120px 甩出阈值
- cubic-bezier 弹性回弹
- DOM 复用循环

## 可调参数与替换点

- 拖拽甩出阈值约 120px
- 景深模式可开关，控制后层缩小、模糊与旋转
- 卡片数据数组可替换为业务内容

## 集成注意

移动端拖拽需 touch-action: none 防止页面跟着滚动；卡内按钮/链接会与卡片指针事件竞争，建议把拖拽手柄或可点击区域分开设计。

## 检索标签

`堆叠卡片` · `洗牌` · `拖拽卡片` · `轮播卡组` · `指针事件` · `stacked cards` · `shuffle` · `drag` · `deck` · `carousel`

## 源码定位

- Skill 内置源码：[demos/stacked-shuffle-cards.html](../../demos/stacked-shuffle-cards.html)（单文件、自包含；可直接用 `<iframe src="demos/stacked-shuffle-cards.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/stacked-shuffle-cards.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/stacked-shuffle-cards.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
