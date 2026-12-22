# 特效索引 · Effect Index

★ 为重点推荐。详情卡包含用途、交互、可调项、集成注意与源码定位。

### 🖱️ 鼠标与光标交互 · `cursor`

| ID | 特效 | 一句话 |
|---|---|---|
| [`custom-cursor`](effects/custom-cursor.md) | 自定义趣味光标 | 替换系统指针为四种可切换形态：跟随光环、复古像素、战术准星与智能反色圆点，仅在真实可交互元素上变形。 |
| [`cursor-trail`](effects/cursor-trail.md) | 光标拖尾与粒子 ★ | 在指针轨迹上实时生成粒子拖尾，支持星星、贴纸、霓虹彩带、像素块与光晕残影五种风格，并带点击爆发。 |
| [`magnetic-buttons`](effects/magnetic-buttons.md) | 磁吸按钮 | 按钮与右上角全局磁力核心随指针方向偏移，局部按钮与全局核心独立受力，指针离开窗口后弹性归位。 |
| [`spotlight-secret`](effects/spotlight-secret.md) | 聚光灯 / 手电筒反差彩蛋 ★ | 移动鼠标像手电筒一样照亮画面，用光圈揭开与表层相反的第二层文案，一键切换 130 / 200 / 320px 光束。 |
| [`attractor-field`](effects/attractor-field.md) | 光标排斥与吸引力场 | 全屏高密度点阵或字符矩阵随指针排斥、吸附、指向或偏转，内置弹簧回弹与点击脉冲冲击波。 |
| [`flashlight-reveal`](effects/flashlight-reveal.md) | 手电筒暗夜探照灯揭示 | 在黑暗舞台中用手电筒光圈照亮隐藏的彩蛋卡片，支持柔光羽化、X 光圆镜与双人镜像三种遮罩模式，可用滚轮缩放光圈。 |

### 🔤 文字与排版动效 · `typography`

| ID | 特效 | 一句话 |
|---|---|---|
| [`infinite-marquee`](effects/infinite-marquee.md) | 无限滚动跑马灯 | 双份克隆轨道首尾衔接的无限跑马灯，悬停平滑减速，滚轮可叠加推力，并可切换方向、速度和悬停行为。 |
| [`typewriter-scramble`](effects/typewriter-scramble.md) | 打字机与黑客乱码解码 | 输入自定义文本，以终端打字机节奏逐字敲出，并用随机符号高频替换解码，悬停加密条目也能触发实时字符跳动。 |
| [`text-mask-cutout`](effects/text-mask-cutout.md) | 文字遮罩与镂空 | 把文字笔画当作窗口，让流光或流体在字里穿行：包含极光渐变填充、暗底视频镂空与浅色剪纸反相三种模式。 |
| [`cyber-glitch-text`](effects/cyber-glitch-text.md) | 赛博故障风文字 | 支持任意中英文自定义标语的故障字：RGB 通道错位、水平切片撕裂，提供周期干扰、狂暴过载和仅悬停三种模式。 |
| [`wave-jelly-text`](effects/wave-jelly-text.md) | 波浪与果冻文字 | 把句子拆成独立字符：鼠标横扫产生高斯波浪，橡皮糖式挤压回弹，或自动正弦律动，支持实时输入自定义文字。 |
| [`hover-roll-text`](effects/hover-roll-text.md) | 悬停上下翻滚文字 | 悬停时将原文案翻页替换为第二套文案，支持整行平滑、逐字阶梯与 3D 滚筒翻转三种模式，并带复制源码反馈。 |

### 🃏 卡片与容器交互 · `cards`

| ID | 特效 | 一句话 |
|---|---|---|
| [`tilt-parallax-card`](effects/tilt-parallax-card.md) | 3D 倾斜视差卡片 | 卡片随指针产生 3D 透视倾斜，内部徽章、图标、名字、描述以不同 translateZ 浮空分层，并叠加随角度移动的全息高光。 |
| [`glowing-border-track`](effects/glowing-border-track.md) | 边框流光追踪 | 指针在功能网格间移动时，多条相邻卡片的细边框同时被彩色流光点亮，并向周围溢出柔和的环境漫反射。 |
| [`hover-peel-xray`](effects/hover-peel-xray.md) | 悬停穿透 · 透视 · 折角 | 三张卡片分别展示半透明 X 光透视、右上角纸张折角掀起，以及从鼠标进入点扩散的虹膜圆形揭幕，底层藏有独立内容。 |
| [`accordion-gallery`](effects/accordion-gallery.md) | 手风琴展开画廊 | 横向折叠画廊手风琴：悬停或点击将当前项弹性展开，背景图从放大态收回，详情文字延迟浮现，窄屏自动改为纵向堆叠。 |
| [`stacked-shuffle-cards`](effects/stacked-shuffle-cards.md) | 堆叠洗牌卡片 | 可点击甩出、拖拽甩出与随机洗牌的循环堆叠卡包，带前中后景缩放模糊、动态 z-index、惯性旋转与未达阈值的弹性回弹。 |
| [`glassmorphism-liquid-glass`](effects/glassmorphism-liquid-glass.md) | 玻璃拟态与液态玻璃 | 在彩色动态光斑上呈现磨砂玻璃卡片，支持三档预设切换，并可拖动液态玻璃透镜在文字和卡片上滑动，观察折射扭曲。 |

