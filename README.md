# Qwen Chat

A lightweight, single-file chat frontend for any vLLM-served model. Supports text + image input, streaming output, Markdown/KaTeX rendering, thinking-chain toggle, and persistent conversation history.

## Features

- **Multimodal** — send images alongside text (auto-compressed to 800 px)
- **Streaming** — token-by-token output via SSE, RAF-throttled rendering
- **Markdown + KaTeX** — code blocks, tables, inline/block math formulas
- **Thinking chain** — toggle `<think>` reasoning display on/off
- **Context bar** — live token usage indicator with color-coded warning
- **History persistence** — conversation saved to `localStorage`, survives page refresh
- **Continue writing** — "续写" button appears when output is cut off by token limit
- **Zero dependencies to install** — CDN-loaded; just open `index.html` in a browser

## Quick Start

### 1. Deploy the model with vLLM

```bash
pip install vllm

python -m vllm.entrypoints.openai.api_server \
  --model /path/to/Qwen3.5-4B-AWQ-4bit \
  --served-model-name Qwen3.5-4B \
  --port 8000 --host 0.0.0.0 \
  --gpu-memory-utilization 0.90 \
  --max-model-len 8192 \
  --trust-remote-code \
  --reasoning-parser qwen3 \
  --allowed-origins '["*"]' \
  --allowed-headers '["*"]' \
  --allowed-methods '["*"]'
```

> The `--allowed-origins '["*"]'` flag is required when the frontend is opened from a local file (`file://`).

### 2. Edit `config.js`

```js
const CONFIG = {
  apiBase: 'http://<your-server-ip>:8000',  // vLLM server address
  modelName: 'Qwen3.5-4B',                  // must match --served-model-name
  defaultCtxMax: 8192,                       // fallback if /v1/models is unreachable
  maxOutputTokens: 6000,
  defaultThinking: false,
  imageMaxSize: 800,
  storageKey: 'qwen_chat_history',
};
```

### 3. Open `index.html`

Double-click `index.html` or serve it with any static server:

```bash
python -m http.server 3000
# then open http://localhost:3000
```

No build step required.

## Remote Access via cpolar

If you need to access the model over the internet, add a tunnel in `/usr/local/etc/cpolar/cpolar.yml`:

```yaml
tunnels:
  vllm:
    proto: http
    addr: 8000
```

Then update `apiBase` in `config.js` to the cpolar public URL.

## Tested Environment

| Component | Version |
|-----------|---------|
| GPU | NVIDIA RTX 4060 Ti 8 GB |
| vLLM | 0.8.x |
| Model | Qwen3.5-4B-AWQ-4bit (≈3.8 GB VRAM) |
| Browser | Chrome / Edge (modern) |

## File Structure

```
qwen-chat/
├── index.html   # entire frontend (HTML + CSS + JS, self-contained)
└── config.js    # all tunable parameters
```
