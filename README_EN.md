# AI API Relay Benchmark & Open Dataset (Daily Auto-Sync)

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--16-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)

[中文完整主榜 (README.md)](./README.md) | [Live Arena](https://www.aiapipk.com/) | [400+ Provider Directory](https://www.aiapipk.com/directory/) | [Online Purity & Injection Verifier](https://www.aiapipk.com/detect/) | [Price Change Radar](https://www.aiapipk.com/changes/) | [RSS Feed](https://www.aiapipk.com/feed.xml)

> Daily automated snapshot of third-party LLM API relays (Claude, OpenAI GPT, Gemini, DeepSeek) synced from **[AIAPIPK LLM API Relay Benchmark](https://www.aiapipk.com/)** (`/data/benchmark-summary.json`). Tracks liveness, real official-price multipliers (`1.00x` = official list price), active probe availability/TTFT/TPS, and confirmed 7-day pricing & model changes.
> **Last synced**: `2026-12-16 12:21 UTC` · **Schema**: `v1.0` · **Zero affiliate kickbacks**.

## Network Snapshot

- **Tracked Providers**: **576** (426 online · 4 degraded · 146 offline)
- **Auto-Pricing Coverage**: **259** providers crawled every 3 hours (177 with known recharge rate)
- **Active Probes**: **37** providers / **59** active model probes
- **Anti-Spoofing Bank**: **56** reference models across 7 families ([online verifier](https://www.aiapipk.com/detect/))
- **7-Day Confirmed Changes**: 315 hikes · 207 cuts · 1691 new models · 1080 removals ([full timeline](https://www.aiapipk.com/changes/))

## Top 30 Active & Transparent Relay Providers

> See [`README.md`](./README.md) for the complete Top 50 Chinese leaderboard, or click any provider name to view its full historical uptime, pricing tiers, and probe logs on AIAPIPK.

| # | Provider Archive | Status / Latency | Recharge Rate | Official Multiplier | Active Probe | Auto Models | Panel & Tags |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/) | 🟢 2901ms | ¥1.0/$ (Submitted) | — | **Recommended**<br/><sub>100.0% · TTFT 4174ms · 62.9 tok/s</sub> | 102 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 2 | [**喵枢api**](https://www.aiapipk.com/site/miaomux.com/) | 🟢 2367ms | ¥1.0/$ (Submitted) | — | **Recommended**<br/><sub>100.0% · TTFT 4226ms · 283.7 tok/s</sub> | 8 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 3 | [**天空属于哈夫克**](https://www.aiapipk.com/site/ai.hafuke001.top/) | 🟢 2415ms | — (Unverified) | — | **Recommended**<br/><sub>100.0% · TTFT 10485ms · 59.0 tok/s</sub> | — | `sub2api` · OpenAI / GPT · 按量计费 |
| 4 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/) | 🟢 1324ms | ¥0.50/$ (Verified) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 295 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 5 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/) | 🟢 1937ms | ¥0.60/$ (Verified) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.07x / DeepSeek 0.32x</sub> | — | 372 | `newapi` · OpenAI / GPT · Gemini · 国产模型 |
| 6 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/) | 🟢 1756ms | ¥1.0/$ (Verified) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 1.53x / GLM 1.52x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 7 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/) | 🟢 2253ms | ¥1.0/$ (Verified) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.17x</sub> | — | 784 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 8 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/) | 🟢 2516ms | ¥0.50/$ (Verified) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 9 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/) | 🟢 2148ms | ¥1.0/$ (Verified) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.30x</sub> | — | 431 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 10 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/) | 🟢 2788ms | ¥0.60/$ (Verified) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **Suspect Downgrade**<br/><sub>40.0% · TTFT 48920ms · 86.8 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 11 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/) | 🟢 1685ms | ¥1.0/$ (Verified) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.29x / GLM 0.52x</sub> | — | 160 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 12 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/) | 🟢 2746ms | ¥1.50/$ (Verified) | **0.13x** `Grok 4.20`<br/><sub>DeepSeek 0.29x / Grok 0.13x / GLM 3.07x</sub> | — | 914 | `newapi` · OpenAI / GPT · 国产模型 · Claude |
| 13 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/) | 🟢 1449ms | ¥2.0/$ (Verified) | **0.18x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.18x / DeepSeek 2.46x / GLM 3.38x</sub> | — | 143 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 14 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/) | 🟢 2075ms | ¥1.0/$ (Submitted) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.05x / Gemini 0.05x</sub> | **Service Error**<br/><sub>83.3% · TTFT 7062ms</sub> | 188 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 15 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/) | 🟢 2121ms | ¥6.70/$ (Submitted) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 16 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/) | 🟢 1699ms | ¥1.0/$ (Submitted) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.01x / Gemini 0.10x</sub> | **Suspect Downgrade**<br/><sub>90.0% · TTFT 3317ms · 73.6 tok/s</sub> | 157 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 17 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/) | 🟢 2461ms | ¥0.40/$ (Verified) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 79 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 18 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/) | 🟢 1249ms | ¥1.0/$ (Submitted) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.06x</sub> | 🔑 Key Verified | 102 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 19 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/) | 🟢 1548ms | ¥1.0/$ (Disclosed) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 5.09x</sub> | — | 362 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 20 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/) | 🟢 1508ms | ¥6.70/$ (Disclosed) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.19x / Grok 0.07x / GLM 1.70x</sub> | — | 242 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 21 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/) | 🟢 1483ms | ¥1.0/$ (Submitted) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 Key Verified | 96 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 22 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/) | 🟢 1461ms | ¥1.0/$ (Submitted) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.04x / Gemini 0.07x</sub> | **Fluctuating**<br/><sub>100.0% · TTFT 5167ms · 227.7 tok/s</sub> | 91 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 23 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/) | 🟢 2253ms | ¥1.0/$ (Submitted) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.05x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 24 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/) | 🟢 2255ms | ¥1.0/$ (Submitted) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 Key Verified | 122 | `newapi` · 国产模型 · 支持发票 · OpenAI / GPT |
| 25 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/) | 🟢 2233ms | ¥0.30/$ (Disclosed) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.02x</sub> | — | 269 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 26 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/) | 🟢 1495ms | ¥6.69/$ (Auto-parsed) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 27 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/) | 🟢 1553ms | ¥6.69/$ (Auto-parsed) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 28 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/) | 🟢 1369ms | ¥1.0/$ (Submitted) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.12x</sub> | — | 91 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 29 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/) | 🟢 2228ms | ¥0.30/$ (Verified) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 30 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/) | 🟢 1699ms | ¥6.69/$ (Auto-parsed) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.18x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |

