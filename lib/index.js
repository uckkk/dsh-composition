// dsh-composition — 构图法则：摄影/绘画/界面布局通用构图参考（纯 Node 知识库）。
import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "构图法则";
const inject = ["tools"];

const RULES = [
  { id: "rule-of-thirds", name: "三分法", en: "Rule of Thirds", desc: "画面横竖各分三等份，主体置于交点或线上，避免死板的居中，画面更平衡自然。", examples: ["人像眼睛放在上交点", "地平线放在 1/3 或 2/3 线", "主体置于交叉点"] },
  { id: "symmetry", name: "对称构图", en: "Symmetry", desc: "左右或上下对称，营造稳定、庄重、秩序感，适合建筑与正式场景。", examples: ["倒影对称", "建筑正面", "隧道纵深"] },
  { id: "leading-lines", name: "引导线", en: "Leading Lines", desc: "利用道路、栏杆、光线等线条把视线引向主体，增强纵深感。", examples: ["道路延伸至人物", "河流引导视线", "建筑线条汇聚"] },
  { id: "framing", name: "框架构图", en: "Framing", desc: "用前景元素（门框、窗户、树枝）包围主体，聚焦视线、增加层次。", examples: ["透过门框拍人物", "窗户框景", "前景树叶框住主体"] },
  { id: "negative-space", name: "留白（负空间）", en: "Negative Space", desc: "主体周围大量留白，突出主体、营造简约与意境，适合品牌与极简设计。", examples: ["大面积天空 + 小人物", "极简海报", "单色背景产品图"] },
  { id: "golden-ratio", name: "黄金比例", en: "Golden Ratio", desc: "按 1:1.618 分割画面，主体置于螺旋焦点，构图经典和谐。", examples: ["螺旋线焦点放置主体", "版式按黄金比分割", "logo 比例设计"] },
  { id: "diagonal", name: "对角线构图", en: "Diagonal", desc: "沿对角线安排元素，制造动感、张力与纵深感，比水平更活泼。", examples: ["斜向奔跑的人", "斜向楼梯", "对角线光影"] },
  { id: "center", name: "中心构图", en: "Center Composition", desc: "主体居中，直接有力、聚焦，适合肖像、产品与对称主体。", examples: ["证件照式肖像", "产品主图", "居中 logo"] },
];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "list_composition_rules",
    description: "列出主流构图法则（三分法/对称/引导线/框架/留白/黄金比例/对角线/中心），含中文名、英文、说明与示例。",
    parameters: {},
    output: {
      schema: {
        type: "object", additionalProperties: false,
        properties: {
          count: { type: "integer", required: true },
          rules: { type: "array", required: true, items: { type: "object", additionalProperties: false, properties: { id: { type: "string", required: true }, name: { type: "string", required: true }, en: { type: "string", required: true }, desc: { type: "string", required: true } } } },
        },
      },
      render: (_a, v) => [{ type: "text", text: v.rules.map((r) => `- ${r.name}（${r.en}）：${r.desc}`).join("\n") }],
    },
    execute: async () => ({ count: RULES.length, rules: RULES.map(({ id, name, en, desc }) => ({ id, name, en, desc })) }),
  }));

  ctx.tools.register(defineTool({
    name: "get_composition_rule",
    description: "查询某构图法则的说明与示例。`id` 传法则 id（如 rule-of-thirds、leading-lines、negative-space）。",
    parameters: { id: { type: "string", required: true, description: "构图法则 id 或名称子串。" } },
    output: {
      schema: {
        type: "object", additionalProperties: false,
        properties: { name: { type: "string", required: true }, en: { type: "string", required: true }, desc: { type: "string", required: true }, examples: { type: "array", required: true, items: { type: "string" } } },
      },
      render: (_a, v) => [{ type: "text", text: `【${v.name}】${v.en}\n${v.desc}\n示例：\n${v.examples.map((e) => "  - " + e).join("\n")}` }],
    },
    execute: async (args) => {
      const r = RULES.find((x) => x.id === args.id || x.name.includes(args.id) || x.en.toLowerCase().includes(String(args.id).toLowerCase()));
      if (!r) throw new Error(`未找到构图法则：${args.id}`);
      return { name: r.name, en: r.en, desc: r.desc, examples: r.examples };
    },
  }));
}

export { apply, inject, name };
