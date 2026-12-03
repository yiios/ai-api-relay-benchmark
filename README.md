# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--02-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-02 14:27 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **412** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **332** / 2 / 78 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **195** / 140 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **17 站 / 27 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **38 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 102 · 降价 146 · 上新 1852 · 下架 599** | 覆盖 211 站 / 4262 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 1738ms | ¥6.80/$ (站长填报) | **0.24x** `Claude Fable 5.2`<br/><sub>Claude 0.60x / GPT 0.24x / Gemini 0.28x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 8187ms · 42.1 tok/s</sub> | 63 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 2 | [**星瑶**](https://www.aiapipk.com/site/xingyaoai.xyz/)<br/><sub>`xingyaoai.xyz`</sub> | 🟢 1633ms | ¥0.05/$ (站长填报) | **0.02x** `GPT-6 Astra`<br/><sub>GPT 0.02x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 14475ms · 61.8 tok/s</sub> | 15 | `sub2api` · OpenAI / GPT · 多模态 · 按量计费 |
| 3 | [**DunDunToken**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 2724ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 13019ms · 50.4 tok/s</sub> | 135 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 4 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1565ms | ¥0.60/$ (已核验) | **0.08x** `Claude Fable 5.2`<br/><sub>Claude 0.08x / DeepSeek 0.25x</sub> | **计费偏高**<br/><sub>100.0% · TTFT 27387ms · 51.1 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 5 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 1843ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.08x / GPT <0.01x / Gemini 0.05x</sub> | **推荐可用**<br/><sub>77.3% · TTFT 5662ms · 132.0 tok/s</sub> | 46 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 6 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1385ms | ¥1.0/$ (已核验) | **0.21x** `Claude Fable 5.2`<br/><sub>Claude 0.21x / GPT 0.04x / Gemini 0.28x</sub> | **计费偏高**<br/><sub>54.2% · TTFT 20066ms · 52.4 tok/s</sub> | 404 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 7 | [**darkin**](https://www.aiapipk.com/site/darkin.ai/)<br/><sub>`darkin.ai`</sub> | 🟢 3513ms | ¥6.67/$ (站长填报) | **0.24x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.24x</sub> | **偶发波动**<br/><sub>50.0%</sub> | 4 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 8 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 2537ms | ¥0.01/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 10346ms · 54.1 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · 编程专线 |
| 9 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1179ms | ¥0.50/$ (已核验) | **0.04x** `GPT-6 Astra`<br/><sub>GPT 0.04x / DeepSeek <0.01x / Grok <0.01x</sub> | — | 220 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 10 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 1419ms | ¥0.60/$ (已核验) | **0.04x** `Claude Fable 5.2`<br/><sub>GPT 0.02x / DeepSeek 0.29x / Qwen 0.24x</sub> | — | 341 | `newapi` · OpenAI / GPT · Gemini · 国产模型 |
| 11 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1603ms | ¥0.50/$ (已核验) | **0.07x** `Claude Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.02x / Gemini 0.03x</sub> | — | 332 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 12 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1453ms | ¥1.0/$ (已核验) | **0.25x** `Gemini 4 Carbon`<br/><sub>Gemini 0.25x / DeepSeek 8.00x / GLM 4.42x</sub> | — | 273 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 13 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1795ms | ¥1.0/$ (已核验) | **0.06x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.24x / Qwen 2.41x</sub> | — | 181 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 14 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2051ms | ¥1.0/$ (已核验) | **0.35x** `Claude Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.14x / Gemini 0.16x</sub> | — | 796 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 15 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2511ms | ¥1.50/$ (已核验) | **0.17x** `Claude Fable 5.2`<br/><sub>DeepSeek 2.27x / Grok 0.12x / GLM 1.19x</sub> | — | 1015 | `newapi` · OpenAI / GPT · Grok · 国产模型 |
| 16 | [**MaynorAPI**](https://www.aiapipk.com/site/apipro.maynor1024.live/)<br/><sub>`apipro.maynor1024.live`</sub> | 🟢 2981ms | ¥2.0/$ (已核验) | **0.05x** `Claude Fable 5.2`<br/><sub>Claude 0.31x / GPT 0.02x / Gemini 0.09x</sub> | — | 288 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 17 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1563ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Fable 5.2`<br/><sub>Claude 0.11x / GPT <0.01x / Gemini 0.01x</sub> | **疑似降智**<br/><sub>82.6% · TTFT 7121ms</sub> | 146 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 18 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 2327ms | ¥2.0/$ (已核验) | **0.17x** `Claude Fable 5.2`<br/><sub>DeepSeek 1.32x / GLM 5.89x</sub> | — | 150 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 19 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2265ms | ¥0.40/$ (已核验) | **0.04x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.17x / Grok <0.01x / Qwen 0.04x</sub> | — | 87 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 20 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1673ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Fable 5.2`<br/><sub>Claude 0.08x / GPT <0.01x / Gemini 0.04x</sub> | **疑似降智**<br/><sub>95.2% · TTFT 7115ms · 49.1 tok/s</sub> | 71 | `sub2api` · OpenAI / GPT · DeepSeek · Grok |
| 21 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1232ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6 Astra`<br/><sub>GPT 0.02x / Grok 0.06x</sub> | **疑似降智**<br/><sub>100.0% · TTFT 4799ms · 105.5 tok/s</sub> | 42 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 22 | [**百川汇智API**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 1625ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 53 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 23 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1176ms | ¥0.30/$ (已核验) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 24 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 1230ms | ¥0.20/$ (已核验) | **0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.04x / Kimi 0.27x / minimax 0.05x</sub> | — | 1484 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 25 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2628ms | ¥0.20/$ (已核验) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude <0.01x / GPT 1.21x / Gemini 0.77x</sub> | — | 267 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 26 | [**azapi**](https://www.aiapipk.com/site/azapi.com.cn/)<br/><sub>`azapi.com.cn`</sub> | 🟢 1583ms | ¥0.50/$ (已核验) | — | — | 123 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 27 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 2035ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.10x</sub> | 🔑 已验 Key | 122 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 28 | [**LittleTreeAI**](https://www.aiapipk.com/site/lt-api.site/)<br/><sub>`lt-api.site`</sub> | 🟢 1550ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 80 | `newapi` · OpenAI / GPT · DeepSeek · 编程专线 |
| 29 | [**xeduapi**](https://www.aiapipk.com/site/xeduapi.com/)<br/><sub>`xeduapi.com`</sub> | 🟢 1646ms | ¥2.0/$ (已核验) | — | — | 6 | `newapi` · OpenAI / GPT · 国产模型 · Grok |
| 30 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1184ms | ¥6.75/$ (站内接口参考) | **0.11x** `Claude Fable 5.2`<br/><sub>Claude 0.19x / GPT 0.03x / Gemini 0.20x</sub> | — | 208 | `newapi` · 国产模型 · Claude · OpenAI / GPT |
| 31 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1209ms | ¥6.68/$ (站内接口参考) | **0.10x** `Claude Fable 5.2`<br/><sub>Claude 0.59x / GPT 0.04x / Gemini 0.17x</sub> | — | 288 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**艾能API**](https://www.aiapipk.com/site/api.ainn.cc/)<br/><sub>`api.ainn.cc`</sub> | 🟢 1294ms | ¥6.68/$ (站内接口参考) | **0.09x** `Claude Fable 5.2`<br/><sub>Claude 0.52x / GPT 0.04x / Gemini 0.15x</sub> | — | 288 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 33 | [**AnyAIGC中转站**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1259ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Fable 5.2`<br/><sub>Claude 0.66x / GPT 0.05x / Gemini 0.20x</sub> | — | 288 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 34 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1394ms | ¥0.50/$ (简介提取参考) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 2.00x / Grok 0.15x</sub> | — | 467 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 35 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1454ms | ¥6.68/$ (站内接口参考) | **0.10x** `Claude Fable 5.2`<br/><sub>Claude 0.57x / GPT 0.04x / Gemini 0.17x</sub> | — | 288 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**One API**](https://www.aiapipk.com/site/api.aabao.top/)<br/><sub>`api.aabao.top`</sub> | 🟢 1766ms | ¥1.0/$ (简介提取参考) | **0.02x** `Grok 4.20`<br/><sub>DeepSeek 0.12x / Grok 0.02x / GLM 3.24x</sub> | — | 261 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1321ms | ¥0.01/$ (站内接口参考) | **0.27x** `Claude Fable 5.2`<br/><sub>Claude 0.27x / GPT 0.10x / Gemini 2.37x</sub> | — | 281 | `newapi` · Gemini · Claude · DeepSeek |
| 38 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1579ms | ¥6.68/$ (站内接口参考) | **0.18x** `Claude Fable 5.2`<br/><sub>Claude 1.04x / GPT 0.07x / Gemini 0.31x</sub> | — | 288 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1619ms | ¥1.0/$ (简介提取参考) | **0.22x** `Claude Fable 5.2`<br/><sub>Claude 0.38x / GPT 0.11x / Gemini 0.07x</sub> | — | 273 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1357ms | ¥3.50/$ (站内接口参考) | **0.39x** `Claude Fable 5.2`<br/><sub>DeepSeek 5.29x / Grok 0.29x / GLM 2.77x</sub> | — | 1015 | `newapi` · Grok · 国产模型 · OpenAI / GPT |
| 41 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1504ms | ¥6.70/$ (简介提取参考) | **0.44x** `Claude Fable 5.2`<br/><sub>Grok 0.03x</sub> | — | 261 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1192ms | ¥1.0/$ (站长填报) | **0.21x** `Claude Fable 5.2`<br/><sub>Claude 0.36x / GPT <0.01x / Gemini 0.05x</sub> | — | 78 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 43 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 2742ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Fable 5.2`<br/><sub>Claude 0.61x / GPT 0.04x / Gemini 0.18x</sub> | — | 288 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 2655ms | ¥6.68/$ (站内接口参考) | **0.16x** `Claude Fable 5.2`<br/><sub>Claude 0.71x / GPT 0.07x / Gemini 0.28x</sub> | — | 288 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 2526ms | ¥1.0/$ (简介提取参考) | **0.28x** `Claude Fable 5.2`<br/><sub>Claude 0.48x / GPT 0.28x / Gemini 0.28x</sub> | — | 367 | `newapi` · DeepSeek · 国产模型 · Claude |
| 46 | [**钠API**](https://www.aiapipk.com/site/naapi.cc/)<br/><sub>`naapi.cc`</sub> | 🟢 1715ms | ¥0.30/$ (简介提取参考) | **0.75x** `Claude Fable 5.2`<br/><sub>Gemini 1.67x / DeepSeek 40.00x / Grok 0.42x</sub> | — | 455 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 47 | [**layso ai**](https://www.aiapipk.com/site/laysoai.com/)<br/><sub>`laysoai.com`</sub> | 🟢 2514ms | ¥0.26/$ (简介提取参考) | **0.02x** `Claude Fable 5.2`<br/><sub>Claude 0.03x / GPT <0.01x / Gemini <0.01x</sub> | — | 146 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**CoreCode**](https://www.aiapipk.com/site/corecode.live/)<br/><sub>`corecode.live`</sub> | 🟢 1752ms | ¥1.0/$ (站长填报) | **0.26x** `Claude Fable 5.2`<br/><sub>Claude 0.68x / GPT 0.07x / DeepSeek 1.12x</sub> | — | 47 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 49 | [**Burncloud**](https://www.aiapipk.com/site/ai.burncloud.com/)<br/><sub>`ai.burncloud.com`</sub> | 🟢 2613ms | ¥6.80/$ (站内接口参考) | **1.02x** `Claude Fable 5.2`<br/><sub>Claude 1.02x / Gemini 0.26x / DeepSeek 1.08x</sub> | — | 402 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**云兔 (YuntuToken)**](https://www.aiapipk.com/site/yuntuflow.com/)<br/><sub>`yuntuflow.com`</sub> | 🟢 2564ms | ¥1.0/$ (站长填报) | **0.14x** `Claude Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.04x / DeepSeek 0.19x</sub> | — | 37 | `newapi` · Claude · OpenAI / GPT · DeepSeek |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-02 13:33 UTC | [api.aabao.top](https://www.aiapipk.com/site/api.aabao.top/) | `全站` / `kimi-k2.7` | 模型下架 | `在线` → `已下架` |
| 2026-12-02 13:33 UTC | [3.5.996444.icu](https://www.aiapipk.com/site/3.5.996444.icu/) | `China` | 倍率下调 | `0.5x` → `0.3x` (-40%) |
| 2026-12-02 13:33 UTC | [apipro.maynor1024.live](https://www.aiapipk.com/site/apipro.maynor1024.live/) | `全站` / `gpt-5-codex` | 模型下架 | `在线` → `已下架` |
| 2026-12-02 13:33 UTC | [apipro.maynor1024.live](https://www.aiapipk.com/site/apipro.maynor1024.live/) | `全站` / `glm-5.4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-02 13:33 UTC | [api.996444.cn](https://www.aiapipk.com/site/api.996444.cn/) | `China` | 倍率下调 | `0.5x` → `0.3x` (-40%) |
| 2026-12-02 13:33 UTC | [wamwuai.com](https://www.aiapipk.com/site/wamwuai.com/) | `全站` / `\[官逆\]gemini-3.1-pro-preview-high` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-02 13:33 UTC | [wamwuai.com](https://www.aiapipk.com/site/wamwuai.com/) | `全站` / `\[官逆\]gemini-3.1-pro-high` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-02 13:33 UTC | [kataapi.com](https://www.aiapipk.com/site/kataapi.com/) | `全站` / `gemini-3-pro-preview` | 模型下架 | `在线` → `已下架` |
| 2026-12-02 13:33 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `gemini-3.1-pro-preview-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-02 13:33 UTC | [airouter.mxyhi.com](https://www.aiapipk.com/site/airouter.mxyhi.com/) | `claude` | 倍率上调 | `0.018x` → `0.058x` (+222%) |
| 2026-12-02 13:33 UTC | [apiyi.com](https://www.aiapipk.com/site/apiyi.com/) | `全站` / `glm-5.4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-02 13:33 UTC | [api.kuai.host](https://www.aiapipk.com/site/api.kuai.host/) | `全站` / `gpt-5-codex` | 模型下架 | `在线` → `已下架` |
| 2026-12-02 13:33 UTC | [api.kuai.host](https://www.aiapipk.com/site/api.kuai.host/) | `全站` / `glm-5.4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-02 13:32 UTC | [yibuapi.com](https://www.aiapipk.com/site/yibuapi.com/) | `全站` / `claude-opus-4-6-thinking` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-02 13:32 UTC | [cottonapi.cloud](https://www.aiapipk.com/site/cottonapi.cloud/) | `全站` / `GLM-4-Flash-250414` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-02 13:32 UTC | [deepkey.top](https://www.aiapipk.com/site/deepkey.top/) | `全站` / `gemini-3.1-pro-low` | 模型下架 | `在线` → `已下架` |
| 2026-12-02 13:32 UTC | [deepkey.top](https://www.aiapipk.com/site/deepkey.top/) | `全站` / `gemini-3-pro-low` | 模型下架 | `在线` → `已下架` |
| 2026-12-02 13:32 UTC | [deepkey.top](https://www.aiapipk.com/site/deepkey.top/) | `全站` / `gemini-3-pro-high` | 模型下架 | `在线` → `已下架` |
| 2026-12-02 13:32 UTC | [avemujica.moe](https://www.aiapipk.com/site/avemujica.moe/) | `gemini` | 倍率上调 | `0.5x` → `1.5x` (+200%) |
| 2026-12-02 13:32 UTC | [avemujica.moe](https://www.aiapipk.com/site/avemujica.moe/) | `全站` / `gemini-4-argon` | 新模型上架 | `未上架` → `新上架` |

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
