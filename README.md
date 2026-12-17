# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--17-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-17 06:37 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **606** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **426** / 15 / 165 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **267** / 181 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **37 站 / 64 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 370 · 降价 242 · 上新 1700 · 下架 1069** | 覆盖 309 站 / 5259 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 2127ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 31421ms · 59.3 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 2 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 2754ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6.3 Astra`<br/><sub>GPT 0.02x / GLM 0.03x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 11357ms · 286.8 tok/s</sub> | 37 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 3 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 4202ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.05x / Gemini 0.12x</sub> | **近期抽测正常**<br/><sub>93.3% · TTFT 3108ms · 270.0 tok/s</sub> | 87 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 4 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 2193ms | ¥6.68/$ (站长填报) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.20x / Gemini 0.20x</sub> | **近期抽测正常**<br/><sub>93.3% · TTFT 1226ms · 107.9 tok/s</sub> | 49 | `custom` · Claude · OpenAI / GPT · Gemini |
| 5 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 1878ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3651ms · 71.3 tok/s</sub> | 107 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 6 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2049ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.35x / Grok 0.03x</sub> | **近期抽测正常**<br/><sub>80.0% · TTFT 6791ms · 54.6 tok/s</sub> | 83 | `newapi` · 支持发票 · Gemini · Grok |
| 7 | [**文本文档 API**](https://www.aiapipk.com/site/api.txtnb.vip/)<br/><sub>`api.txtnb.vip`</sub> | 🟢 2229ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4456ms · 69.6 tok/s</sub> | 11 | `newapi` · OpenAI / GPT · DeepSeek · 按量计费 |
| 8 | [**天空属于哈夫克**](https://www.aiapipk.com/site/ai.hafuke001.top/)<br/><sub>`ai.hafuke001.top`</sub> | 🟢 3866ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 6334ms · 55.7 tok/s</sub> | — | `sub2api` · OpenAI / GPT · 按量计费 |
| 9 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1204ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 10 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 2034ms | ¥0.60/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.07x / DeepSeek 0.20x</sub> | — | 372 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 11 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1590ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 1.53x / GLM 1.52x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 12 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1829ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.30x</sub> | — | 431 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 2533ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 295 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 14 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2613ms | ¥1.50/$ (平台已核实) | **0.13x** `Grok 4.20`<br/><sub>DeepSeek 1.60x / Grok 0.13x / GLM 1.55x</sub> | — | 914 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 15 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 5832ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | — | 788 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 16 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1847ms | ¥2.0/$ (平台已核实) | **0.18x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.18x / DeepSeek 2.37x / GLM 3.38x</sub> | — | 143 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 17 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 3804ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.29x / GLM 0.52x</sub> | — | 160 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 18 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1640ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 19 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2080ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 83 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 20 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1668ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.01x / Gemini 0.10x</sub> | **专项疑点待复核**<br/><sub>80.0% · TTFT 3164ms · 64.7 tok/s</sub> | 157 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 21 | [**墨云 API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 3179ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.11x</sub> | **专项疑点待复核**<br/><sub>86.7% · TTFT 4631ms · 63.2 tok/s</sub> | 271 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 22 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1397ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 0.09x / Grok 0.07x</sub> | — | 463 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 23 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1244ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 96 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 24 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1198ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 353 | `newapi` · 国产模型 · Gemini · OpenAI / GPT |
| 25 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1988ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 122 | `newapi` · 国产模型 · 支持发票 · OpenAI / GPT |
| 26 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1937ms | ¥0.40/$ (简介标注) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.22x / Grok 0.03x</sub> | — | 243 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 27 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1387ms | ¥3.50/$ (官网读取) | **0.31x** `Grok 4.20`<br/><sub>Claude 0.52x / DeepSeek 2.50x / Grok 0.31x</sub> | — | 914 | `newapi` · Claude · 国产模型 · OpenAI / GPT |
| 28 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1467ms | ¥6.70/$ (简介标注) | **0.28x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.28x / Grok 0.07x / GLM 1.04x</sub> | — | 240 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 29 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1150ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.12x</sub> | — | 91 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 30 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 1623ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.04x / Gemini 0.07x</sub> | **抽测有异常**<br/><sub>100.0% · TTFT 3735ms · 231.4 tok/s</sub> | 91 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**ThinkWeft 织思**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 2003ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.15x / Gemini 0.09x</sub> | 🔑 已验 Key | 106 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 1898ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 99 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 33 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1575ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 34 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2525ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.02x</sub> | — | 269 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 35 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 2030ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 360 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1252ms | ¥6.75/$ (官网读取) | **0.60x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.60x / GPT 0.40x / Gemini 0.42x</sub> | — | 205 | `newapi` · 国产模型 · OpenAI / GPT · 多模态 |
| 37 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1877ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 2452ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.06x</sub> | 🔑 已验 Key | 103 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 39 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 4038ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.05x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 40 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 2760ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 41 | [**9527code**](https://www.aiapipk.com/site/9527code.com/)<br/><sub>`9527code.com`</sub> | 🟢 4140ms | ¥1.0/$ (简介标注) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.04x / Gemini 0.07x</sub> | — | 217 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 42 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 2778ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 5.09x</sub> | — | 362 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 43 | [**711EV API**](https://www.aiapipk.com/site/ai.711ev.com/)<br/><sub>`ai.711ev.com`</sub> | 🟢 1505ms | ¥1.0/$ (站长填报) | **0.05x** `GPT-6.3 Astra`<br/><sub>GPT 0.05x / GLM 0.68x / Kimi 0.39x</sub> | **服务异常**<br/><sub>80.0% · TTFT 3552ms · 38.3 tok/s</sub> | 60 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**蟹老板API**](https://www.aiapipk.com/site/xlbai.81ai.xyz/)<br/><sub>`xlbai.81ai.xyz`</sub> | 🟢 1957ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.06x / Gemini 0.05x</sub> | — | 75 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 45 | [**拓元 AI**](https://www.aiapipk.com/site/tuoyuanai.cn/)<br/><sub>`tuoyuanai.cn`</sub> | 🟢 2919ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.03x / Gemini 0.10x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**词元1688**](https://www.aiapipk.com/site/ciyuan1688.ai/)<br/><sub>`ciyuan1688.ai`</sub> | 🟢 1961ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / Gemini 0.07x / GLM 1.69x</sub> | **专项疑点待复核**<br/><sub>100.0% · TTFT 3191ms · 47.4 tok/s</sub> | 80 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 47 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 2466ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 2427ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.47x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 2402ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.06x / Gemini 0.03x</sub> | 🔑 已验 Key | 82 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 50 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1827ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.02x / Gemini 0.03x</sub> | **抽测有异常**<br/><sub>80.0% · TTFT 3312ms · 174.2 tok/s</sub> | 59 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-17 04:33 UTC | [yzware.com](https://www.aiapipk.com/site/yzware.com/) | `全站` / `claude-opus-4-5-20251101` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:33 UTC | [viseapi.com](https://www.aiapipk.com/site/viseapi.com/) | `default` / `deepseek-v4.1-flash` | 模型涨价 | `$0.8/1M` → `$1.6/1M` (+100%) |
| 2026-12-17 04:33 UTC | [superai.sbs](https://www.aiapipk.com/site/superai.sbs/) | `全站` / `DeepSeek-V4.1-Flash-1017` | 模型下架 | `在线` → `已下架` |
| 2026-12-17 04:32 UTC | [nexotoken.net](https://www.aiapipk.com/site/nexotoken.net/) | `全站` / `kimi-k2.5` | 模型下架 | `在线` → `已下架` |
| 2026-12-17 04:32 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `gemini-4-hydrogen-sonar` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `gemini-4-hydrogen-medium` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `gemini-4-hydrogen-low` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `gemini-4-hydrogen-high` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `gemini-4-carbon-medium` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [ikun.love](https://www.aiapipk.com/site/ikun.love/) | `全站` / `gpt-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [ikun.love](https://www.aiapipk.com/site/ikun.love/) | `全站` / `gpt-5.6-luna` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [ikun.love](https://www.aiapipk.com/site/ikun.love/) | `全站` / `gpt-image-1.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [ikun.love](https://www.aiapipk.com/site/ikun.love/) | `全站` / `gpt-6-luna` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [ikun.love](https://www.aiapipk.com/site/ikun.love/) | `全站` / `gpt-5.6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-17 04:32 UTC | [hziai.cc](https://www.aiapipk.com/site/hziai.cc/) | `全站` / `deepseek-v4.1-flash-1214-fast` | 模型下架 | `在线` → `已下架` |
| 2026-12-17 04:31 UTC | [directapi.cn](https://www.aiapipk.com/site/directapi.cn/) | `余额调用 · 五模型` / `gemini-4-hydrogen` | 模型降价 | `$3.45/1M` → `$1.5/1M` (-56%) |
| 2026-12-17 04:31 UTC | [directapi.cn](https://www.aiapipk.com/site/directapi.cn/) | `余额调用 · 五模型` / `gemini-4-carbon` | 模型降价 | `$9.2/1M` → `$4/1M` (-56%) |
| 2026-12-17 04:31 UTC | [directapi.cn](https://www.aiapipk.com/site/directapi.cn/) | `余额调用 · 五模型` / `gemini-4-neon` | 模型降价 | `$6.9/1M` → `$3/1M` (-56%) |
| 2026-12-17 04:31 UTC | [directapi.cn](https://www.aiapipk.com/site/directapi.cn/) | `余额调用 · 五模型` / `gemini-4-carbon-high` | 模型涨价 | `$2/1M` → `$4/1M` (+100%) |
| 2026-12-17 04:31 UTC | [code28.ccwu.cc](https://www.aiapipk.com/site/code28.ccwu.cc/) | `全站` / `minimax-m3` | 新模型上架 | `未上架` → `新上架` |

---

## 防降智 / 防注入 / 假缓存自检工具

低价汇率不等于低成本——在重度 Coding Agent（Claude Code / Codex / Cursor）场景下，若中转站 **Prompt Caching 命中率为 0%** 或暗中注入系统提示词，真实账单会被放大 5–10 倍：

- **零安装在线验真**：前往 **[AIAPIPK 在线检测工具](https://www.aiapipk.com/detect/)**（内存直测零落盘，支持 10 秒 A/B/C 单字注入探针、38 模型 1–355 数字指纹、Thinking 签名加密往返、双轮真缓存实测与 SVG 实画降智对比）。
- **100% 本机零传 Key CLI**：使用开源零依赖命令行工具 [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check)，支持 `--markdown` 一键导出脱敏体检卡片：

```bash
LLM_API_KEY="sk-your-temp-test-key" npx llm-api-purity-check \
  --base-url https://api.example.com \
  --model claude-sonnet-4-5 \
  --checks inject,stream,cache \
  --markdown
```

---

## 开放数据消费（免鉴权 JSON & RSS）

欢迎开源客户端、导航站、浏览器插件与评测脚本直接消费上游免鉴权静态接口（开启 CORS）：

- **JSON 汇总快照**：`https://www.aiapipk.com/data/benchmark-summary.json`（本地同步副本见 [`data/snapshot.json`](./data/snapshot.json)）
- **RSS 2.0 异动订阅**：`https://www.aiapipk.com/feed.xml`
- **测评方法论说明**：[https://www.aiapipk.com/about/](https://www.aiapipk.com/about/)

本地手动同步命令（仅需 Node.js >= 18，零第三方依赖）：

```bash
node scripts/update-readme.mjs
```

---

## 开源协议与署名要求

- **脚本与工作流代码**：[MIT License](./LICENSE)
- **数据集与榜单内容**：[CC-BY-4.0](https://creativecommons.org/licenses/by/4.0/)（详见 [NOTICE](./NOTICE)） — 数据来源：AIAPIPK 中转站竞技场（https://www.aiapipk.com/），采用 CC-BY-4.0 协议开放，引用或二次分发请保留出处链接。
- **免责声明**：本榜单仅反映自动化抓取与探针在采样时刻的客观观测指标，不构成任何充值或商业背书建议。请务必使用小额测试 Key 自行复核。
