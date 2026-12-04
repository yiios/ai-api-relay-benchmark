# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--04-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-04 01:38 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **419** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **340** / 2 / 77 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **201** / 143 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **15 站 / 26 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **54 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 113 · 降价 179 · 上新 1631 · 下架 673** | 覆盖 215 站 / 4374 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 2018ms | ¥6.80/$ (站长填报) | **0.21x** `Claude Fable 5.2`<br/><sub>Claude 0.31x / GPT 0.21x / Gemini 0.31x</sub> | **推荐可用**<br/><sub>95.2% · TTFT 3670ms · 118.1 tok/s</sub> | 62 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 2 | [**Fuel API**](https://www.aiapipk.com/site/fuelapi.top/)<br/><sub>`fuelapi.top`</sub> | 🟢 1274ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>88.8% · TTFT 5084ms · 94.5 tok/s</sub> | 41 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 3 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1321ms | ¥0.60/$ (已核验) | **0.09x** `Claude Fable 5.2`<br/><sub>Claude 0.09x / DeepSeek 0.27x</sub> | **计费偏高**<br/><sub>77.3% · TTFT 42202ms · 59.7 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 4 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1636ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.31x / Grok 0.02x / Qwen 0.11x</sub> | **偶发波动**<br/><sub>86.4% · TTFT 8659ms · 70.8 tok/s</sub> | 81 | `newapi` · 支持发票 · Claude · DeepSeek |
| 5 | [**星瑶**](https://www.aiapipk.com/site/xingyaoai.xyz/)<br/><sub>`xingyaoai.xyz`</sub> | 🟢 1991ms | ¥0.05/$ (站长填报) | **0.02x** `GPT-6 Astra`<br/><sub>GPT 0.02x</sub> | **偶发波动**<br/><sub>83.4%</sub> | 15 | `sub2api` · OpenAI / GPT · 多模态 · 按量计费 |
| 6 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 1999ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **偶发波动**<br/><sub>95.0% · TTFT 3938ms · 71.5 tok/s</sub> | 45 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 7 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 1844ms | ¥6.68/$ (站长填报) | — | **推荐可用**<br/><sub>91.9% · TTFT 1340ms · 83.3 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · Gemini |
| 8 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 1209ms | ¥0.20/$ (已核验) | **0.02x** `Claude Fable 5.2`<br/><sub>Claude 0.02x / Kimi 0.30x / minimax 0.05x</sub> | — | 1481 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 9 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1256ms | ¥0.50/$ (已核验) | **0.04x** `GPT-6 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 220 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 10 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1281ms | ¥0.50/$ (已核验) | **0.08x** `Claude Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.03x / Gemini 0.03x</sub> | — | 306 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 11 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 1635ms | ¥0.60/$ (已核验) | **0.05x** `Claude Fable 5.2`<br/><sub>GPT 0.02x / DeepSeek 0.31x / Qwen 0.25x</sub> | — | 341 | `newapi` · OpenAI / GPT · Gemini · Grok |
| 12 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1589ms | ¥1.0/$ (已核验) | **0.23x** `Claude Fable 5.2`<br/><sub>Claude 0.23x / GPT 0.05x / Gemini 0.30x</sub> | — | 404 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1763ms | ¥1.0/$ (已核验) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 8.00x / GLM 0.94x</sub> | — | 273 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 14 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 1978ms | ¥1.0/$ (已核验) | **0.22x** `Claude Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.17x</sub> | — | 786 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 15 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1417ms | ¥1.0/$ (已核验) | **0.06x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.25x / Qwen 2.61x</sub> | — | 166 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 16 | [**MaynorAPI**](https://www.aiapipk.com/site/apipro.maynor1024.live/)<br/><sub>`apipro.maynor1024.live`</sub> | 🟢 2481ms | ¥2.0/$ (已核验) | **0.06x** `Claude Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.02x / Gemini 0.10x</sub> | — | 289 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 17 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2858ms | ¥1.50/$ (已核验) | **0.13x** `Grok 4.20`<br/><sub>Grok 0.13x / GLM 0.21x / Kimi 0.39x</sub> | — | 1016 | `newapi` · OpenAI / GPT · Gemini · 国产模型 |
| 18 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1562ms | ¥2.0/$ (已核验) | **0.18x** `Claude Fable 5.2`<br/><sub>DeepSeek 1.43x / GLM 1.25x</sub> | — | 137 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 19 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1363ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.01x</sub> | **疑似降智**<br/><sub>85.7% · TTFT 7061ms · 203.5 tok/s</sub> | 143 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 20 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2029ms | ¥0.40/$ (已核验) | **0.04x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.12x / Grok <0.01x / Qwen 0.04x</sub> | — | 81 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 21 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1460ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.04x</sub> | **疑似降智**<br/><sub>85.0% · TTFT 10714ms · 51.9 tok/s</sub> | 71 | `sub2api` · OpenAI / GPT · DeepSeek · Grok |
| 22 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1622ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6 Astra`<br/><sub>GPT 0.02x / Grok 0.01x</sub> | 🔑 已验 Key | 44 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 23 | [**百川汇智API**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 1879ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Fable 5.2`<br/><sub>Claude 0.03x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 53 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 24 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1247ms | ¥0.20/$ (已核验) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude <0.01x / GPT 1.30x / Gemini 0.83x</sub> | — | 267 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 25 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1431ms | ¥0.30/$ (已核验) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 26 | [**azapi**](https://www.aiapipk.com/site/azapi.com.cn/)<br/><sub>`azapi.com.cn`</sub> | 🟢 1235ms | ¥0.50/$ (已核验) | — | — | 123 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 27 | [**darkin**](https://www.aiapipk.com/site/darkin.ai/)<br/><sub>`darkin.ai`</sub> | 🟢 2145ms | ¥6.67/$ (站长填报) | **0.85x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.85x</sub> | 🔑 已验 Key | 4 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 28 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 1685ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.10x</sub> | 🔑 已验 Key | 122 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 29 | [**LittleTreeAI**](https://www.aiapipk.com/site/lt-api.site/)<br/><sub>`lt-api.site`</sub> | 🟢 1262ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 81 | `newapi` · OpenAI / GPT · DeepSeek · 编程专线 |
| 30 | [**DunDunToken**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 2519ms | ¥1.0/$ (站长填报) | — | **疑似降智**<br/><sub>95.2% · TTFT 27386ms · 54.2 tok/s</sub> | 116 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**xeduapi**](https://www.aiapipk.com/site/xeduapi.com/)<br/><sub>`xeduapi.com`</sub> | 🟢 1661ms | ¥2.0/$ (已核验) | — | — | 6 | `newapi` · OpenAI / GPT · 国产模型 · Grok |
| 32 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1161ms | ¥0.50/$ (简介提取参考) | **0.08x** `Gemini 4 Carbon`<br/><sub>Gemini 0.08x / DeepSeek 0.04x / Grok 0.17x</sub> | — | 461 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 33 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1210ms | ¥6.75/$ (站内接口参考) | **0.12x** `Claude Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.04x / Gemini 0.21x</sub> | — | 208 | `newapi` · 多模态 · OpenAI / GPT · Claude |
| 34 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1276ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.05x / Gemini 0.19x</sub> | — | 289 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 35 | [**AnyAIGC中转站**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1274ms | ¥6.68/$ (站内接口参考) | **0.12x** `Claude Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.05x / Gemini 0.21x</sub> | — | 289 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 36 | [**艾能API**](https://www.aiapipk.com/site/api.ainn.cc/)<br/><sub>`api.ainn.cc`</sub> | 🟢 1361ms | ¥6.68/$ (站内接口参考) | **0.10x** `Claude Fable 5.2`<br/><sub>Claude 0.20x / GPT 0.04x / Gemini 0.17x</sub> | — | 289 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**One API**](https://www.aiapipk.com/site/api.aabao.top/)<br/><sub>`api.aabao.top`</sub> | 🟢 1254ms | ¥1.0/$ (简介提取参考) | **0.15x** `Claude Fable 5.2`<br/><sub>Claude 0.15x / DeepSeek 0.08x / Grok 0.03x</sub> | — | 269 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1483ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Fable 5.2`<br/><sub>Claude 0.21x / GPT 0.04x / Gemini 0.18x</sub> | — | 289 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1359ms | ¥6.68/$ (站内接口参考) | **0.20x** `Claude Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.08x / Gemini 0.33x</sub> | — | 289 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1211ms | ¥3.50/$ (站内接口参考) | **0.31x** `Grok 4.20`<br/><sub>Grok 0.31x / Qwen 0.67x / Kimi 1.24x</sub> | — | 1016 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 41 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1507ms | ¥6.70/$ (简介提取参考) | **0.28x** `Claude Fable 5.2` | — | 272 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1487ms | ¥0.01/$ (站内接口参考) | **0.29x** `Claude Fable 5.2`<br/><sub>Claude 0.29x / GPT 0.10x / Gemini 2.56x</sub> | — | 287 | `newapi` · 国产模型 · Claude · Gemini |
| 43 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 2373ms | ¥1.0/$ (站长填报) | — | **疑似降智**<br/><sub>90.5% · TTFT 2969ms · 177.7 tok/s</sub> | 9 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 44 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1883ms | ¥1.0/$ (简介提取参考) | **0.24x** `Claude Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.12x / Gemini 0.08x</sub> | — | 273 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 2211ms | ¥6.68/$ (站内接口参考) | **0.12x** `Claude Fable 5.2`<br/><sub>Claude 0.23x / GPT 0.05x / Gemini 0.20x</sub> | — | 289 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1245ms | ¥1.0/$ (站长填报) | **0.23x** `Claude Fable 5.2`<br/><sub>Claude 0.23x / GPT <0.01x / Gemini 0.12x</sub> | — | 83 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 47 | [**Burncloud**](https://www.aiapipk.com/site/ai.burncloud.com/)<br/><sub>`ai.burncloud.com`</sub> | 🟢 1665ms | ¥6.80/$ (站内接口参考) | **0.51x** `Claude Fable 5.2`<br/><sub>Claude 0.51x / Gemini 0.29x / DeepSeek 1.53x</sub> | — | 402 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 2588ms | ¥6.68/$ (站内接口参考) | **0.18x** `Claude Fable 5.2`<br/><sub>Claude 0.27x / GPT 0.07x / Gemini 0.30x</sub> | — | 289 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**钠API**](https://www.aiapipk.com/site/naapi.cc/)<br/><sub>`naapi.cc`</sub> | 🟢 1717ms | ¥0.30/$ (简介提取参考) | **0.81x** `Claude Fable 5.2`<br/><sub>Gemini 2.70x / DeepSeek 40.00x / Grok 0.45x</sub> | — | 453 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 4409ms | ¥1.0/$ (简介提取参考) | **0.30x** `Claude Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 365 | `newapi` · Gemini · 国产模型 · OpenAI / GPT |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-04 01:31 UTC | [yibuapi.com](https://www.aiapipk.com/site/yibuapi.com/) | `全站` / `MiniMax-H3-Image` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-04 01:31 UTC | [cottonapi.cloud](https://www.aiapipk.com/site/cottonapi.cloud/) | `全站` / `GLM-4-Flash-250414` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-04 01:30 UTC | [shushutoken.com](https://www.aiapipk.com/site/shushutoken.com/) | `剑桥校企签官签Gemini` | 倍率下调 | `0.24x` → `0.213x` (-11%) |
| 2026-12-03 22:31 UTC | [airouter.mxyhi.com](https://www.aiapipk.com/site/airouter.mxyhi.com/) | `claude` | 倍率上调 | `0.018x` → `0.02x` (+11%) |
| 2026-12-03 22:31 UTC | [yibuapi.com](https://www.aiapipk.com/site/yibuapi.com/) | `全站` / `qwen3.8-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-03 22:31 UTC | [yibuapi.com](https://www.aiapipk.com/site/yibuapi.com/) | `全站` / `qwen3-tts-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-03 22:31 UTC | [kapibala.asia](https://www.aiapipk.com/site/kapibala.asia/) | `全站` / `MiniMax-M4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-03 22:30 UTC | [laysoai.com](https://www.aiapipk.com/site/laysoai.com/) | `全站` / `minimax-m3` | 模型下架 | `在线` → `已下架` |
| 2026-12-03 22:30 UTC | [kimera.cc](https://www.aiapipk.com/site/kimera.cc/) | `全站` / `kimi-k2.7` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-03 22:30 UTC | [layso.ai](https://www.aiapipk.com/site/layso.ai/) | `全站` / `minimax-m3` | 模型下架 | `在线` → `已下架` |
| 2026-12-03 22:30 UTC | [api.skyapi.asia](https://www.aiapipk.com/site/api.skyapi.asia/) | `全站` / `claude-opus-5-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-03 22:30 UTC | [api.skyapi.asia](https://www.aiapipk.com/site/api.skyapi.asia/) | `全站` / `claude-sonnet-5-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-03 19:32 UTC | [3.5.996444.icu](https://www.aiapipk.com/site/3.5.996444.icu/) | `全站` / `gemini-4-hydrogen-sonar` | 模型下架 | `在线` → `已下架` |
| 2026-12-03 19:32 UTC | [api.chatfire.cn](https://www.aiapipk.com/site/api.chatfire.cn/) | `全站` / `gpt-5.4-pro-2026-03-05` | 模型下架 | `在线` → `已下架` |
| 2026-12-03 19:32 UTC | [api.chatfire.cn](https://www.aiapipk.com/site/api.chatfire.cn/) | `全站` / `gpt-5.4-pro` | 模型下架 | `在线` → `已下架` |
| 2026-12-03 19:32 UTC | [api.chatfire.cn](https://www.aiapipk.com/site/api.chatfire.cn/) | `全站` / `gpt-5.4-openai-compact` | 模型下架 | `在线` → `已下架` |
| 2026-12-03 19:32 UTC | [api.chatfire.cn](https://www.aiapipk.com/site/api.chatfire.cn/) | `全站` / `gpt-5.4-2026-03-05` | 模型下架 | `在线` → `已下架` |
| 2026-12-03 19:32 UTC | [api.chatfire.cn](https://www.aiapipk.com/site/api.chatfire.cn/) | `全站` / `gpt-5.2-chat-2026-02-10` | 模型下架 | `在线` → `已下架` |
| 2026-12-03 19:32 UTC | [apipro.maynor1024.live](https://www.aiapipk.com/site/apipro.maynor1024.live/) | `全站` / `grok-1.5-video` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-03 19:32 UTC | [apipro.maynor1024.live](https://www.aiapipk.com/site/apipro.maynor1024.live/) | `全站` / `gpt-5-codex` | 新模型上架 | `未上架` → `新上架` |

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
