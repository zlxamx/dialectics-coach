// 从 src/index.js 的 buildSystemPrompt() 生成 system-prompt.js 和 system-prompt.md。
// 提示词只在 src/index.js 里改，改完运行：node scripts/build-prompt.mjs
import { readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const source = readFileSync(new URL("src/index.js", root), "utf8");
const fn = source.match(/^function buildSystemPrompt\([\s\S]*?^`\.trim\(\);\n}$/m)?.[0];
if (!fn) throw new Error("src/index.js 里找不到 buildSystemPrompt()");

const js = `// 自动生成，请勿手改。来源：src/index.js，运行 node scripts/build-prompt.mjs 更新。\nexport ${fn}\n`;
writeFileSync(new URL("system-prompt.js", root), js);

const { buildSystemPrompt } = await import(new URL("system-prompt.js", root));
const prompt = buildSystemPrompt({ followUpAlreadyUsed: false });
if (!prompt.endsWith("Return valid JSON only.")) throw new Error("提示词不完整");

writeFileSync(
  new URL("system-prompt.md", root),
  `# 唯物辩证法分析引擎 · 系统提示词

> 自动生成，请勿手改。来源：\`src/index.js\` 的 \`buildSystemPrompt()\`，运行 \`node scripts/build-prompt.mjs\` 更新。
>
> 「本轮 follow_up 已用过」一行由程序按会话填写：首轮为「否」，追问过一次后为「是」。

\`\`\`\`text
${prompt}
\`\`\`\`
`,
);
