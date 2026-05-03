// =============================================
// Qwen Chat 配置文件 — 修改这里即可
// =============================================

const CONFIG = {
  // API 地址（局域网推荐，比 cpolar 快且稳定）
  apiBase: 'http://192.168.1.39:8000',

  // 模型名称（与 vLLM --served-model-name 一致）
  modelName: 'Qwen3.5-4B',

  // 服务端 max_model_len（动态从接口读取，这里是默认兜底值）
  defaultCtxMax: 8192,

  // 单次最大输出 token（会被动态压缩以防超限）
  maxOutputTokens: 6000,

  // 是否默认开启思维链
  defaultThinking: false,

  // 图片压缩最大边长（px）
  imageMaxSize: 800,

  // 对话历史存储 key（换个名字即可隔离多个会话）
  storageKey: 'qwen_chat_history',
};
