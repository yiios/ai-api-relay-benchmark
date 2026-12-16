# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--16-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-16 12:21 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **576** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **426** / 4 / 146 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **259** / 177 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **37 站 / 59 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 315 · 降价 207 · 上新 1691 · 下架 1080** | 覆盖 300 站 / 5179 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 2901ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4174ms · 62.9 tok/s</sub> | 102 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 2 | [**喵枢api**](https://www.aiapipk.com/site/miaomux.com/)<br/><sub>`miaomux.com`</sub> | 🟢 2367ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4226ms · 283.7 tok/s</sub> | 8 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 3 | [**天空属于哈夫克**](https://www.aiapipk.com/site/ai.hafuke001.top/)<br/><sub>`ai.hafuke001.top`</sub> | 🟢 2415ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 10485ms · 59.0 tok/s</sub> | — | `sub2api` · OpenAI / GPT · 按量计费 |
| 4 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1324ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 295 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 5 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 1937ms | ¥0.60/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.07x / DeepSeek 0.32x</sub> | — | 372 | `newapi` · OpenAI / GPT · Gemini · 国产模型 |
| 6 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1756ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 1.53x / GLM 1.52x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 7 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2253ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.17x</sub> | — | 784 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 8 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 2516ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 9 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 2148ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.30x</sub> | — | 431 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 10 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 2788ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **疑似变弱（降智）**<br/><sub>40.0% · TTFT 48920ms · 86.8 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 11 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1685ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.29x / GLM 0.52x</sub> | — | 160 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 12 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2746ms | ¥1.50/$ (平台已核实) | **0.13x** `Grok 4.20`<br/><sub>DeepSeek 0.29x / Grok 0.13x / GLM 3.07x</sub> | — | 914 | `newapi` · OpenAI / GPT · 国产模型 · Claude |
| 13 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1449ms | ¥2.0/$ (平台已核实) | **0.18x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.18x / DeepSeek 2.46x / GLM 3.38x</sub> | — | 143 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 14 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 2075ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.05x / Gemini 0.05x</sub> | **服务异常**<br/><sub>83.3% · TTFT 7062ms</sub> | 188 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 15 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 2121ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 16 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1699ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.01x / Gemini 0.10x</sub> | **疑似变弱（降智）**<br/><sub>90.0% · TTFT 3317ms · 73.6 tok/s</sub> | 157 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 17 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2461ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 79 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 18 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1249ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.06x</sub> | 🔑 已验 Key | 102 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 19 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1548ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 5.09x</sub> | — | 362 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 20 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1508ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.19x / Grok 0.07x / GLM 1.70x</sub> | — | 242 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 21 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1483ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 96 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 22 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 1461ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.04x / Gemini 0.07x</sub> | **抽测有异常**<br/><sub>100.0% · TTFT 5167ms · 227.7 tok/s</sub> | 91 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 23 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 2253ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.05x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 24 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 2255ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 122 | `newapi` · 国产模型 · 支持发票 · OpenAI / GPT |
| 25 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2233ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.02x</sub> | — | 269 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 26 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1495ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 27 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1553ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 28 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1369ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.12x</sub> | — | 91 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 29 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 2228ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 30 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1699ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.18x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1654ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.06x / Gemini 0.03x</sub> | 🔑 已验 Key | 82 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 32 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1246ms | ¥6.75/$ (官网读取) | **0.60x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.60x / GPT 0.40x / Gemini 0.42x</sub> | — | 205 | `newapi` · 国产模型 · OpenAI / GPT · 多模态 |
| 33 | [**ThinkWeft 织思**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 2292ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 106 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 34 | [**NoMiss API**](https://www.aiapipk.com/site/nomissapi.com/)<br/><sub>`nomissapi.com`</sub> | 🟢 1379ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x / Gemini 0.09x</sub> | **疑似偷换模型**<br/><sub>60.0% · TTFT 105926ms · 188.5 tok/s</sub> | 74 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 35 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 3654ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 125 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 36 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 2688ms | ¥0.40/$ (简介标注) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.22x / Grok 0.03x</sub> | — | 237 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**电子猫**](https://www.aiapipk.com/site/digitalcats.cc/)<br/><sub>`digitalcats.cc`</sub> | 🟢 1388ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.15x / Gemini 0.07x</sub> | **专项疑点待复核**<br/><sub>60.0% · TTFT 36662ms · 94.5 tok/s</sub> | 67 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 38 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 2198ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 353 | `newapi` · 国产模型 · Gemini · OpenAI / GPT |
| 39 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 2080ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 2440ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 360 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**Anytoken**](https://www.aiapipk.com/site/anytoken.us.ci/)<br/><sub>`anytoken.us.ci`</sub> | 🟢 1435ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.05x / Gemini 0.16x</sub> | — | 61 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**9527code**](https://www.aiapipk.com/site/9527code.com/)<br/><sub>`9527code.com`</sub> | 🟢 5510ms | ¥1.0/$ (简介标注) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.04x / Gemini 0.07x</sub> | — | 217 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 43 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 2420ms | ¥3.50/$ (官网读取) | **0.31x** `Grok 4.20`<br/><sub>DeepSeek 0.67x / Grok 0.31x / GLM 7.16x</sub> | — | 914 | `newapi` · 国产模型 · OpenAI / GPT · Claude |
| 44 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2165ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.36x / Grok 0.03x</sub> | **服务异常**<br/><sub>80.0% · TTFT 172689ms · 4175.2 tok/s</sub> | 79 | `newapi` · 支持发票 · Grok · DeepSeek |
| 45 | [**loop AI**](https://www.aiapipk.com/site/vibeloop.cc/)<br/><sub>`vibeloop.cc`</sub> | 🟢 1483ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.06x / Gemini 0.21x</sub> | — | 60 | `sub2api` · OpenAI / GPT · 多模态 · Grok |
| 46 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 3096ms | ¥0.50/$ (简介标注) | **0.15x** `Gemini 4 Carbon`<br/><sub>Gemini 0.15x / DeepSeek 0.27x / Grok 0.07x</sub> | — | 461 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 47 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 1715ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.18x / Gemini 0.25x</sub> | **服务异常**<br/><sub>80.0% · TTFT 6748ms · 53.9 tok/s</sub> | 74 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**OtterAPI**](https://www.aiapipk.com/site/otterapi.top/)<br/><sub>`otterapi.top`</sub> | 🟢 1432ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.05x / Gemini 0.05x</sub> | — | 48 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**HZ AI**](https://www.aiapipk.com/site/hziai.cc/)<br/><sub>`hziai.cc`</sub> | 🟢 1736ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.04x / Gemini 0.13x</sub> | — | 55 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 50 | [**CoreCode**](https://www.aiapipk.com/site/corecode.live/)<br/><sub>`corecode.live`</sub> | 🟢 1797ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.10x / DeepSeek 1.19x</sub> | — | 56 | `newapi` · Claude · OpenAI / GPT · DeepSeek |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `gpt-6-sol` | 模型涨价 | `$0.7/1M` → `$0.8/1M` (+14%) |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `gpt-6-astra` | 模型涨价 | `$3.5/1M` → `$4/1M` (+14%) |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `gpt-5.6-terra` | 模型涨价 | `$0.7/1M` → `$0.8/1M` (+14%) |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `gpt-5.6-sol` | 模型涨价 | `$1.75/1M` → `$2/1M` (+14%) |
| 2026-12-16 10:33 UTC | [vibeloop.cc](https://www.aiapipk.com/site/vibeloop.cc/) | `ChatGPT-Pro【企业】` / `codex-auto-review` | 模型涨价 | `$0.07/1M` → `$0.08/1M` (+14%) |
| 2026-12-16 10:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `deepseek-v4-flash-0731` | 模型下架 | `在线` → `已下架` |
| 2026-12-16 10:33 UTC | [shushutoken.com](https://www.aiapipk.com/site/shushutoken.com/) | `全站` / `claude-sonnet-4-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `Gemini(Vertex)3` | 倍率上调 | `0.8x` → `1.2x` (+50%) |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `Gemini(Antigravity)6` | 倍率上调 | `0.6x` → `0.7x` (+17%) |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `Gemini(Antigravity)5` | 倍率上调 | `0.8x` → `1x` (+25%) |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `全站` / `glm-5.3-flashx` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-16 10:33 UTC | [ramofio.com](https://www.aiapipk.com/site/ramofio.com/) | `全站` / `gpt-6.3-astra` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-16 10:32 UTC | [qfgapi.com](https://www.aiapipk.com/site/qfgapi.com/) | `全站` / `gpt-5.6-terra` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-16 10:32 UTC | [nexotoken.net](https://www.aiapipk.com/site/nexotoken.net/) | `国产优选` / `minimax-m3` | 缓存计费涨价 | `缓存读 0.1x` → `缓存读 0.238x` (+138%) |
| 2026-12-16 10:32 UTC | [nexotoken.net](https://www.aiapipk.com/site/nexotoken.net/) | `全站` / `kimi-k2.6` | 模型下架 | `在线` → `已下架` |
| 2026-12-16 10:32 UTC | [nexotoken.net](https://www.aiapipk.com/site/nexotoken.net/) | `全站` / `minimax-h3-value-720p` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-16 10:32 UTC | [newapi.dragon3api.com](https://www.aiapipk.com/site/newapi.dragon3api.com/) | `全站` / `gpt-5.6-luna` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-16 10:32 UTC | [newapi.dragon3api.com](https://www.aiapipk.com/site/newapi.dragon3api.com/) | `全站` / `gpt-6.1-terra` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-16 10:32 UTC | [mzhcloud.com](https://www.aiapipk.com/site/mzhcloud.com/) | `全站` / `deepseek-search` | 模型下架 | `在线` → `已下架` |
| 2026-12-16 10:32 UTC | [mzhcloud.com](https://www.aiapipk.com/site/mzhcloud.com/) | `全站` / `deepseek-fetch` | 模型下架 | `在线` → `已下架` |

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
