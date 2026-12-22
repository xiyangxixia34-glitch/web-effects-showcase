# CSS 3D 空间隧道 / 悬浮画廊 · CSS 3D Infinite Tunnel Gallery

> `css-3d-tunnel-gallery` · 🧊 3D 与空间视效 · v1.0 · 源文件 397 行 / 14.0 KB · **★ 重点推荐**

## 一句话

零依赖纯 CSS 3D 空间隧道与悬浮艺术长廊：滚轮前后穿梭、移动鼠标改变消失点，支持自动巡航和「艺术长廊 / 超空间跃迁」两种场景。

## 最适合

- 未来感/Web3/AI 活动页
- 个人作品展览入口
- 发布会主题视觉

## 交互与反馈

- 滚动滚轮控制沿 Z 轴向前/向后穿梭
- 在舞台内移动鼠标改变视角与消失点/透视偏向
- 切换艺术长廊与超空间跃迁场景，开启或关闭自动巡航

## 技术要点

- CSS perspective / translateZ 3D 舞台
- Z 深度循环复用框架与卡面
- 滚轮速度与目标深度阻尼平滑
- requestAnimationFrame
- 程序生成 canvas 艺术卡面（以源码为准）

## 可调参数与替换点

- 两场景：艺术画廊长廊 / 超空间跃迁
- 自动巡航开关，滚轮增减目标速度/深度
- Z 间距、回收边界、透视距离与卡面数量在脚本及 CSS 中

## 集成注意

只拦截目标舞台的滚轮并设合理边界，否则妨碍整页滚动；限制同时可见卡面数量。为运动敏感用户提供停止巡航，沉浸式全屏段需保留退出/切回普通内容的路径。

## 检索标签

`3D隧道` · `空间画廊` · `CSS3D` · `穿梭` · `赛博空间` · `超空间` · `消失点` · `tunnel` · `gallery` · `perspective` · `infinite` · `3d` · `css`

## 源码定位

- Skill 内置源码：[demos/css-3d-tunnel-gallery.html](../../demos/css-3d-tunnel-gallery.html)（单文件、自包含；可直接用 `<iframe src="demos/css-3d-tunnel-gallery.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/css-3d-tunnel-gallery.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/css-3d-tunnel-gallery.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
