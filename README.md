# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--06-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-06 08:21 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **432** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **351** / 3 / 78 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **206** / 151 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **18 站 / 27 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **54 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 120 · 降价 178 · 上新 1257 · 下架 706** | 覆盖 225 站 / 4727 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 1686ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5`<br/><sub>Claude 0.38x / GPT 0.18x / Gemini 0.31x</sub> | **推荐可用**<br/><sub>97.9% · TTFT 3793ms · 111.1 tok/s</sub> | 66 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 2 | [**WIDO**](https://www.aiapipk.com/site/weifengyun.xyz/)<br/><sub>`weifengyun.xyz`</sub> | 🟢 1289ms | ¥1.0/$ (站长填报) | **0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.01x / GPT <0.01x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 4228ms · 49.4 tok/s</sub> | 27 | `sub2api` · OpenAI / GPT · Claude · 按量计费 |
| 3 | [**吨吨Token**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 3821ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>95.8% · TTFT 5794ms · 48.4 tok/s</sub> | 114 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 4 | [**FuelApi**](https://www.aiapipk.com/site/fuelapi.top/)<br/><sub>`fuelapi.top`</sub> | 🟢 1275ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>95.8% · TTFT 7042ms · 49.2 tok/s</sub> | 38 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 5 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1441ms | ¥0.60/$ (已核验) | **0.09x** `Claude Opus 5.5`<br/><sub>Claude 0.09x / DeepSeek 0.27x</sub> | **偶发波动**<br/><sub>91.7% · TTFT 66468ms · 79.0 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 6 | [**yiluapi**](https://www.aiapipk.com/site/yiluapi.top/)<br/><sub>`yiluapi.top`</sub> | 🟢 4281ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>97.6% · TTFT 8683ms · 49.3 tok/s</sub> | 9 | `newapi` · OpenAI / GPT · 多模态 · 按量计费 |
| 7 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 2624ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **推荐可用**<br/><sub>91.7% · TTFT 4846ms · 70.8 tok/s</sub> | 46 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 8 | [**555 AI API**](https://www.aiapipk.com/site/555aiapi.com/)<br/><sub>`555aiapi.com`</sub> | 🟢 1371ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Opus 5.5`<br/><sub>Claude 0.09x / GPT <0.01x / DeepSeek 0.19x</sub> | **偶发波动**<br/><sub>91.7% · TTFT 3264ms · 47.6 tok/s</sub> | 39 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 9 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2702ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.31x / Grok 0.02x / Qwen 0.11x</sub> | **偶发波动**<br/><sub>85.7% · TTFT 5165ms · 159.5 tok/s</sub> | 91 | `newapi` · 支持发票 · DeepSeek · 国产模型 |
| 10 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 2341ms | ¥6.68/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 2368ms · 85.8 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · Gemini |
| 11 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 1205ms | ¥0.20/$ (已核验) | **0.02x** `Claude Opus 5.5`<br/><sub>Claude 0.02x / Kimi 0.21x / minimax 0.05x</sub> | — | 1443 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 12 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1883ms | ¥0.50/$ (已核验) | **0.08x** `Claude Opus 5.5`<br/><sub>Claude 0.08x / GPT 0.03x / Gemini 0.03x</sub> | — | 313 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 13 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1566ms | ¥1.0/$ (已核验) | **0.23x** `Claude Opus 5.5`<br/><sub>Claude 0.23x / GPT 0.04x / Gemini 0.30x</sub> | — | 404 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 14 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 2837ms | ¥0.60/$ (已核验) | **0.05x** `Claude Opus 5.5`<br/><sub>GPT 0.02x / DeepSeek 0.31x / Qwen 0.25x</sub> | — | 334 | `newapi` · OpenAI / GPT · Gemini · 多模态 |
| 15 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 3812ms | ¥0.50/$ (已核验) | **0.04x** `GPT-6.2 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 220 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 16 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1990ms | ¥1.0/$ (已核验) | **0.06x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.25x / Qwen 2.61x</sub> | — | 167 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 17 | [**MaynorAPI**](https://www.aiapipk.com/site/apipro.maynor1024.live/)<br/><sub>`apipro.maynor1024.live`</sub> | 🟢 3401ms | ¥2.0/$ (已核验) | **0.06x** `Claude Opus 5.5`<br/><sub>Claude 0.12x / GPT 0.02x / Gemini 0.10x</sub> | — | 291 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 18 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2675ms | ¥1.0/$ (已核验) | **0.22x** `Claude Opus 5.5`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.17x</sub> | — | 786 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 19 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 3025ms | ¥1.50/$ (已核验) | **0.13x** `Grok 4.20`<br/><sub>Claude 0.18x / DeepSeek 1.61x / Grok 0.13x</sub> | — | 1016 | `newapi` · OpenAI / GPT · Gemini · Grok |
| 20 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 2923ms | ¥1.0/$ (已核验) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 8.00x / GLM 0.93x</sub> | — | 273 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 21 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 2869ms | ¥2.0/$ (已核验) | **0.18x** `Claude Opus 5.5`<br/><sub>DeepSeek 1.42x / GLM 1.25x</sub> | — | 139 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 22 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 2802ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.01x</sub> | **疑似降智**<br/><sub>91.7% · TTFT 5608ms · 250.4 tok/s</sub> | 140 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 23 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 3123ms | ¥0.40/$ (已核验) | **0.04x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.12x / Grok <0.01x / Qwen 0.04x</sub> | — | 91 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 24 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 2397ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.08x</sub> | **疑似降智**<br/><sub>91.7% · TTFT 16560ms · 48.8 tok/s</sub> | 94 | `sub2api` · OpenAI / GPT · DeepSeek · Grok |
| 25 | [**百川汇智**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 1291ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Opus 5.5`<br/><sub>Claude 0.03x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 53 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 26 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1252ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6.2 Astra`<br/><sub>GPT 0.02x / Grok 0.01x</sub> | 🔑 已验 Key | 44 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 27 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1737ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.04x / GLM 0.13x / Qwen 0.03x</sub> | **疑似降智**<br/><sub>100.0% · TTFT 3732ms · 124.9 tok/s</sub> | 10 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 28 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 2470ms | ¥0.30/$ (已核验) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 29 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2738ms | ¥0.20/$ (已核验) | **0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.01x / GPT 0.26x / Gemini <0.01x</sub> | — | 258 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 30 | [**1key**](https://www.aiapipk.com/site/1key.my/)<br/><sub>`1key.my`</sub> | 🟢 2593ms | ¥1.0/$ (站长填报) | **0.14x** `智谱 GLM-5.3`<br/><sub>Qwen 0.30x</sub> | 🔑 已验 Key | 26 | `newapi` · 国产模型 · OpenAI / GPT · 多模态 |
| 31 | [**星瑶**](https://www.aiapipk.com/site/xingyaoai.xyz/)<br/><sub>`xingyaoai.xyz`</sub> | 🟢 3593ms | ¥0.05/$ (站长填报) | **0.03x** `GPT-6.2 Astra`<br/><sub>GPT 0.03x</sub> | 🔑 已验 Key | 15 | `sub2api` · OpenAI / GPT · 多模态 · 按量计费 |
| 32 | [**azapi**](https://www.aiapipk.com/site/azapi.com.cn/)<br/><sub>`azapi.com.cn`</sub> | 🟢 1424ms | ¥0.50/$ (已核验) | — | — | 123 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 33 | [**darkin**](https://www.aiapipk.com/site/darkin.ai/)<br/><sub>`darkin.ai`</sub> | 🟢 1870ms | ¥6.67/$ (站长填报) | **0.85x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.85x</sub> | 🔑 已验 Key | 4 | `newapi` · 国产模型 · DeepSeek · 按量计费 |
| 34 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 1589ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.09x</sub> | 🔑 已验 Key | 123 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 35 | [**Woof API**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 2737ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 94 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**LittleTreeAI**](https://www.aiapipk.com/site/lt-api.site/)<br/><sub>`lt-api.site`</sub> | 🟢 2575ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 72 | `newapi` · OpenAI / GPT · DeepSeek · 编程专线 |
| 37 | [**xeduapi**](https://www.aiapipk.com/site/xeduapi.com/)<br/><sub>`xeduapi.com`</sub> | 🟢 1735ms | ¥2.0/$ (已核验) | — | — | 6 | `newapi` · OpenAI / GPT · 国产模型 · Grok |
| 38 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1501ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Opus 5.5`<br/><sub>Claude 0.22x / GPT 0.05x / Gemini 0.18x</sub> | — | 291 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 39 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1483ms | ¥6.75/$ (站内接口参考) | **0.12x** `Claude Opus 5.5`<br/><sub>Claude 0.12x / GPT 0.04x / Gemini 0.21x</sub> | — | 208 | `newapi` · OpenAI / GPT · Gemini · 国产模型 |
| 40 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1565ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Opus 5.5`<br/><sub>Claude 0.21x / GPT 0.04x / Gemini 0.17x</sub> | — | 291 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1689ms | ¥0.50/$ (简介提取参考) | **0.08x** `Gemini 4 Carbon`<br/><sub>Gemini 0.08x / DeepSeek 2.00x / Grok 0.17x</sub> | — | 461 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 42 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 1535ms | ¥6.68/$ (站内接口参考) | **0.18x** `Claude Opus 5.5`<br/><sub>Claude 0.27x / GPT 0.07x / Gemini 0.29x</sub> | — | 291 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**One API**](https://www.aiapipk.com/site/api.aabao.top/)<br/><sub>`api.aabao.top`</sub> | 🟢 1685ms | ¥1.0/$ (简介提取参考) | **0.15x** `Claude Opus 5.5`<br/><sub>Claude 0.15x / DeepSeek 0.05x / Grok 0.03x</sub> | — | 265 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1458ms | ¥0.01/$ (站内接口参考) | **0.29x** `Claude Opus 5.5`<br/><sub>Claude 0.29x / GPT 0.10x / Gemini 2.56x</sub> | — | 283 | `newapi` · Gemini · Claude · OpenAI / GPT |
| 45 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1421ms | ¥3.50/$ (站内接口参考) | **0.31x** `Grok 4.20`<br/><sub>Claude 0.42x / DeepSeek 3.75x / Grok 0.31x</sub> | — | 1016 | `newapi` · Gemini · Grok · 多模态 |
| 46 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1745ms | ¥1.0/$ (简介提取参考) | **0.30x** `Claude Opus 5.5`<br/><sub>Claude 0.30x / GPT 0.15x / Gemini 0.30x</sub> | — | 365 | `newapi` · OpenAI / GPT · 国产模型 · Claude |
| 47 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 2001ms | ¥6.70/$ (简介提取参考) | **0.19x** `Claude Opus 5.5`<br/><sub>Grok 0.03x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 2338ms | ¥6.68/$ (站内接口参考) | **0.20x** `Claude Opus 5.5`<br/><sub>Claude 0.39x / GPT 0.08x / Gemini 0.32x</sub> | — | 291 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**Burncloud**](https://www.aiapipk.com/site/ai.burncloud.com/)<br/><sub>`ai.burncloud.com`</sub> | 🟢 1754ms | ¥6.80/$ (站内接口参考) | **0.51x** `Claude Opus 5.5`<br/><sub>Claude 0.51x / Gemini 0.29x / DeepSeek 1.53x</sub> | — | 402 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**艾能API**](https://www.aiapipk.com/site/api.ainn.cc/)<br/><sub>`api.ainn.cc`</sub> | 🟢 3616ms | ¥6.68/$ (站内接口参考) | **0.10x** `Claude Opus 5.5`<br/><sub>Claude 0.20x / GPT 0.04x / Gemini 0.16x</sub> | — | 291 | `newapi` · Claude · OpenAI / GPT · 多模态 |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-06 07:33 UTC | [api.nekoapi.com](https://www.aiapipk.com/site/api.nekoapi.com/) | `全站` / `gemini-3-pro-image` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:33 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `gemini-3.1-pro-preview-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-06 07:32 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `default` | 倍率上调 | `0.4x` → `0.45x` (+13%) |
| 2026-12-06 07:32 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `cc2` | 倍率上调 | `0.4x` → `0.45x` (+13%) |
| 2026-12-06 07:32 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `cc1` | 倍率上调 | `0.4x` → `0.45x` (+13%) |
| 2026-12-06 07:32 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `cc-kiro` | 倍率上调 | `0.4x` → `0.45x` (+13%) |
| 2026-12-06 07:32 UTC | [aitoke.top](https://www.aiapipk.com/site/aitoke.top/) | `全站` / `deepseek-v4-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-06 07:32 UTC | [aitoke.top](https://www.aiapipk.com/site/aitoke.top/) | `Google Gemini` | 倍率上调 | `0.4x` → `0.6x` (+50%) |
| 2026-12-06 07:32 UTC | [aitoke.top](https://www.aiapipk.com/site/aitoke.top/) | `全站` / `gemini-4-neon-low` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:32 UTC | [aitoke.top](https://www.aiapipk.com/site/aitoke.top/) | `全站` / `gemini-4-argon` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:32 UTC | [aitoke.top](https://www.aiapipk.com/site/aitoke.top/) | `全站` / `gemini-4-carbon` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:32 UTC | [aitoke.top](https://www.aiapipk.com/site/aitoke.top/) | `全站` / `gemini-4-neon` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:32 UTC | [aitoke.top](https://www.aiapipk.com/site/aitoke.top/) | `全站` / `gemini-4-hydrogen` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:32 UTC | [uocode.com](https://www.aiapipk.com/site/uocode.com/) | `全站` / `deepseek-v4-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-06 07:32 UTC | [uocode.com](https://www.aiapipk.com/site/uocode.com/) | `Google Gemini` | 倍率上调 | `0.4x` → `0.6x` (+50%) |
| 2026-12-06 07:32 UTC | [uocode.com](https://www.aiapipk.com/site/uocode.com/) | `全站` / `gemini-4-neon-low` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:32 UTC | [uocode.com](https://www.aiapipk.com/site/uocode.com/) | `全站` / `gemini-4-argon` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:32 UTC | [uocode.com](https://www.aiapipk.com/site/uocode.com/) | `全站` / `gemini-4-carbon` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:32 UTC | [uocode.com](https://www.aiapipk.com/site/uocode.com/) | `全站` / `gemini-4-neon` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-06 07:32 UTC | [uocode.com](https://www.aiapipk.com/site/uocode.com/) | `全站` / `gemini-4-hydrogen` | 新模型上架 | `未上架` → `新上架` |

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
