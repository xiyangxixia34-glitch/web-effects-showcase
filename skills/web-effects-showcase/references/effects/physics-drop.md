# 2D 物理掉落与碰撞 · 2D Physics Drop Playground

> `physics-drop` · 🎱 物理引擎与趣味彩蛋 · v1.0 · 源文件 458 行 / 13.9 KB

## 一句话

彩色标签在自研 2D 物理世界中掉落、碰撞、堆叠，可拖拽甩出或点击空白释放冲击波炸飞，并支持底部炸飞、零重力与重置。

## 最适合

- 创意个人首页
- 产品标签云互动
- 活动/抽奖趣味页面

## 交互与反馈

- 按住彩色标签拖拽到任意位置再甩出
- 点击空白处释放爆炸冲击波并空投一批新标签
- 切换零重力 / 底部炸飞 / 重置

## 技术要点

- 自研 2D 刚体/圆形碰撞与冲量求解
- Pointer 拖拽与释放速度继承
- 边界面约束与堆叠
- 零重力模式

## 可调参数与替换点

- 重力、摩擦、弹性等常量在物理步进函数中
- 点击爆炸冲量半径与空投数量可调
- 标签文案数组可替换为真实关键词

## 集成注意

实体数量过多会拖慢低端机，限制标签上限并回收离屏对象；嵌入局部容器时同步更新世界边界与坐标。全局指针监听不要覆盖输入框选择。

## 检索标签

`2D物理` · `掉落` · `碰撞` · `拖拽` · `标签` · `零重力` · `physics` · `gravity` · `drag` · `playground` · `canvas`

## 源码定位

- Skill 内置源码：[demos/physics-drop.html](../../demos/physics-drop.html)（单文件、自包含；可直接用 `<iframe src="demos/physics-drop.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/physics-drop.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/physics-drop.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--muted`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
