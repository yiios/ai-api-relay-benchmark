# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--14-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-14 15:02 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **483** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **393** / 4 / 86 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **247** / 168 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **38 站 / 67 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 338 · 降价 225 · 上新 1556 · 下架 1049** | 覆盖 277 站 / 4919 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**喵枢api**](https://www.aiapipk.com/site/miaomux.com/)<br/><sub>`miaomux.com`</sub> | 🟢 1781ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 5632ms · 270.2 tok/s</sub> | 8 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 2 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1333ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 296 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 3 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1615ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **实扣高于标价**<br/><sub>100.0% · TTFT 37576ms · 50.1 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 4 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1969ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 5 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1635ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.30x</sub> | — | 416 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 6 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1909ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 0.90x / GLM 1.53x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 7 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1687ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 1.01x / GLM 0.52x</sub> | — | 159 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 8 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 3111ms | ¥0.60/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.09x / DeepSeek 1.11x</sub> | — | 395 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 9 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 3795ms | ¥1.50/$ (平台已核实) | **0.13x** `Grok 4.20`<br/><sub>Claude 0.22x / Grok 0.13x / GLM 2.57x</sub> | — | 914 | `newapi` · OpenAI / GPT · 国产模型 · DeepSeek |
| 10 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 3572ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.17x</sub> | — | 782 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 11 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1457ms | ¥2.0/$ (平台已核实) | **0.18x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.18x / DeepSeek 2.37x / GLM 3.39x</sub> | — | 145 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 12 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1785ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.05x / Gemini 0.05x</sub> | **疑似变弱（降智）**<br/><sub>75.0% · TTFT 4016ms · 70.4 tok/s</sub> | 195 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 13 | [**墨云 API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1889ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.11x</sub> | **疑似变弱（降智）**<br/><sub>75.0% · TTFT 4214ms · 228.2 tok/s</sub> | 270 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 14 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1499ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 0.20x</sub> | **疑似变弱（降智）**<br/><sub>87.5% · TTFT 6611ms · 129.8 tok/s</sub> | 284 | `newapi` · 多模态 · 按量计费 · Claude |
| 15 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 5320ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.20x / Grok 0.01x</sub> | — | 98 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 16 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1278ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.05x</sub> | — | 115 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 17 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1467ms | ¥0.40/$ (简介标注) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / DeepSeek 0.11x / Grok 0.03x</sub> | — | 244 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 18 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1506ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 国产模型 |
| 19 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1264ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 95 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 20 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1560ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.06x</sub> | **抽测有异常**<br/><sub>100.0% · TTFT 6317ms · 255.4 tok/s</sub> | 103 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 21 | [**ThinkWeft 织思**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1576ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 106 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 22 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1754ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 114 | `newapi` · 国产模型 · 支持发票 · Gemini |
| 23 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1690ms | ¥0.50/$ (简介标注) | **0.15x** `Gemini 4 Carbon`<br/><sub>Gemini 0.15x / Grok 0.07x / GLM 0.85x</sub> | — | 471 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 24 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1755ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 5.99x</sub> | — | 373 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 25 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1468ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 352 | `newapi` · 国产模型 · Grok · OpenAI / GPT |
| 26 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2115ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.02x</sub> | — | 264 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 27 | [**艾能API**](https://www.aiapipk.com/site/api.ainn.cc/)<br/><sub>`api.ainn.cc`</sub> | 🟢 1496ms | ¥6.68/$ (官网读取) | **0.33x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.33x / GPT 0.49x / Gemini 0.16x</sub> | — | 284 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 28 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1766ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 375 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 29 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1735ms | ¥6.70/$ (简介标注) | **0.28x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.28x / Grok 0.07x / GLM 1.04x</sub> | — | 216 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 30 | [**吨吨Token**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 3972ms | ¥1.0/$ (站长填报) | **0.10x** `GPT-6.3 Astra`<br/><sub>GPT 0.10x</sub> | **服务异常**<br/><sub>75.0% · TTFT 7367ms</sub> | 138 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1733ms | ¥6.68/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | — | 284 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 1753ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.04x / Gemini 0.07x</sub> | **抽测有异常**<br/><sub>100.0% · TTFT 2833ms · 235.1 tok/s</sub> | 89 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 33 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1821ms | ¥6.68/$ (官网读取) | **0.39x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 284 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 34 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 3490ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 124 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 35 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1687ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.12x</sub> | — | 90 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 36 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1423ms | ¥6.75/$ (官网读取) | **0.61x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.61x / GPT 0.40x / Gemini 0.42x</sub> | — | 204 | `newapi` · 多模态 · 国产模型 · OpenAI / GPT |
| 37 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 2025ms | ¥6.68/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.18x</sub> | — | 284 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**电子猫**](https://www.aiapipk.com/site/digitalcats.cc/)<br/><sub>`digitalcats.cc`</sub> | 🟢 1512ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.15x / Gemini 0.07x</sub> | **专项疑点待复核**<br/><sub>100.0% · TTFT 45693ms · 59.1 tok/s</sub> | 68 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 39 | [**One API**](https://www.aiapipk.com/site/api.aabao.top/)<br/><sub>`api.aabao.top`</sub> | 🟢 2660ms | ¥1.0/$ (简介标注) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / DeepSeek 0.27x / GLM 1.70x</sub> | — | 263 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2423ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.51x / Grok 0.03x</sub> | **服务异常**<br/><sub>75.0% · TTFT 9121ms · 44.6 tok/s</sub> | 98 | `newapi` · 支持发票 · Grok · Gemini |
| 41 | [**loop AI**](https://www.aiapipk.com/site/vibeloop.cc/)<br/><sub>`vibeloop.cc`</sub> | 🟢 1371ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.06x / Gemini 0.21x</sub> | — | 63 | `sub2api` · OpenAI / GPT · 多模态 · Grok |
| 42 | [**711EV API**](https://www.aiapipk.com/site/ai.711ev.com/)<br/><sub>`ai.711ev.com`</sub> | 🟢 1481ms | ¥1.0/$ (站长填报) | **0.05x** `GPT-6.3 Astra`<br/><sub>GPT 0.05x / GLM 0.68x</sub> | — | 57 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**DX API**](https://www.aiapipk.com/site/api.dxlingxiapi.top/)<br/><sub>`api.dxlingxiapi.top`</sub> | 🟢 1787ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.13x / Qwen 0.59x / Kimi 0.70x</sub> | — | 68 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**555 AI API**](https://www.aiapipk.com/site/555aiapi.com/)<br/><sub>`555aiapi.com`</sub> | 🟢 1280ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / DeepSeek 0.78x</sub> | **疑似变弱（降智）**<br/><sub>100.0% · TTFT 11124ms · 73.1 tok/s</sub> | 40 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 45 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 2648ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.05x / Gemini 0.12x</sub> | **抽测有异常**<br/><sub>100.0% · TTFT 3855ms · 227.9 tok/s</sub> | 87 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 46 | [**CoreCode**](https://www.aiapipk.com/site/corecode.live/)<br/><sub>`corecode.live`</sub> | 🟢 1783ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.10x / DeepSeek 4.19x</sub> | — | 56 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 47 | [**Anytoken**](https://www.aiapipk.com/site/anytoken.us.ci/)<br/><sub>`anytoken.us.ci`</sub> | 🟢 1475ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / GPT 0.05x / Gemini 0.16x</sub> | — | 48 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**OtterAPI**](https://www.aiapipk.com/site/otterapi.top/)<br/><sub>`otterapi.top`</sub> | 🟢 1685ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.05x / Gemini 0.05x</sub> | — | 51 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**百川汇智**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 1710ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.04x / Gemini 0.04x</sub> | 🔑 已验 Key | 51 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 50 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 3991ms | ¥3.50/$ (官网读取) | **0.31x** `Grok 4.20`<br/><sub>Claude 0.52x / Grok 0.31x / GLM 5.99x</sub> | — | 914 | `newapi` · 国产模型 · DeepSeek · Grok |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-14 13:34 UTC | [wochirou.com](https://www.aiapipk.com/site/wochirou.com/) | `全站` / `kimi-k3` | 模型下架 | `在线` → `已下架` |
| 2026-12-14 13:34 UTC | [tokenbyte.ai](https://www.aiapipk.com/site/tokenbyte.ai/) | `全站` / `gemini-3.1-flash-image` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-14 13:33 UTC | [sub.thqllm.com](https://www.aiapipk.com/site/sub.thqllm.com/) | `全站` / `gemini-3-flash-preview` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-14 13:33 UTC | [sub.thqllm.com](https://www.aiapipk.com/site/sub.thqllm.com/) | `全站` / `gemini-3-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-14 13:33 UTC | [sub.thqllm.com](https://www.aiapipk.com/site/sub.thqllm.com/) | `全站` / `gemini-2.5-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-14 13:33 UTC | [runapi.co](https://www.aiapipk.com/site/runapi.co/) | `全站` / `grok-4.3` | 模型下架 | `在线` → `已下架` |
| 2026-12-14 13:33 UTC | [nomissapi.com](https://www.aiapipk.com/site/nomissapi.com/) | `全站` / `claude-sonnet-4-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-14 13:33 UTC | [nomissapi.com](https://www.aiapipk.com/site/nomissapi.com/) | `全站` / `claude-haiku-4-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-14 13:33 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `grok-enterprise` | 倍率上调 | `0.1x` → `0.32x` (+220%) |
| 2026-12-14 13:33 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `gpt-enterprise` | 倍率上调 | `0.18x` → `0.36x` (+100%) |
| 2026-12-14 13:33 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `gemini-ultra` | 倍率上调 | `0.6x` → `0.75x` (+25%) |
| 2026-12-14 13:33 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `deepseek-enterprise` | 倍率上调 | `0.15x` → `0.28x` (+87%) |
| 2026-12-14 13:33 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `claude-enterprise` | 倍率上调 | `0.23x` → `0.4x` (+74%) |
| 2026-12-14 13:33 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `claude` | 倍率上调 | `0.54x` → `0.68x` (+26%) |
| 2026-12-14 13:32 UTC | [menghuan.si](https://www.aiapipk.com/site/menghuan.si/) | `cursor 80 缓` / `claude-opus-5-5-max-fast` | 模型降价 | `$2.475/1M` → `$1.98/1M` (-20%) |
| 2026-12-14 13:32 UTC | [menghuan.si](https://www.aiapipk.com/site/menghuan.si/) | `全站` / `gpt-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-14 13:32 UTC | [lt-api.site](https://www.aiapipk.com/site/lt-api.site/) | `国模分组` | 倍率上调 | `0.09x` → `0.1x` (+11%) |
| 2026-12-14 13:32 UTC | [lt-api.site](https://www.aiapipk.com/site/lt-api.site/) | `MIniMax--官key组` | 倍率上调 | `0.45x` → `0.5x` (+11%) |
| 2026-12-14 13:32 UTC | [lt-api.site](https://www.aiapipk.com/site/lt-api.site/) | `GPT--稳定组` | 倍率上调 | `0.15x` → `0.2x` (+33%) |
| 2026-12-14 13:32 UTC | [lt-api.site](https://www.aiapipk.com/site/lt-api.site/) | `GPT--破限组` | 倍率上调 | `0.2x` → `0.25x` (+25%) |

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