### 📜 滚动驱动动画 · `scroll`

| ID | 特效 | 一句话 |
|---|---|---|
| [`parallax-scroll`](effects/parallax-scroll.md) | 视差滚动 | 多层 SVG 山景、超大标题与三列卡片以不同速度差动，标题在山峦之间穿行，形成有前后纵深的滚动叙事。 |
| [`horizontal-scroll-gallery`](effects/horizontal-scroll-gallery.md) | 横向滚动画廊 | 把纵向滚动映射成横向画廊轨道：sticky 视口锁定画面，五张宽幅项目卡横向巡游，带阻尼缓动与背景水印视差。 |
| [`sticky-scrollytelling`](effects/sticky-scrollytelling.md) | 固定分屏叙事 | 左侧章节随滚动推进，右侧视觉面板 sticky 固定并随章节从脉冲能量球变形为功能卡片、旋转棱镜与光带，让读者边读边看。 |
| [`scroll-text-reveal`](effects/scroll-text-reveal.md) | 滚动文字逐字点亮 | 文字随滚动进度由暗到亮逐字显影：第一段保留 14% 底字的半透明模式，第二段保留 0% 底字的流动文章模式，小屏自动减少动画位数。 |
| [`scroll-progress-svg`](effects/scroll-progress-svg.md) | 滚动进度与路径描边 | 滚动时同步推进顶部 4px 进度条、右下角旋转徽章和贯穿长页的 S 形发光 SVG 轨迹，抵达节点时对应里程碑卡片浮起并变亮。 |

### ⏳ 页面加载与转场 · `transitions`

| ID | 特效 | 一句话 |
|---|---|---|
| [`creative-preloaders`](effects/creative-preloaders.md) | 创意开屏加载动画 | 三套全屏开屏演出：双幕布百分比加载、复古掌机像素开机画面与终端 BIOS 自检日志，可逐张按钮重播并支持 Web Audio 合成提示音。 |
| [`page-transitions`](effects/page-transitions.md) | 无缝页面转场 | 伪多页 SPA 的转场系统：百叶窗帘、从点击点扩散的圆形波纹、倾斜色块横扫三种转场，覆盖后静默换页再揭幕，包含四页导航状态。 |
| [`stagger-reveal`](effects/stagger-reveal.md) | 元素入场交错 | 八张卡片按 110ms 间隔依次入场，支持上浮淡入、Q 弹果冻、3D 翻牌与对角波浪四种基于 Web Animations API 的动效。 |

### 🌌 背景与氛围渲染 · `backgrounds`

| ID | 特效 | 一句话 |
|---|---|---|
| [`aurora-mesh-gradient`](effects/aurora-mesh-gradient.md) | 极光流体渐变光斑 | 四团高饱和极光色在超大高斯模糊下以 screen 混合缓慢流动，第五个光斑随光标滑动；提供四套主题、流速切换与细颗粒噪点。 |
| [`particles-constellation`](effects/particles-constellation.md) | 动态粒子与几何连线 ★ | Canvas 粒子系统提供几何连线网络、深空流星、樱花雨与飘雪四种场景；左右移动指针形成风场，点击空白释放涟漪推开粒子。 |
| [`retro-crt-grain`](effects/retro-crt-grain.md) | 复古 CRT 扫描线与噪点 | 在清晰内容上叠加老式 CRT 的水平扫描线、动态胶片颗粒、屏幕暗角与单色绿色荧光屏滤镜，可逐项开关并调节噪点强度。 |
| [`fluid-ripples`](effects/fluid-ripples.md) | 交互式流体与水波纹 ★ | 实时二维波动仿真：指针划过注入墨量并激起水波，点击产生水花，支持深海折射、白底浓黑水墨与黑底白色牛奶流体三种主题，并可自动滴墨。 |
| [`breathing-grid-dots`](effects/breathing-grid-dots.md) | 动态呼吸网格波点 | 极简二维网格与点阵随指针和时间呼吸：局部高斯引力凹陷、放大渐变波点以及带投影的三维等高波浪三种模式。 |

