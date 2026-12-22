# Changelog

本项目遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 的可读风格，版本号遵循语义化版本。

## [1.0.0] — 2026-12-23

### Added

- 首次开源发布：整理作者 Web Effects 1.1 的 **43 个单文件 HTML 交互特效**，规范化输出为 ASCII slug，保留原始源码内容；记录原始路径、字节数与 SHA-256 于 `docs/provenance.json`。
- 10 个交互分类与 5 个编辑精选：聚光灯反差彩蛋、光标拖尾粒子、动态粒子几何连线、交互流体水波纹、CSS 3D 空间隧道/悬浮画廊。
- 人工整理的 `catalog/effects.json`：标题、中英文名、版本、摘要、适用场景、交互、技术要点、检索标签、调参线索与集成注意。
- 响应式交互画廊：暗色视觉、分类筛选、多关键词搜索、精选入口、原地 iframe 试玩、原始 HTML 一键复制、带行号的完整源码弹窗、复制 AI 提示词。
- 43 张 1440×900 实际运行预览图与 1200×630 社交分享封面；全部由本地静态资源提供，画廊运行时不依赖外部网络资源。
- 通用可移植 Agent Skill：`skills/web-effects-showcase/SKILL.md`、自包含 43 份原始源码、结构化目录、逐项集成参考卡与分类索引；支持推荐特效、生成页面、接入已有项目和参数调整。
- 零依赖 Node.js CLI：`list / search / info / export / copy / path / categories / validate / root / help / version`，支持 JSON 输出与安全写文件。
- 自动构建与检查：`scripts/build_catalog.py` 重建浏览器数据和参考卡；`bin/fx.mjs validate` 检查目录、来源哈希、Skill 内嵌副本与自包含约束；`scripts/test_cli.mjs` 使用 `node:test` 回归。
- MIT License、中文 README 使用/安装/开发文档、贡献建议与本变更记录。

### Notes

- 原始演示为动效展示页面，不是带路由/状态管理的生产组件；集成到已有项目时需要按 Skill 的说明做作用域、坐标、生命周期、无障碍与性能适配。
- 首次自动化验证覆盖桌面 1440×1000 与移动视口 390×844 的 Chrome 画廊流程；未逐一覆盖所有真实移动设备和浏览器。

[1.0.0]: https://github.com/xiyangxixia34-glitch/web-effects-showcase/releases/tag/v1.0.0