## Recent Confirmed Price & Model Changes

| Time (UTC) | Provider | Group / Model | Event | Delta |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `gpt-6-sol` | model_price_up | `$0.7/1M` → `$0.8/1M` (+14%) |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `gpt-6-astra` | model_price_up | `$3.5/1M` → `$4/1M` (+14%) |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `gpt-5.6-terra` | model_price_up | `$0.7/1M` → `$0.8/1M` (+14%) |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `gpt-5.6-sol` | model_price_up | `$1.75/1M` → `$2/1M` (+14%) |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `codex-auto-review` | model_price_up | `$0.07/1M` → `$0.08/1M` (+14%) |
| 2026-12-16 10:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `deepseek-v4-flash-0731` | Model Removed | `在线` → `已下架` |
| 2026-12-16 10:33 UTC | [shushutoken.com](https://www.aiapipk.com/site/shushutoken.com/) | `全站` / `claude-sonnet-4-6` | Model Added | `未上架` → `新上架` |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `Gemini(Vertex)3` | Ratio Hike | `0.8x` → `1.2x` (+50%) |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `Gemini(Antigravity)6` | Ratio Hike | `0.6x` → `0.7x` (+17%) |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `Gemini(Antigravity)5` | Ratio Hike | `0.8x` → `1x` (+25%) |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `全站` / `glm-5.3-flashx` | Model Added | `未上架` → `新上架` |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `全站` / `gpt-6.3-astra` | Model Added | `未上架` → `新上架` |

## Verify Any Relay Locally (Zero API Key Upload)

Run the open-source, zero-dependency CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) locally to audit prompt injection, broken Prompt Caching, model swapping (38-model 1–355 fingerprinting), forged Anthropic thinking signatures, and fake streaming — or use the web verifier at **[aiapipk.com/detect/](https://www.aiapipk.com/detect/)**:

```bash
LLM_API_KEY="sk-your-temp-test-key" npx llm-api-purity-check \
  --base-url https://api.example.com \
  --model claude-sonnet-4-5 \
  --checks inject,stream,cache \
  --markdown
```

## Open Data Endpoints & License

- **CORS JSON Snapshot**: `https://www.aiapipk.com/data/benchmark-summary.json` (synced copy in [`data/snapshot.json`](./data/snapshot.json))
- **RSS 2.0 Feed**: `https://www.aiapipk.com/feed.xml`
- **Methodology**: [https://www.aiapipk.com/about/](https://www.aiapipk.com/about/)
- **Code**: [MIT License](./LICENSE)
- **Dataset**: [CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/) (see [NOTICE](./NOTICE)) — Data by AIAPIPK (https://www.aiapipk.com/), licensed under CC BY 4.0. Please retain attribution link when republishing.
