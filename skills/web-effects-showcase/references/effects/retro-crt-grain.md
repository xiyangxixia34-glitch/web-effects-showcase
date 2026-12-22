# 复古 CRT 扫描线与噪点 · Retro CRT Scanlines & Grain

> `retro-crt-grain` · 🌌 背景与氛围渲染 · v1.0 · 源文件 386 行 / 11.2 KB

## 一句话

在清晰内容上叠加老式 CRT 的水平扫描线、动态胶片颗粒、屏幕暗角与单色绿色荧光屏滤镜，可逐项开关并调节噪点强度。

## 最适合

- 复古游戏/音乐活动页
- 科幻终端/赛博风界面
- 视频/图像创意叠加

## 交互与反馈

- 独立开关扫描线、动态噪点、暗角三项效果
- 切换单色绿色荧光屏模式
- 调节噪点强度并观察清晰的底层画面

## 技术要点

- repeating-linear-gradient 扫描线
- 离屏低分辨率 Canvas 噪点（约 180×180）拉伸铺满
- 24FPS 颗粒刷新
- pointer-events: none 全屏叠加层

## 可调参数与替换点

- 扫描线、颗粒、暗角分别开关
- 噪点生成源约 180×180，可按性能缩小
- 扫描线间隔、暗角强度与绿色滤镜在 CSS 中

## 集成注意

尽量只在目标视觉容器启用，避免全站防阅读；高频闪烁对光敏人群不友好，尊重 prefers-reduced-motion 并将噪点刷新降为静态纹理。

## 检索标签

`CRT` · `扫描线` · `胶片噪点` · `复古滤镜` · `VHS` · `绿幕荧光屏` · `暗角` · `crt` · `scanlines` · `noise` · `retro` · `overlay` · `grain`

## 源码定位

- Skill 内置源码：[demos/retro-crt-grain.html](../../demos/retro-crt-grain.html)（单文件、自包含；可直接用 `<iframe src="demos/retro-crt-grain.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/retro-crt-grain.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/retro-crt-grain.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--phosphor`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