### 🎱 物理引擎与趣味彩蛋 · `physics`

| ID | 特效 | 一句话 |
|---|---|---|
| [`physics-drop`](effects/physics-drop.md) | 2D 物理掉落与碰撞 | 彩色标签在自研 2D 物理世界中掉落、碰撞、堆叠，可拖拽甩出或点击空白释放冲击波炸飞，并支持底部炸飞、零重力与重置。 |
| [`confetti-cannon`](effects/confetti-cannon.md) | 彩带礼花喷射 | 高性能 Canvas 礼花喷射器：离屏贴图缓存彩屑，支持双侧加农炮、金色星辰喷泉、点赞/复制触发的爱心爆彩，以及用任意中英文或 emoji 自定义喷射字符。 |
| [`tactile-keys-audio`](effects/tactile-keys-audio.md) | 拟物按键与网页音效 | 拟物机械键盘与掌机按钮带实时合成音效，同时操控上方舞台的火柴人移动、跳跃、蹲下、出拳与飞踢；无需任何音频文件。 |

### 🧊 3D 与空间视效 · `spatial`

| ID | 特效 | 一句话 |
|---|---|---|
| [`tag-cloud-cube`](effects/tag-cloud-cube.md) | 3D 旋转标签云与魔方 | 28 个技能标签分布在 3D 球形标签云与玻璃魔方两种模型上，可拖拽带惯性自转、切换自动巡航，并按深度缩放、淡化和排序。 |
| [`interactive-3d-object`](effects/interactive-3d-object.md) | 3D 物体交互展示 | 不依赖 Three.js，用纯 Canvas 2D 自研 3D 管线展示二十面体、环面扭结与几何星盘仪器：拖拽 360° 旋转、滚轮缩放、带定向光照与线框透视。 |
| [`css-3d-tunnel-gallery`](effects/css-3d-tunnel-gallery.md) | CSS 3D 空间隧道 / 悬浮画廊 ★ | 零依赖纯 CSS 3D 空间隧道与悬浮艺术长廊：滚轮前后穿梭、移动鼠标改变消失点，支持自动巡航和「艺术长廊 / 超空间跃迁」两种场景。 |
| [`custom-context-menu`](effects/custom-context-menu.md) | 自定义玻璃右键菜单 | 在画布任意位置右键弹出自定义玻璃拟态菜单，自动做视口边界翻转，含二级主题色菜单、复制网页链接以及全屏/星光反馈等动作，并支持背景视差。 |

### 🧪 实用组件与高级滤镜 · `ui`

| ID | 特效 | 一句话 |
|---|---|---|
| [`gooey-blob`](effects/gooey-blob.md) | 粘性液态融合 | 用 SVG 高斯模糊加 alpha 阈值锐化实现粘性液态融合：水银主滴吞噬蓝滴成长、碰到紫红爆裂因子触发飞溅；另有放射悬浮菜单与沸腾熔岩灯两套场景。 |
| [`pixel-mosaic-transition`](effects/pixel-mosaic-transition.md) | 像素化与马赛克过渡 | 将悬停去马赛克、模拟图片加载或局部窥视镜中的画面从粗马赛克逐级还原为清晰画面，内置程序化绘制的霓虹风合成插画，零外部图片。 |
| [`before-after-slider`](effects/before-after-slider.md) | 前后对比滑块 | 支持拖拽、点击跳转与键盘左右键控制的前后对比滑块，用单一 --split 变量同时驱动双层裁切与分割手柄，含三组内置对比预设。 |
| [`audio-visualizer`](effects/audio-visualizer.md) | 声波律动音频可视化 | Web Audio API 实时 FFT 可视化：内置多轨合成鼓点与 Bass 驱动镜像频谱柱、星环脉冲、双通道示波器，也可切换麦克风输入；无需音频文件。 |

### 🥷 意外彩蛋 · `fun`

| ID | 特效 | 一句话 |
|---|---|---|
| [`stickman-duel`](effects/stickman-duel.md) | 双人同屏火柴人格斗 | 完整可玩的双人街机格斗彩蛋：移动、跳跃、防御、格挡、眩晕、连招、MP 技能、冲击波、粒子后像、AI 音效与延迟开场，全部内联运行。 |
