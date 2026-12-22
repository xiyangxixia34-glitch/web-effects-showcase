# 固定分屏叙事 · Sticky Split-Screen Scrollytelling

> `sticky-scrollytelling` · 📜 滚动驱动动画 · v1.0 · 源文件 394 行 / 12.4 KB

## 一句话

左侧章节随滚动推进，右侧视觉面板 sticky 固定并随章节从脉冲能量球变形为功能卡片、旋转棱镜与光带，让读者边读边看。

## 最适合

- 产品功能分步讲解
- 企业/品牌故事
- 年度报告/数据叙事

## 交互与反馈

- 向下滚动阅读四个阶段：问题 / 方案 / 效率 / 愿景
- 右侧面板始终停驻并随章节变色、形变
- 向上滚动逆向还原阶段

## 技术要点

- position: sticky; top: 16vh
- scroll 监听 + 视口检测（以源码为准）
- 形变过渡与旋转 45° 等状态
- CSS cubic-bezier

## 可调参数与替换点

- 右侧面板固定在 top: 16vh 附近
- 四阶段图形通过章节状态切换
- 章节强调色可替换为 --accent / --pink / --purple / --emerald 等

## 集成注意

每个章节块要足够高才能触发切换，右侧 sticky 容器必须高于视口；替换左侧文案时保留章节标记/data 属性，并让移动端回退为单列阅读。

## 检索标签

`分屏叙事` · `滚动叙事` · `固定面板` · `粘性布局` · `章节切换` · `scrollytelling` · `sticky` · `split screen` · `morph`

## 源码定位

- Skill 内置源码：[demos/sticky-scrollytelling.html](../../demos/sticky-scrollytelling.html)（单文件、自包含；可直接用 `<iframe src="demos/sticky-scrollytelling.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/sticky-scrollytelling.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/sticky-scrollytelling.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--emerald`、`--muted`、`--pink`、`--purple`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
