# 声波律动音频可视化 · Audio Visualizer & Synth

> `audio-visualizer` · 🧪 实用组件与高级滤镜 · v1.0 · 源文件 548 行 / 18.0 KB

## 一句话

Web Audio API 实时 FFT 可视化：内置多轨合成鼓点与 Bass 驱动镜像频谱柱、星环脉冲、双通道示波器，也可切换麦克风输入；无需音频文件。

## 最适合

- 音乐/播客产品 Hero
- 现场演出/直播互动页
- 极客/音频实验室

## 交互与反馈

- 点击播放内置电子节拍，无需任何 mp3 等外部文件
- 点击麦克风按钮请求实时拾音并进入现场模式
- 切换镜像频谱柱 / 星环脉冲 / 双通道示波器，并调节增益/主题（以源码为准）

## 技术要点

- Web Audio API AnalyserNode FFT（256）
- 内置多轨合成 Kick/Snare/Hi-Hat/Bass
- Canvas 2D 频谱柱/波形绘制
- getUserMedia 麦克风输入

## 可调参数与替换点

- FFT 大小 256，约映射到 128 组频率区间
- 内置合成器 tempo、鼓点编排与 Bass 音色在合成循环中
- 三模式切换；麦克风采样与增益/平滑在音频初始化中

## 集成注意

麦克风必须在用户主动点击后的手势中请求，且仅在安全上下文可用；被拒绝或设备不可用时保留内置合成节拍回退。离开页面停止音轨/振荡器并取消 rAF，避免后台持续发声。

## 检索标签

`音频可视化` · `声波律动` · `音乐频谱` · `频谱柱` · `示波器` · `Web Audio` · `麦克风` · `audio visualizer` · `fft` · `spectrum` · `oscilloscope` · `synth` · `canvas`

## 源码定位

- Skill 内置源码：[demos/audio-visualizer.html](../../demos/audio-visualizer.html)（单文件、自包含；可直接用 `<iframe src="demos/audio-visualizer.html">` 嵌入或抽取 style/script）。
- 仓库路径：`demos/audio-visualizer.html` · [GitHub 原文件](https://github.com/xiyangxixia34-glitch/web-effects-showcase/blob/main/demos/audio-visualizer.html)
- CSS 自定义属性：`--accent`、`--bg`、`--border`、`--card`、`--green`、`--muted`、`--pink`、`--text`

> 参考卡是人工审阅的集成指南；精确行为、常量与边界以源文件为准。
