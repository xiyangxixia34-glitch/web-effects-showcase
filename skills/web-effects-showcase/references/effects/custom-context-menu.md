# 自定义玻璃右键菜单 · Custom Glass Context Menu

> `custom-context-menu` · 🧊 3D 与空间视效 · v1.1 · 源文件 419 行 / 13.0 KB

## 一句话

在画布任意位置右键弹出自定义玻璃拟态菜单，自动做视口边界翻转，含二级主题色菜单、复制网页链接以及全屏/星光反馈等动作，并支持背景视差。

## 最适合

- Web IDE/编辑器
- 创意作品集/实验站
- 工具型 Web App

## 交互与反馈

- 在页面任意位置点击鼠标右键打开菜单
- 悬停「切换主题强调色」展开二级子菜单并切换配色
- 点击复制链接、全屏、星光等菜单项，Esc/点击外部关闭

## 技术要点

- contextmenu 事件 + preventDefault
- 视口边界检测/自动翻转
- 子菜单 hover 延时与键盘 Esc
- Clipboard / Fullscreen API
- CSS backdrop-filter

## 可调参数与替换点

- 菜单项结构位于 #contextMenu / #submenu 的 DOM 中
- 视口边距与定位逻辑在 contextmenu 处理器中
- 子菜单当前为主题色切换示例，可换成业务命令

## 集成注意

自定义右键覆盖了浏览器/读屏熟悉的原生菜单，建议只作用于特定画布或区域并保留 Esc 与键盘导航；Clipboard/Fullscreen 需安全上下文和用户手势，被拒绝时静默回退。

## 检索标签

`右键菜单` · `上下文菜单` · `自定义菜单` · `玻璃拟态` · `二级菜单` · `context menu` · `right click` · `submenu` · `glass` · `ui component`

## 源码定位

- Skill 内置源码：[demos/custom-context-menu.html](../../demos/custom-context-menu.html)（单文件、自包含；可直接用 `<iframe src="demos/custom-context-menu.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/custom-context-menu.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/custom-context-menu.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
