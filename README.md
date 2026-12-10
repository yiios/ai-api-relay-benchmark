# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--10-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-10 13:50 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **457** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **372** / 2 / 83 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **223** / 169 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **30 站 / 53 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **54 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 209 · 降价 161 · 上新 973 · 下架 828** | 覆盖 252 站 / 5332 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**555 AI API**](https://www.aiapipk.com/site/555aiapi.com/)<br/><sub>`555aiapi.com`</sub> | 🟢 1234ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Fable 5.2`<br/><sub>Claude 0.09x / GPT <0.01x / DeepSeek 0.27x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 4709ms · 47.1 tok/s</sub> | 39 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 2 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 2827ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.02x / Gemini 0.12x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 6883ms · 212.6 tok/s</sub> | 74 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 3 | [**一路API**](https://www.aiapipk.com/site/yiluapi.top/)<br/><sub>`yiluapi.top`</sub> | 🟢 1699ms | ¥1.0/$ (站长填报) | **0.15x** `Gemini 4 Carbon`<br/><sub>Gemini 0.15x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 4612ms · 46.8 tok/s</sub> | 14 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 4 | [**吨吨Token**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 2744ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>94.4% · TTFT 7313ms · 46.1 tok/s</sub> | 154 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 5 | [**高诺·SI**](https://www.aiapipk.com/site/gonode.si/)<br/><sub>`gonode.si`</sub> | 🟢 1859ms | ¥1.0/$ (站长填报) | **<0.01x** `GPT-6.2 Astra`<br/><sub>GPT <0.01x / DeepSeek 0.36x / GLM 0.12x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 38462ms · 32.3 tok/s</sub> | 33 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 6 | [**喵枢api**](https://www.aiapipk.com/site/miaomux.com/)<br/><sub>`miaomux.com`</sub> | 🟢 1586ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 4201ms · 287.7 tok/s</sub> | 9 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 7 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 2436ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>94.1% · TTFT 3635ms · 69.5 tok/s</sub> | 93 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 8 | [**FuelApi**](https://www.aiapipk.com/site/fuelapi.top/)<br/><sub>`fuelapi.top`</sub> | 🟢 1664ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>95.8% · TTFT 4455ms · 141.2 tok/s</sub> | 39 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 9 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1645ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.31x / Grok 0.02x / Qwen 0.11x</sub> | **偶发波动**<br/><sub>90.0% · TTFT 6928ms · 155.3 tok/s</sub> | 96 | `newapi` · 支持发票 · DeepSeek · Gemini |
| 10 | [**WIDO**](https://www.aiapipk.com/site/weifengyun.xyz/)<br/><sub>`weifengyun.xyz`</sub> | 🟢 1405ms | ¥1.0/$ (站长填报) | **0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.01x / GPT 0.01x</sub> | **偶发波动**<br/><sub>83.3% · TTFT 6982ms · 49.2 tok/s</sub> | 23 | `sub2api` · OpenAI / GPT · Claude · 多模态 |
| 11 | [**Maplerouter - 专业 Azure 提供商**](https://www.aiapipk.com/site/maplerouter.net/)<br/><sub>`maplerouter.net`</sub> | 🟢 1989ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 1933ms · 87.4 tok/s</sub> | — | `custom` · OpenAI / GPT · Claude · 按量计费 |
| 12 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 2061ms | ¥6.68/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 1945ms · 95.4 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · Gemini |
| 13 | [**CheapRouter**](https://www.aiapipk.com/site/cheaprouter.cc/)<br/><sub>`cheaprouter.cc`</sub> | 🟢 2082ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 3001ms · 47.6 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · 支持发票 |
| 14 | [**WindSky**](https://www.aiapipk.com/site/windsky.cc/)<br/><sub>`windsky.cc`</sub> | 🟢 1628ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>94.1% · TTFT 5120ms · 76.8 tok/s</sub> | — | `newapi` · Claude · 按量计费 |
| 15 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 1200ms | ¥0.20/$ (已核验) | **0.02x** `Claude Fable 5.2`<br/><sub>Claude 0.03x / Kimi 0.21x / minimax 0.14x</sub> | — | 1434 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 16 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1218ms | ¥0.50/$ (已核验) | **0.04x** `GPT-6.2 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 17 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 1404ms | ¥0.60/$ (已核验) | **0.05x** `Claude Fable 5.2`<br/><sub>GPT 0.02x / DeepSeek 0.45x / Qwen 0.25x</sub> | — | 354 | `newapi` · OpenAI / GPT · Gemini · 国产模型 |
| 18 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1353ms | ¥0.50/$ (已核验) | **0.08x** `Claude Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.03x / Gemini 0.03x</sub> | — | 312 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 19 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1811ms | ¥0.60/$ (已核验) | **0.09x** `Claude Fable 5.2`<br/><sub>Claude 0.09x / DeepSeek 0.27x</sub> | **服务异常**<br/><sub>83.3% · TTFT 60924ms · 45.6 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 20 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1596ms | ¥1.0/$ (已核验) | **0.23x** `Claude Fable 5.2`<br/><sub>Claude 0.23x / GPT 0.04x / Gemini 0.30x</sub> | — | 416 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 21 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1513ms | ¥1.0/$ (已核验) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 4.80x / GLM 0.93x</sub> | — | 273 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 22 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2554ms | ¥1.50/$ (已核验) | **0.13x** `Grok 4.20`<br/><sub>DeepSeek 0.29x / Grok 0.13x / Qwen 0.33x</sub> | — | 910 | `newapi` · OpenAI / GPT · Gemini · 国产模型 |
| 23 | [**MaynorAPI**](https://www.aiapipk.com/site/apipro.maynor1024.live/)<br/><sub>`apipro.maynor1024.live`</sub> | 🟢 2897ms | ¥2.0/$ (已核验) | **0.06x** `Claude Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.02x / Gemini 0.10x</sub> | — | 286 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 24 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1244ms | ¥2.0/$ (已核验) | **0.18x** `Claude Fable 5.2`<br/><sub>DeepSeek 1.49x / GLM 1.25x</sub> | — | 140 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 25 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2954ms | ¥1.0/$ (已核验) | **0.22x** `Claude Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.17x</sub> | — | 791 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 26 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 2537ms | ¥1.0/$ (已核验) | **0.06x** `Claude Fable 5.2`<br/><sub>DeepSeek 1.00x / Qwen 2.61x</sub> | — | 163 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 27 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 1998ms | ¥0.40/$ (已核验) | **0.04x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.12x / Grok <0.01x / Qwen 0.04x</sub> | — | 96 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 28 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1478ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Fable 5.2`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.01x</sub> | **疑似降智**<br/><sub>80.0% · TTFT 8258ms · 292.2 tok/s</sub> | 96 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 29 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1545ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.08x</sub> | **疑似降智**<br/><sub>80.0% · TTFT 13107ms · 61.4 tok/s</sub> | 94 | `sub2api` · OpenAI / GPT · DeepSeek · Grok |
| 30 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1400ms | ¥0.20/$ (已核验) | **0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.06x / GPT <0.01x / Gemini 0.01x</sub> | — | 264 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 31 | [**百川汇智**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 2599ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Fable 5.2`<br/><sub>Claude 0.03x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 52 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 32 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 2445ms | ¥7.0/$ (站长填报) | **0.04x** `GPT-6.2 Astra`<br/><sub>GPT 0.04x / GLM 0.03x</sub> | **服务异常**<br/><sub>60.0% · TTFT 3271ms · 168.1 tok/s</sub> | 36 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 33 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 2346ms | ¥0.30/$ (已核验) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 34 | [**星瑶**](https://www.aiapipk.com/site/xingyaoai.xyz/)<br/><sub>`xingyaoai.xyz`</sub> | 🟢 2123ms | ¥0.05/$ (站长填报) | **0.03x** `GPT-6.2 Astra`<br/><sub>GPT 0.03x</sub> | 🔑 已验 Key | 15 | `sub2api` · OpenAI / GPT · 多模态 · 按量计费 |
| 35 | [**1key**](https://www.aiapipk.com/site/1key.my/)<br/><sub>`1key.my`</sub> | 🟢 2360ms | ¥1.0/$ (站长填报) | **0.20x** `智谱 GLM-5.3`<br/><sub>Qwen 0.30x</sub> | 🔑 已验 Key | 26 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |
| 36 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 2663ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.04x / GLM 0.13x / Qwen 0.03x</sub> | **疑似降智**<br/><sub>100.0% · TTFT 4202ms · 162.4 tok/s</sub> | 10 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 37 | [**azapi**](https://www.aiapipk.com/site/azapi.com.cn/)<br/><sub>`azapi.com.cn`</sub> | 🟢 2164ms | ¥0.50/$ (已核验) | — | — | 123 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 38 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 2334ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.14x / GPT <0.01x / Gemini 0.09x</sub> | 🔑 已验 Key | 122 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 39 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 1629ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 64 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 40 | [**Openlux**](https://www.aiapipk.com/site/openlux.ai/)<br/><sub>`openlux.ai`</sub> | 🟢 1412ms | — (汇率待核实) | — | 🔑 已验 Key | 286 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**LittleTreeAI**](https://www.aiapipk.com/site/lt-api.site/)<br/><sub>`lt-api.site`</sub> | 🟢 2067ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 65 | `newapi` · OpenAI / GPT · DeepSeek · 编程专线 |
| 42 | [**xeduapi**](https://www.aiapipk.com/site/xeduapi.com/)<br/><sub>`xeduapi.com`</sub> | 🟢 1845ms | ¥2.0/$ (已核验) | — | — | 6 | `newapi` · OpenAI / GPT · Grok · 国产模型 |
| 43 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1214ms | ¥6.75/$ (站内接口参考) | **0.12x** `Claude Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.04x / Gemini 0.21x</sub> | — | 203 | `newapi` · 国产模型 · Claude · DeepSeek |
| 44 | [**One API**](https://www.aiapipk.com/site/api.aabao.top/)<br/><sub>`api.aabao.top`</sub> | 🟢 1264ms | ¥1.0/$ (简介提取参考) | **0.15x** `Claude Fable 5.2`<br/><sub>Claude 0.15x / DeepSeek 0.06x / Grok 0.03x</sub> | — | 263 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1576ms | ¥0.40/$ (简介提取参考) | **0.02x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.02x / Grok 0.01x / GLM 0.12x</sub> | — | 247 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1542ms | ¥0.50/$ (简介提取参考) | **0.08x** `Gemini 4 Carbon`<br/><sub>Gemini 0.08x / DeepSeek 0.06x / Grok 0.17x</sub> | — | 431 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 47 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1217ms | ¥6.70/$ (简介提取参考) | **0.28x** `Claude Fable 5.2`<br/><sub>Grok 0.03x</sub> | — | 268 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1199ms | ¥0.01/$ (站内接口参考) | **0.29x** `Claude Fable 5.2`<br/><sub>Claude 0.29x / GPT 0.10x / Gemini 2.56x</sub> | — | 284 | `newapi` · Gemini · Claude · DeepSeek |
| 49 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1182ms | ¥3.50/$ (站内接口参考) | **0.31x** `Grok 4.20`<br/><sub>Claude 0.42x / Gemini 0.53x / DeepSeek 0.18x</sub> | — | 910 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 50 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1658ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Fable 5.2`<br/><sub>Claude 0.21x / GPT 0.04x / Gemini 0.17x</sub> | — | 286 | `newapi` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-10 13:33 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `deepseek-r1` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-10 13:33 UTC | [airouter.mxyhi.com](https://www.aiapipk.com/site/airouter.mxyhi.com/) | `kiro` | 倍率上调 | `0.052x` → `0.081x` (+56%) |
| 2026-12-10 13:32 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `全站` / `claude-opus-4-5-20251101-thinking` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-10 13:32 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `全站` / `claude-sonnet-4-6-thinking` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-10 13:32 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `全站` / `claude-sonnet-4-5-20250929-thinking` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-10 13:32 UTC | [kapibala.asia](https://www.aiapipk.com/site/kapibala.asia/) | `全站` / `gpt-image-2.6-flare` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-10 13:32 UTC | [kapibala.asia](https://www.aiapipk.com/site/kapibala.asia/) | `全站` / `gpt-image-2.6-sunburst` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-10 13:32 UTC | [aruhub.com](https://www.aiapipk.com/site/aruhub.com/) | `全站` / `qwen3.8-max-0902` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-10 13:32 UTC | [aruhub.com](https://www.aiapipk.com/site/aruhub.com/) | `全站` / `qwen3.7-max` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-10 13:31 UTC | [api.yisama.asia](https://www.aiapipk.com/site/api.yisama.asia/) | `高缓国模1` | 倍率下调 | `0.55x` → `0.275x` (-50%) |
| 2026-12-10 13:30 UTC | [daiapi.com](https://www.aiapipk.com/site/daiapi.com/) | `全站` / `gemini-4-hydrogen(按次)` | 模型下架 | `在线` → `已下架` |
| 2026-12-10 13:30 UTC | [api.linktoagi.com](https://www.aiapipk.com/site/api.linktoagi.com/) | `全站` / `deepseek-v4-pro` | 模型下架 | `在线` → `已下架` |
| 2026-12-10 13:30 UTC | [api.cheapdirectapi.asia](https://www.aiapipk.com/site/api.cheapdirectapi.asia/) | `全站` / `grok-4.3` | 模型下架 | `在线` → `已下架` |
| 2026-12-10 13:30 UTC | [api.cheapdirectapi.asia](https://www.aiapipk.com/site/api.cheapdirectapi.asia/) | `全站` / `grok-4.20-multi-agent` | 模型下架 | `在线` → `已下架` |
| 2026-12-10 13:30 UTC | [api.cheapdirectapi.asia](https://www.aiapipk.com/site/api.cheapdirectapi.asia/) | `全站` / `grok-4.20-0309-reasoning` | 模型下架 | `在线` → `已下架` |
| 2026-12-10 13:30 UTC | [api.cheapdirectapi.asia](https://www.aiapipk.com/site/api.cheapdirectapi.asia/) | `全站` / `grok-4.20-0309-non-reasoning` | 模型下架 | `在线` → `已下架` |
| 2026-12-10 13:30 UTC | [api.cheapdirectapi.asia](https://www.aiapipk.com/site/api.cheapdirectapi.asia/) | `全站` / `gpt-image-2.5` | 模型下架 | `在线` → `已下架` |
| 2026-12-10 13:30 UTC | [menghuan.si](https://www.aiapipk.com/site/menghuan.si/) | `全站` / `gpt-6-chat-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-10 13:30 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `claude-opus-5-5-think` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-10 13:30 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `claude-sonnet-5-5-think` | 新模型上架 | `未上架` → `新上架` |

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
