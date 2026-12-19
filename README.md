# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--19-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-19 05:55 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **638** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **463** / 3 / 172 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **278** / 196 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **40 站 / 82 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 431 · 降价 273 · 上新 1355 · 下架 1159** | 覆盖 329 站 / 5545 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1369ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 33606ms · 80.1 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 2 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1689ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.05x / Gemini 0.05x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 1535ms · 132.6 tok/s</sub> | 174 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 3 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 2999ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4257ms · 48.8 tok/s</sub> | 112 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 4 | [**天空属于哈夫克**](https://www.aiapipk.com/site/ai.hafuke001.top/)<br/><sub>`ai.hafuke001.top`</sub> | 🟢 5473ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 5672ms · 65.4 tok/s</sub> | — | `sub2api` · OpenAI / GPT · 按量计费 |
| 5 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1432ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 292 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 6 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1803ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 7 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1596ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.30x</sub> | — | 431 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 8 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1507ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 1.97x / GLM 0.91x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 9 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2394ms | ¥1.50/$ (平台已核实) | **0.13x** `Grok 4.20`<br/><sub>Grok 0.13x / Qwen 2.53x / minimax 2.00x</sub> | — | 941 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 10 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1220ms | ¥2.0/$ (平台已核实) | **0.18x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.18x / DeepSeek 2.37x / GLM 2.02x</sub> | — | 144 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 11 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 3957ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | — | 785 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 12 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 2614ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.29x / GLM 0.31x</sub> | — | 161 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1427ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 14 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1998ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.12x</sub> | **服务异常**<br/><sub>75.0% · TTFT 45345ms · 68.9 tok/s</sub> | 282 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 15 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2212ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 79 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 16 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 2031ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 0.52x</sub> | **服务异常**<br/><sub>50.0% · TTFT 58253ms · 67.0 tok/s</sub> | 277 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 17 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 2175ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.36x / GPT 0.53x / Gemini 0.45x</sub> | — | 277 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 18 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1543ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 126 | `newapi` · 国产模型 · 支持发票 · Gemini |
| 19 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1507ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.08x</sub> | — | 115 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 20 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1524ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.01x</sub> | — | 263 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 21 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1394ms | ¥0.40/$ (简介标注) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / DeepSeek 0.22x / Grok 0.03x</sub> | — | 243 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 22 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1253ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 96 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 23 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1360ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 330 | `newapi` · DeepSeek · 国产模型 · Gemini |
| 24 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1438ms | ¥6.70/$ (简介标注) | **0.28x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.28x / Grok 0.07x / GLM 1.02x</sub> | — | 234 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 25 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1180ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.12x</sub> | — | 91 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 26 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1969ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 27 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 1885ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 99 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 28 | [**Openana**](https://www.aiapipk.com/site/openana.ccwu.cc/)<br/><sub>`openana.ccwu.cc`</sub> | 🟢 1806ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.09x</sub> | — | 94 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 29 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1702ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 30 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 1548ms | ¥6.69/$ (官网读取) | **0.44x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.44x / GPT 0.44x / Gemini 0.30x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 2158ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.06x / Gemini 0.06x</sub> | 🔑 已验 Key | 99 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 32 | [**711EV-API**](https://www.aiapipk.com/site/ai.711ev.com/)<br/><sub>`ai.711ev.com`</sub> | 🟢 1259ms | ¥1.0/$ (站长填报) | **0.05x** `GPT-6.3 Astra`<br/><sub>GPT 0.05x / GLM 0.40x / Qwen 0.67x</sub> | **额外上下文注入**<br/><sub>66.7% · TTFT 26639ms · 94.3 tok/s</sub> | 65 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 33 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1825ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.06x / Gemini 0.03x</sub> | 🔑 已验 Key | 82 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 34 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 2632ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 0.36x / GLM 0.51x</sub> | — | 463 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 35 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1960ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.47x</sub> | — | 277 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 36 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 2117ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1842ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.35x / Grok 0.03x</sub> | **额外上下文注入**<br/><sub>80.0% · TTFT 7024ms · 65.0 tok/s</sub> | 79 | `newapi` · 支持发票 · Grok · Gemini |
| 38 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 2303ms | ¥3.50/$ (官网读取) | **0.31x** `Grok 4.20`<br/><sub>Grok 0.31x / GLM 0.93x</sub> | — | 941 | `newapi` · 国产模型 · OpenAI / GPT · Gemini |
| 39 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 2125ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**9527code**](https://www.aiapipk.com/site/9527code.com/)<br/><sub>`9527code.com`</sub> | 🟢 3412ms | ¥1.0/$ (简介标注) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.04x / Gemini 0.07x</sub> | — | 214 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 41 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 2790ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 1.70x</sub> | — | 362 | `newapi` · OpenAI / GPT · 支持发票 · Claude |
| 42 | [**拓元 AI**](https://www.aiapipk.com/site/tuoyuanai.cn/)<br/><sub>`tuoyuanai.cn`</sub> | 🟢 3104ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.03x / Gemini 0.10x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**蟹老板API**](https://www.aiapipk.com/site/xlbai.81ai.xyz/)<br/><sub>`xlbai.81ai.xyz`</sub> | 🟢 2013ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.03x</sub> | — | 75 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 44 | [**DX API**](https://www.aiapipk.com/site/api.dxlingxiapi.top/)<br/><sub>`api.dxlingxiapi.top`</sub> | 🟢 1757ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.13x / Qwen 0.59x / Kimi 0.35x</sub> | — | 68 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**ThinkWeft 织思**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 2961ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 106 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 2153ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.18x / Gemini 0.25x</sub> | **额外上下文注入**<br/><sub>100.0% · TTFT 53464ms · 48.3 tok/s</sub> | 86 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 47 | [**OtterAPI**](https://www.aiapipk.com/site/otterapi.top/)<br/><sub>`otterapi.top`</sub> | 🟢 1776ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.05x / Gemini 0.05x</sub> | — | 58 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 2992ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 360 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**雨落 API**](https://www.aiapipk.com/site/api.yuluocloud.com/)<br/><sub>`api.yuluocloud.com`</sub> | 🟢 2342ms | ¥1.0/$ (站长填报) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.04x / Gemini 0.15x</sub> | — | 89 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 50 | [**NoMiss API**](https://www.aiapipk.com/site/nomissapi.com/)<br/><sub>`nomissapi.com`</sub> | 🟢 2011ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x / Gemini 0.09x</sub> | **额外上下文注入**<br/><sub>43.8% · TTFT 40994ms · 107.7 tok/s</sub> | 61 | `newapi` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-19 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `qwen3.8-flash` | 模型涨价 | `$0.067/1M` → `$0.1/1M` (+49%) |
| 2026-12-19 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `glm-5.3` | 模型涨价 | `$0.045/1M` → `$0.063/1M` (+40%) |
| 2026-12-19 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `qwen3.8-flash` | 缓存计费涨价 | `缓存读 0.125x` → `缓存读 0.2x` (+60%) |
| 2026-12-19 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `glm-5.3-flashx` | 模型下架 | `在线` → `已下架` |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `GPT Pro 500 满血` / `gpt-6.2-astra` | 模型降价 | `$1.44/1M` → `$0.9/1M` (-37%) |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `GPT Pro 500 满血` / `gpt-6.1-terra` | 模型涨价 | `$0.18/1M` → `$0.9/1M` (+400%) |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `GPT Pro 500 满血` / `gpt-6.1-sol` | 模型涨价 | `$0.36/1M` → `$0.9/1M` (+150%) |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `GPT Pro 500 满血` / `gpt-6-sol` | 模型涨价 | `$0.36/1M` → `$0.9/1M` (+150%) |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `GPT Pro 500 满血` / `gpt-6-astra` | 模型降价 | `$1.8/1M` → `$0.9/1M` (-50%) |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `全站` / `deepseek-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `全站` / `claude-haiku-4-5-20251001` | 模型下架 | `在线` → `已下架` |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `全站` / `claude-fable-5.2` | 模型下架 | `在线` → `已下架` |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `全站` / `claude-fable-5.1` | 模型下架 | `在线` → `已下架` |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `全站` / `claude-opus-4-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `全站` / `claude-haiku-4-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `全站` / `claude-fable-5-2` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `全站` / `claude-fable-5-1` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-19 04:33 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `全站` / `codex-auto-review` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-19 04:33 UTC | [open.xiaojingai.com](https://www.aiapipk.com/site/open.xiaojingai.com/) | `Gemini_Balance` | 倍率上调 | `3x` → `4.1x` (+37%) |
| 2026-12-19 04:32 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `全站` / `gpt-image-2.6-sunburst-2k` | 新模型上架 | `未上架` → `新上架` |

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
