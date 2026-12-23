# 唯物辩证法分析引擎 · Dialectics Coach

> 一个基于唯物辩证法的结构化分析框架，用于拆矛盾、看处境、判断方向。

## 这是什么

这不是一个网页应用，而是一个 **AI Agent 技能（Skill）**——一套经过实战验证的提示词工程方法论，封装成可复用的分析框架。

核心是 Worker 里那个 `buildSystemPrompt()` 函数。它定义了一套分析行为规范：

- **默认直接分析，追问是例外**——信息不全时用假设分支展开，不反复问用户
- **硬信息 / 软信息区分**——软信息（底线、价值偏好）永远不追问，用假设展开
- **分析路径可视化**——每次回答标注用了哪条辩证法路径，扣着原文展示推理过程
- **反形式主义自检**——回答前五项检查：是不是用户真正的问题？有没有抓主要矛盾？结论讲清楚了吗？
- **六类分析路径**——矛盾型、思想方法错误型、认识方法型、战略路线型、立场格局型、工作方法型

## 使用方法

### 作为 Proma Skill

将本项目作为 Skill 安装后，Agent 可在需要分析决策、方法、趋势等问题时自动激活。

### 直接调用

提取 `system-prompt.md` 中的提示词，嵌入任何兼容的 AI 应用中（DeepSeek / OpenAI 等），配合 function calling 或 streaming SSE 即可。

`system-prompt.md` 和 `system-prompt.js` 由 `src/index.js` 自动生成。修改提示词请改 `src/index.js`，再运行 `node scripts/build-prompt.mjs`。

### 完整部署

如需部署为带 Web 界面的问答应用，参见 [zlxamx.github.io 的 `fix/dialectics-p0` 分支](https://github.com/zlxamx/zlxamx.github.io/tree/fix/dialectics-p0)中的 `runtime/materialist-dialectics-proxy/` 目录。

## License

MIT
