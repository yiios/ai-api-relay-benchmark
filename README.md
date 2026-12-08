# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--08-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-08 11:24 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **447** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **359** / 3 / 85 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **216** / 160 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **21 站 / 34 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **54 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 181 · 降价 178 · 上新 856 · 下架 752** | 覆盖 243 站 / 5046 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 3804ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5`<br/><sub>Claude 0.08x / GPT 0.02x / Gemini 0.12x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 3311ms · 185.0 tok/s</sub> | 71 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 2 | [**一路API**](https://www.aiapipk.com/site/yiluapi.top/)<br/><sub>`yiluapi.top`</sub> | 🟢 1840ms | ¥1.0/$ (站长填报) | **0.15x** `Gemini 4 Carbon`<br/><sub>Gemini 0.15x</sub> | **推荐可用**<br/><sub>98.6% · TTFT 6584ms · 50.6 tok/s</sub> | 14 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 3 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 2333ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 7647ms · 50.3 tok/s</sub> | 45 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 4 | [**FuelApi**](https://www.aiapipk.com/site/fuelapi.top/)<br/><sub>`fuelapi.top`</sub> | 🟢 2084ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>95.7% · TTFT 7604ms · 46.8 tok/s</sub> | 39 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 5 | [**WIDO**](https://www.aiapipk.com/site/weifengyun.xyz/)<br/><sub>`weifengyun.xyz`</sub> | 🟢 4407ms | ¥1.0/$ (站长填报) | **0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.01x / GPT <0.01x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 18214ms · 56.5 tok/s</sub> | 21 | `sub2api` · OpenAI / GPT · Claude · 多模态 |
| 6 | [**云维AI（YUVEAI）**](https://www.aiapipk.com/site/yuveai.com/)<br/><sub>`yuveai.com`</sub> | 🟢 2781ms | — (汇率待核实) | — | **推荐可用**<br/><sub>100.0% · TTFT 9770ms · 52.4 tok/s</sub> | 20 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 7 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1442ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude <0.01x / GPT <0.01x / Gemini 0.04x</sub> | **偶发波动**<br/><sub>91.3% · TTFT 41666ms · 52.7 tok/s</sub> | 186 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 8 | [**555 AI API**](https://www.aiapipk.com/site/555aiapi.com/)<br/><sub>`555aiapi.com`</sub> | 🟢 1691ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Opus 5.5`<br/><sub>Claude 0.09x / GPT <0.01x / DeepSeek 0.19x</sub> | **偶发波动**<br/><sub>82.6% · TTFT 3509ms</sub> | 39 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 9 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 2057ms | ¥0.60/$ (已核验) | **0.09x** `Claude Opus 5.5`<br/><sub>Claude 0.09x / DeepSeek 0.27x</sub> | **偶发波动**<br/><sub>56.5%</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 10 | [**吨吨Token**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 3393ms | ¥1.0/$ (站长填报) | — | **偶发波动**<br/><sub>87.0% · TTFT 4211ms · 46.7 tok/s</sub> | 112 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 11 | [**CDA**](https://www.aiapipk.com/site/api.cheapdirectapi.asia/)<br/><sub>`api.cheapdirectapi.asia`</sub> | 🟢 2199ms | — (汇率待核实) | — | **偶发波动**<br/><sub>87.5% · TTFT 35359ms · 49.0 tok/s</sub> | 194 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 12 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 2636ms | ¥6.68/$ (站长填报) | — | **推荐可用**<br/><sub>96.7% · TTFT 1288ms · 95.5 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · Gemini |
| 13 | [**CheapRouter**](https://www.aiapipk.com/site/cheaprouter.cc/)<br/><sub>`cheaprouter.cc`</sub> | 🟢 2100ms | ¥1.0/$ (站长填报) | — | **偶发波动**<br/><sub>95.7% · TTFT 4437ms · 46.8 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · 支持发票 |
| 14 | [**TokenDos**](https://www.aiapipk.com/site/tokendos.com/)<br/><sub>`tokendos.com`</sub> | 🟢 3087ms | ¥0.05/$ (站长填报) | — | **偶发波动**<br/><sub>65.2% · TTFT 6109ms · 74.2 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · 多模态 |
| 15 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1392ms | ¥0.50/$ (已核验) | **0.04x** `GPT-6.2 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 16 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1381ms | ¥0.50/$ (已核验) | **0.08x** `Claude Opus 5.5`<br/><sub>Claude 0.08x / GPT 0.03x / Gemini 0.03x</sub> | — | 313 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 17 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 1631ms | ¥0.20/$ (已核验) | **0.02x** `Claude Opus 5.5`<br/><sub>Claude 0.03x / Kimi 0.21x / minimax 0.14x</sub> | — | 1451 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 18 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 1642ms | ¥0.60/$ (已核验) | **0.05x** `Claude Opus 5.5`<br/><sub>GPT 0.02x / DeepSeek 0.31x / Qwen 0.25x</sub> | — | 351 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 19 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1530ms | ¥1.0/$ (已核验) | **0.23x** `Claude Opus 5.5`<br/><sub>Claude 0.23x / GPT 0.04x / Gemini 0.30x</sub> | — | 404 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 20 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1985ms | ¥1.0/$ (已核验) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 8.00x / GLM 0.93x</sub> | — | 273 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 21 | [**MaynorAPI**](https://www.aiapipk.com/site/apipro.maynor1024.live/)<br/><sub>`apipro.maynor1024.live`</sub> | 🟢 3083ms | ¥2.0/$ (已核验) | **0.06x** `Claude Opus 5.5`<br/><sub>Claude 0.12x / GPT 0.02x / Gemini 0.10x</sub> | — | 285 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 22 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 2179ms | ¥1.0/$ (已核验) | **0.09x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.25x / Qwen 2.61x</sub> | — | 166 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 23 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 3695ms | ¥1.50/$ (已核验) | **0.18x** `Claude Opus 5.5`<br/><sub>Gemini 0.23x / DeepSeek 0.29x / Grok 0.13x</sub> | — | 1019 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 24 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 3128ms | ¥1.0/$ (已核验) | **0.22x** `Claude Opus 5.5`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.17x</sub> | — | 782 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 25 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1336ms | ¥2.0/$ (已核验) | **0.18x** `Claude Opus 5.5`<br/><sub>DeepSeek 1.42x / GLM 1.25x</sub> | — | 139 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 26 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1232ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.01x</sub> | 🔑 已验 Key | 137 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 27 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2129ms | ¥0.40/$ (已核验) | **0.04x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.12x / Grok <0.01x / Qwen 0.04x</sub> | — | 93 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 28 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1845ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.31x / Grok 0.02x / Qwen 0.11x</sub> | 🔑 已验 Key | 93 | `newapi` · 支持发票 · DeepSeek · Claude |
| 29 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1534ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6.2 Astra`<br/><sub>GPT 0.02x / Grok 0.01x / GLM 0.03x</sub> | 🔑 已验 Key | 47 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 30 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 3222ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.08x</sub> | 🔑 已验 Key | 94 | `sub2api` · OpenAI / GPT · DeepSeek · Grok |
| 31 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1215ms | ¥0.20/$ (已核验) | **0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.06x / GPT <0.01x / Gemini 0.01x</sub> | — | 264 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 32 | [**百川汇智**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 2374ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Opus 5.5`<br/><sub>Claude 0.03x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 53 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 33 | [**1key**](https://www.aiapipk.com/site/1key.my/)<br/><sub>`1key.my`</sub> | 🟢 1421ms | ¥1.0/$ (站长填报) | **0.14x** `智谱 GLM-5.3`<br/><sub>Qwen 0.30x</sub> | 🔑 已验 Key | 26 | `newapi` · 国产模型 · OpenAI / GPT · 多模态 |
| 34 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1991ms | ¥0.30/$ (已核验) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Grok |
| 35 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1684ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.04x / GLM 0.13x / Qwen 0.03x</sub> | **疑似降智**<br/><sub>100.0% · TTFT 3577ms · 143.8 tok/s</sub> | 10 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 36 | [**星瑶**](https://www.aiapipk.com/site/xingyaoai.xyz/)<br/><sub>`xingyaoai.xyz`</sub> | 🟢 2759ms | ¥0.05/$ (站长填报) | **0.03x** `GPT-6.2 Astra`<br/><sub>GPT 0.03x</sub> | 🔑 已验 Key | 15 | `sub2api` · OpenAI / GPT · 多模态 · 按量计费 |
| 37 | [**azapi**](https://www.aiapipk.com/site/azapi.com.cn/)<br/><sub>`azapi.com.cn`</sub> | 🟢 1607ms | ¥0.50/$ (已核验) | — | — | 123 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 38 | [**darkin**](https://www.aiapipk.com/site/darkin.ai/)<br/><sub>`darkin.ai`</sub> | 🟢 2840ms | ¥6.67/$ (站长填报) | **0.85x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.85x</sub> | 🔑 已验 Key | 4 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 39 | [**Woof API**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 1650ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 95 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 3832ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.14x / GPT <0.01x / Gemini 0.09x</sub> | 🔑 已验 Key | 122 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 41 | [**LittleTreeAI**](https://www.aiapipk.com/site/lt-api.site/)<br/><sub>`lt-api.site`</sub> | 🟢 1808ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 58 | `newapi` · OpenAI / GPT · DeepSeek · 编程专线 |
| 42 | [**xeduapi**](https://www.aiapipk.com/site/xeduapi.com/)<br/><sub>`xeduapi.com`</sub> | 🟢 1856ms | ¥2.0/$ (已核验) | — | — | 6 | `newapi` · OpenAI / GPT · 国产模型 · Grok |
| 43 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1215ms | ¥6.75/$ (站内接口参考) | **0.12x** `Claude Opus 5.5`<br/><sub>Claude 0.12x / GPT 0.04x / Gemini 0.21x</sub> | — | 208 | `newapi` · 国产模型 · OpenAI / GPT · Gemini |
| 44 | [**艾能API**](https://www.aiapipk.com/site/api.ainn.cc/)<br/><sub>`api.ainn.cc`</sub> | 🟢 1302ms | ¥6.68/$ (站内接口参考) | **0.10x** `Claude Opus 5.5`<br/><sub>Claude 0.20x / GPT 0.04x / Gemini 0.16x</sub> | — | 285 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 45 | [**AnyAIGC中转站**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1316ms | ¥6.68/$ (站内接口参考) | **0.12x** `Claude Opus 5.5`<br/><sub>Claude 0.25x / GPT 0.05x / Gemini 0.20x</sub> | — | 285 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 46 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1274ms | ¥6.68/$ (站内接口参考) | **0.20x** `Claude Opus 5.5`<br/><sub>Claude 0.39x / GPT 0.08x / Gemini 0.32x</sub> | — | 285 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 47 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1497ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Opus 5.5`<br/><sub>Claude 0.22x / GPT 0.05x / Gemini 0.18x</sub> | — | 285 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 48 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1123ms | ¥0.01/$ (站内接口参考) | **0.29x** `Claude Opus 5.5`<br/><sub>Claude 0.29x / GPT 0.10x / Gemini 2.56x</sub> | — | 284 | `newapi` · Gemini · OpenAI / GPT · 多模态 |
| 49 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1184ms | ¥1.0/$ (简介提取参考) | **0.30x** `Claude Opus 5.5`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 366 | `newapi` · 国产模型 · Gemini · OpenAI / GPT |
| 50 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1477ms | ¥6.70/$ (简介提取参考) | **0.19x** `Claude Opus 5.5`<br/><sub>Grok 0.03x</sub> | — | 281 | `newapi` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-08 10:32 UTC | [api.996444.cn](https://www.aiapipk.com/site/api.996444.cn/) | `全站` / `gpt-5.6-terra` | 模型下架 | `在线` → `已下架` |
| 2026-12-08 10:32 UTC | [api.996444.cn](https://www.aiapipk.com/site/api.996444.cn/) | `全站` / `gpt-5.6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-08 10:32 UTC | [kataapi.com](https://www.aiapipk.com/site/kataapi.com/) | `全站` / `gpt-6.1-sol-2026-09-29` | 模型下架 | `在线` → `已下架` |
| 2026-12-08 10:32 UTC | [kataapi.com](https://www.aiapipk.com/site/kataapi.com/) | `全站` / `gpt-6-sol-2026-09-22` | 模型下架 | `在线` → `已下架` |
| 2026-12-08 10:32 UTC | [kataapi.com](https://www.aiapipk.com/site/kataapi.com/) | `测试分组` | 倍率上调 | `1x` → `3x` (+200%) |
| 2026-12-08 10:32 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `gpt-6.1-sol-2026-09-29` | 模型下架 | `在线` → `已下架` |
| 2026-12-08 10:32 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `gpt-6-sol-2026-09-22` | 模型下架 | `在线` → `已下架` |
| 2026-12-08 10:32 UTC | [apiyi.com](https://www.aiapipk.com/site/apiyi.com/) | `全站` / `MiniMax-M4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-08 10:32 UTC | [fishxcode.com](https://www.aiapipk.com/site/fishxcode.com/) | `全站` / `deepseek-v4-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-08 10:32 UTC | [fishxcode.com](https://www.aiapipk.com/site/fishxcode.com/) | `codex-pro` | 倍率上调 | `0.3x` → `0.4x` (+33%) |
| 2026-12-08 10:31 UTC | [deepkey.top](https://www.aiapipk.com/site/deepkey.top/) | `codex-discount` | 倍率下调 | `0.06x` → `0.045x` (-25%) |
| 2026-12-08 10:31 UTC | [kapibala.asia](https://www.aiapipk.com/site/kapibala.asia/) | `全站` / `gpt-6.1-terra` | 模型下架 | `在线` → `已下架` |
| 2026-12-08 10:31 UTC | [api.goodapi.click](https://www.aiapipk.com/site/api.goodapi.click/) | `全站` / `gemini-3.1-pro-preview-按次` | 模型下架 | `在线` → `已下架` |
| 2026-12-08 10:31 UTC | [wawazz.xyz](https://www.aiapipk.com/site/wawazz.xyz/) | `gpt-pro-UltraFast分组` | 倍率下调 | `0.35x` → `0.25x` (-29%) |
| 2026-12-08 10:31 UTC | [laysoai.com](https://www.aiapipk.com/site/laysoai.com/) | `kimi-2` | 倍率下调 | `0.96x` → `0.4x` (-58%) |
| 2026-12-08 10:31 UTC | [laysoai.com](https://www.aiapipk.com/site/laysoai.com/) | `kimi-1` | 倍率下调 | `0.48x` → `0.2x` (-58%) |
| 2026-12-08 10:31 UTC | [laysoai.com](https://www.aiapipk.com/site/laysoai.com/) | `Unnerfed-1` | 倍率下调 | `2.4x` → `1x` (-58%) |
| 2026-12-08 10:31 UTC | [laysoai.com](https://www.aiapipk.com/site/laysoai.com/) | `MiniMax-2` | 倍率下调 | `0.96x` → `0.4x` (-58%) |
| 2026-12-08 10:31 UTC | [laysoai.com](https://www.aiapipk.com/site/laysoai.com/) | `MiniMax-1` | 倍率下调 | `0.48x` → `0.2x` (-58%) |
| 2026-12-08 10:31 UTC | [laysoai.com](https://www.aiapipk.com/site/laysoai.com/) | `HS-Image-1` | 倍率下调 | `2.4x` → `1x` (-58%) |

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
