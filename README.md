# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--07-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-07 08:22 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **441** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **358** / 2 / 81 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **212** / 157 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **20 站 / 37 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **54 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 124 · 降价 177 · 上新 1049 · 下架 734** | 覆盖 236 站 / 4888 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 2415ms | ¥0.60/$ (已核验) | **0.09x** `Claude Opus 5.5`<br/><sub>Claude 0.09x / DeepSeek 0.27x</sub> | **推荐可用**<br/><sub>83.3% · TTFT 27412ms · 53.5 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 2 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 2681ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5`<br/><sub>Claude 0.38x / GPT 0.18x / Gemini 0.31x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 4501ms · 92.1 tok/s</sub> | 66 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 3 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1437ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.04x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 23572ms · 72.3 tok/s</sub> | 197 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 4 | [**FuelApi**](https://www.aiapipk.com/site/fuelapi.top/)<br/><sub>`fuelapi.top`</sub> | 🟢 1272ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 4546ms · 47.2 tok/s</sub> | 38 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 5 | [**一路API**](https://www.aiapipk.com/site/yiluapi.top/)<br/><sub>`yiluapi.top`</sub> | 🟢 2394ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 9354ms · 50.0 tok/s</sub> | 9 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 6 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 2613ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | **推荐可用**<br/><sub>95.8% · TTFT 8595ms · 73.9 tok/s</sub> | 45 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 7 | [**CheapRouter**](https://www.aiapipk.com/site/cheaprouter.cc/)<br/><sub>`cheaprouter.cc`</sub> | 🟢 1643ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 10287ms · 47.8 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · 支持发票 |
| 8 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 1669ms | ¥6.68/$ (站长填报) | — | **推荐可用**<br/><sub>98.3% · TTFT 2235ms · 65.1 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · Gemini |
| 9 | [**WOWaiai**](https://www.aiapipk.com/site/wowaiai.com/)<br/><sub>`wowaiai.com`</sub> | 🟢 2656ms | — (汇率待核实) | — | **推荐可用**<br/><sub>100.0% · TTFT 21243ms · 66.6 tok/s</sub> | — | `sub2api` · OpenAI / GPT · 多模态 · 按量计费 |
| 10 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 1192ms | ¥0.20/$ (已核验) | **0.02x** `Claude Opus 5.5`<br/><sub>Claude 0.02x / Kimi 0.21x / minimax 0.05x</sub> | — | 1446 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 11 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1417ms | ¥0.50/$ (已核验) | **0.04x** `GPT-6.2 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 12 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 1465ms | ¥0.60/$ (已核验) | **0.05x** `Claude Opus 5.5`<br/><sub>GPT 0.02x / DeepSeek 0.31x / Qwen 0.25x</sub> | — | 351 | `newapi` · OpenAI / GPT · Gemini · 多模态 |
| 13 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1646ms | ¥0.50/$ (已核验) | **0.08x** `Claude Opus 5.5`<br/><sub>Claude 0.08x / GPT 0.03x / Gemini 0.03x</sub> | — | 314 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 14 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1368ms | ¥1.0/$ (已核验) | **0.23x** `Claude Opus 5.5`<br/><sub>Claude 0.23x / GPT 0.04x / Gemini 0.30x</sub> | — | 404 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 15 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1808ms | ¥1.0/$ (已核验) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 8.00x / GLM 0.93x</sub> | — | 273 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 16 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1458ms | ¥1.0/$ (已核验) | **0.09x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.25x / Qwen 2.61x</sub> | — | 167 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 17 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2237ms | ¥1.0/$ (已核验) | **0.22x** `Claude Opus 5.5`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.17x</sub> | — | 787 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 18 | [**MaynorAPI**](https://www.aiapipk.com/site/apipro.maynor1024.live/)<br/><sub>`apipro.maynor1024.live`</sub> | 🟢 2720ms | ¥2.0/$ (已核验) | **0.06x** `Claude Opus 5.5`<br/><sub>Claude 0.12x / GPT 0.02x / Gemini 0.10x</sub> | — | 290 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 19 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2579ms | ¥1.50/$ (已核验) | **0.13x** `Grok 4.20`<br/><sub>Claude 0.18x / DeepSeek 0.07x / Grok 0.13x</sub> | — | 1019 | `newapi` · OpenAI / GPT · 国产模型 · 多模态 |
| 20 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1593ms | ¥2.0/$ (已核验) | **0.18x** `Claude Opus 5.5`<br/><sub>DeepSeek 1.42x / GLM 1.25x</sub> | — | 139 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 21 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1203ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.01x</sub> | 🔑 已验 Key | 137 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 22 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1883ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.08x</sub> | **疑似降智**<br/><sub>95.8% · TTFT 4233ms · 49.4 tok/s</sub> | 94 | `sub2api` · OpenAI / GPT · DeepSeek · Grok |
| 23 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 4039ms | ¥0.40/$ (已核验) | **0.04x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.12x / Grok <0.01x / Qwen 0.04x</sub> | — | 91 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 24 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2569ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.31x / Grok 0.02x / Qwen 0.11x</sub> | 🔑 已验 Key | 91 | `newapi` · 支持发票 · 国产模型 · OpenAI / GPT |
| 25 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1778ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6.2 Astra`<br/><sub>GPT 0.02x / Grok 0.01x / GLM 0.03x</sub> | 🔑 已验 Key | 47 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 26 | [**百川汇智**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 2007ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Opus 5.5`<br/><sub>Claude 0.03x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 53 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 27 | [**1key**](https://www.aiapipk.com/site/1key.my/)<br/><sub>`1key.my`</sub> | 🟢 1170ms | ¥1.0/$ (站长填报) | **0.14x** `智谱 GLM-5.3`<br/><sub>Qwen 0.30x</sub> | 🔑 已验 Key | 26 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 28 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1666ms | ¥0.30/$ (已核验) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 国产模型 |
| 29 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2199ms | ¥0.20/$ (已核验) | **0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.01x / GPT 0.26x / Gemini <0.01x</sub> | — | 258 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 30 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 2796ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.04x / GLM 0.13x / Qwen 0.03x</sub> | **疑似降智**<br/><sub>91.7% · TTFT 4355ms · 96.2 tok/s</sub> | 10 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 31 | [**星瑶**](https://www.aiapipk.com/site/xingyaoai.xyz/)<br/><sub>`xingyaoai.xyz`</sub> | 🟢 4564ms | ¥0.05/$ (站长填报) | **0.03x** `GPT-6.2 Astra`<br/><sub>GPT 0.03x</sub> | 🔑 已验 Key | 15 | `sub2api` · OpenAI / GPT · 多模态 · 按量计费 |
| 32 | [**azapi**](https://www.aiapipk.com/site/azapi.com.cn/)<br/><sub>`azapi.com.cn`</sub> | 🟢 1255ms | ¥0.50/$ (已核验) | — | — | 123 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 33 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 1953ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.09x</sub> | 🔑 已验 Key | 123 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 34 | [**darkin**](https://www.aiapipk.com/site/darkin.ai/)<br/><sub>`darkin.ai`</sub> | 🟢 3670ms | ¥6.67/$ (站长填报) | **0.85x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.85x</sub> | 🔑 已验 Key | 4 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 35 | [**Woof API**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 1881ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 96 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**LittleTreeAI**](https://www.aiapipk.com/site/lt-api.site/)<br/><sub>`lt-api.site`</sub> | 🟢 1262ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 72 | `newapi` · OpenAI / GPT · DeepSeek · 编程专线 |
| 37 | [**xeduapi**](https://www.aiapipk.com/site/xeduapi.com/)<br/><sub>`xeduapi.com`</sub> | 🟢 1949ms | ¥2.0/$ (已核验) | — | — | 6 | `newapi` · OpenAI / GPT · 国产模型 · Grok |
| 38 | [**AnyAIGC中转站**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1201ms | ¥6.68/$ (站内接口参考) | **0.12x** `Claude Opus 5.5`<br/><sub>Claude 0.25x / GPT 0.05x / Gemini 0.20x</sub> | — | 290 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 39 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1250ms | ¥6.75/$ (站内接口参考) | **0.12x** `Claude Opus 5.5`<br/><sub>Claude 0.12x / GPT 0.04x / Gemini 0.21x</sub> | — | 208 | `newapi` · Gemini · OpenAI / GPT · 多模态 |
| 40 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1313ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Opus 5.5`<br/><sub>Claude 0.22x / GPT 0.05x / Gemini 0.18x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 41 | [**艾能API**](https://www.aiapipk.com/site/api.ainn.cc/)<br/><sub>`api.ainn.cc`</sub> | 🟢 1419ms | ¥6.68/$ (站内接口参考) | **0.10x** `Claude Opus 5.5`<br/><sub>Claude 0.20x / GPT 0.04x / Gemini 0.16x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 42 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1459ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Opus 5.5`<br/><sub>Claude 0.21x / GPT 0.04x / Gemini 0.17x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1339ms | ¥6.68/$ (站内接口参考) | **0.20x** `Claude Opus 5.5`<br/><sub>Claude 0.39x / GPT 0.08x / Gemini 0.32x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 1477ms | ¥6.68/$ (站内接口参考) | **0.18x** `Claude Opus 5.5`<br/><sub>Claude 0.27x / GPT 0.07x / Gemini 0.29x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**One API**](https://www.aiapipk.com/site/api.aabao.top/)<br/><sub>`api.aabao.top`</sub> | 🟢 1551ms | ¥1.0/$ (简介提取参考) | **0.15x** `Claude Opus 5.5`<br/><sub>Claude 0.15x / DeepSeek 0.05x / Grok 0.03x</sub> | — | 265 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1314ms | ¥0.01/$ (站内接口参考) | **0.29x** `Claude Opus 5.5`<br/><sub>Claude 0.29x / GPT 0.10x / Gemini 2.56x</sub> | — | 283 | `newapi` · Claude · Gemini · DeepSeek |
| 47 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1841ms | ¥0.50/$ (简介提取参考) | **0.08x** `Gemini 4 Carbon`<br/><sub>Gemini 0.08x / DeepSeek 2.00x / Grok 0.17x</sub> | — | 455 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 48 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1370ms | ¥3.50/$ (站内接口参考) | **0.31x** `Grok 4.20`<br/><sub>Claude 0.42x / DeepSeek 0.17x / Grok 0.31x</sub> | — | 1019 | `newapi` · OpenAI / GPT · 国产模型 · 多模态 |
| 49 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1465ms | ¥6.70/$ (简介提取参考) | **0.28x** `Claude Opus 5.5`<br/><sub>Grok 0.03x</sub> | — | 281 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1703ms | ¥1.0/$ (简介提取参考) | **0.24x** `Claude Opus 5.5`<br/><sub>Claude 0.24x / GPT 0.12x / Gemini 0.08x</sub> | — | 273 | `newapi` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-07 07:34 UTC | [open.xiaojingai.com](https://www.aiapipk.com/site/open.xiaojingai.com/) | `全站` / `gpt-6` | 模型下架 | `在线` → `已下架` |
| 2026-12-07 07:34 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `gpt-6-luna-2026-09-22` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:34 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `gemini-3.1-pro-preview-customtools` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:34 UTC | [apiyi.com](https://www.aiapipk.com/site/apiyi.com/) | `全站` / `qwen4-35b-a3b` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:33 UTC | [yibuapi.com](https://www.aiapipk.com/site/yibuapi.com/) | `全站` / `MiniMax-M4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:33 UTC | [cottonapi.cloud](https://www.aiapipk.com/site/cottonapi.cloud/) | `全站` / `GLM-4-Flash-250414` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:32 UTC | [code28.ccwu.cc](https://www.aiapipk.com/site/code28.ccwu.cc/) | `全站` / `gemini-4-hydrogen-xhigh` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:32 UTC | [code28.ccwu.cc](https://www.aiapipk.com/site/code28.ccwu.cc/) | `全站` / `gemini-3.1-pro` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:32 UTC | [code28.ccwu.cc](https://www.aiapipk.com/site/code28.ccwu.cc/) | `全站` / `gemini-4-neon-xhigh` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:32 UTC | [aiwts.com](https://www.aiapipk.com/site/aiwts.com/) | `全站` / `gpt-image-2.6-sunburst` | 模型下架 | `在线` → `已下架` |
| 2026-12-07 07:32 UTC | [aiwts.com](https://www.aiapipk.com/site/aiwts.com/) | `全站` / `gpt-image-2.6-flare` | 模型下架 | `在线` → `已下架` |
| 2026-12-07 07:32 UTC | [aiwts.com](https://www.aiapipk.com/site/aiwts.com/) | `全站` / `claude-sonnet-4-5` | 模型下架 | `在线` → `已下架` |
| 2026-12-07 07:31 UTC | [liangxinapi.top](https://www.aiapipk.com/site/liangxinapi.top/) | `全站` / `gpt-6-luna:free` | 模型下架 | `在线` → `已下架` |
| 2026-12-07 07:31 UTC | [liangxinapi.top](https://www.aiapipk.com/site/liangxinapi.top/) | `全站` / `gpt-5.6-luna:free` | 模型下架 | `在线` → `已下架` |
| 2026-12-07 07:31 UTC | [liangxinapi.top](https://www.aiapipk.com/site/liangxinapi.top/) | `全站` / `MiniMax-M2.7:free` | 模型下架 | `在线` → `已下架` |
| 2026-12-07 07:31 UTC | [liangxinapi.top](https://www.aiapipk.com/site/liangxinapi.top/) | `全站` / `MiniMax-M2.5:free` | 模型下架 | `在线` → `已下架` |
| 2026-12-07 07:31 UTC | [api.91kun.top](https://www.aiapipk.com/site/api.91kun.top/) | `全站` / `claude-sonnet-4-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:31 UTC | [codexhot.com](https://www.aiapipk.com/site/codexhot.com/) | `全站` / `claude-sonnet-4-6-thinking` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:31 UTC | [codexhot.com](https://www.aiapipk.com/site/codexhot.com/) | `全站` / `claude-opus-4-7-thinking` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-07 07:31 UTC | [codexhot.com](https://www.aiapipk.com/site/codexhot.com/) | `全站` / `claude-opus-4-6-thinking` | 新模型上架 | `未上架` → `新上架` |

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
