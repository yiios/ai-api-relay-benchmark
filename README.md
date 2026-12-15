# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--15-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-15 19:33 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **571** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **422** / 7 / 142 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **253** / 175 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **37 站 / 61 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 327 · 降价 211 · 上新 1711 · 下架 1070** | 覆盖 292 站 / 5106 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2679ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.14x / Grok 0.03x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 7024ms · 49.1 tok/s</sub> | 82 | `newapi` · 支持发票 · OpenAI / GPT · 多模态 |
| 2 | [**喵枢api**](https://www.aiapipk.com/site/miaomux.com/)<br/><sub>`miaomux.com`</sub> | 🟢 2152ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3934ms · 287.7 tok/s</sub> | 8 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 3 | [**天空属于哈夫克**](https://www.aiapipk.com/site/ai.hafuke001.top/)<br/><sub>`ai.hafuke001.top`</sub> | 🟢 3173ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 14328ms · 74.9 tok/s</sub> | — | `sub2api` · OpenAI / GPT · 按量计费 |
| 4 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1346ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **服务异常**<br/><sub>83.3%</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 5 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1535ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 294 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 6 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1667ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 1.79x / GLM 0.91x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 7 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2354ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.17x</sub> | — | 783 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 8 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1558ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.29x / GLM 0.31x</sub> | — | 162 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 9 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 2808ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 10 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 5448ms | ¥0.60/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.07x / DeepSeek 0.32x</sub> | — | 372 | `newapi` · OpenAI / GPT · Gemini · 多模态 |
| 11 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 4240ms | ¥1.50/$ (平台已核实) | **0.13x** `Grok 4.20`<br/><sub>DeepSeek 0.28x / Grok 0.13x / Qwen 2.53x</sub> | — | 914 | `newapi` · OpenAI / GPT · 国产模型 · Gemini |
| 12 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 3367ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.30x</sub> | — | 418 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 2266ms | ¥2.0/$ (平台已核实) | **0.18x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.18x / DeepSeek 2.38x / GLM 2.03x</sub> | — | 143 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 14 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1558ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.05x / Gemini 0.05x</sub> | **疑似变弱（降智）**<br/><sub>100.0% · TTFT 5077ms · 49.2 tok/s</sub> | 196 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 15 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1686ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 16 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2155ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.06x / Grok 0.01x</sub> | — | 82 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 17 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1868ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.01x / Gemini 0.10x</sub> | **疑似变弱（降智）**<br/><sub>83.3% · TTFT 2767ms · 68.0 tok/s</sub> | 157 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 18 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1369ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 117 | `newapi` · 国产模型 · 支持发票 · Claude |
| 19 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1571ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.02x</sub> | — | 269 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 20 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1474ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 21 | [**ThinkWeft 织思**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1490ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 105 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 22 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1224ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 352 | `newapi` · 国产模型 · OpenAI / GPT · Claude |
| 23 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1795ms | ¥0.40/$ (简介标注) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / DeepSeek 0.11x / Grok 0.03x</sub> | — | 243 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 24 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1939ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 3.65x / Grok 0.41x</sub> | — | 470 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 25 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1899ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.06x</sub> | 🔑 已验 Key | 103 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 26 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1478ms | ¥6.68/$ (官网读取) | **0.39x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 27 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1746ms | ¥6.68/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 28 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 3453ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 126 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 29 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 1908ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.04x / Gemini 0.07x</sub> | **抽测有异常**<br/><sub>83.3% · TTFT 5102ms · 222.0 tok/s</sub> | 89 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 30 | [**蟹老板API**](https://www.aiapipk.com/site/xlbai.81ai.xyz/)<br/><sub>`xlbai.81ai.xyz`</sub> | 🟢 1580ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.06x / Gemini 0.05x</sub> | — | 75 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 31 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 3371ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.05x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 32 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 2655ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 96 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 33 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 4923ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 1.70x</sub> | — | 373 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 34 | [**DX API**](https://www.aiapipk.com/site/api.dxlingxiapi.top/)<br/><sub>`api.dxlingxiapi.top`</sub> | 🟢 1826ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.13x / Qwen 0.59x / Kimi 0.35x</sub> | — | 68 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 35 | [**词元1688**](https://www.aiapipk.com/site/ciyuan1688.ai/)<br/><sub>`ciyuan1688.ai`</sub> | 🟢 2213ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / Gemini 0.07x / GLM 1.01x</sub> | **疑似变弱（降智）**<br/><sub>83.3% · TTFT 4253ms · 63.1 tok/s</sub> | 81 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 4181ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.19x / Grok 0.07x / GLM 1.02x</sub> | — | 210 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 2569ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.06x / Gemini 0.03x</sub> | 🔑 已验 Key | 82 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 38 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 3645ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 374 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 2831ms | ¥6.68/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 2658ms | ¥6.68/$ (官网读取) | **0.44x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.44x / GPT 0.44x / Gemini 0.30x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 4050ms | ¥3.50/$ (官网读取) | **0.31x** `Grok 4.20`<br/><sub>DeepSeek 3.73x / Grok 0.31x / Qwen 3.37x</sub> | — | 914 | `newapi` · DeepSeek · Gemini · 国产模型 |
| 42 | [**loop AI**](https://www.aiapipk.com/site/vibeloop.cc/)<br/><sub>`vibeloop.cc`</sub> | 🟢 2006ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.06x / Gemini 0.21x</sub> | — | 63 | `sub2api` · OpenAI / GPT · 多模态 · Grok |
| 43 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 3551ms | ¥6.68/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.18x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 4958ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.05x / Gemini 0.12x</sub> | **抽测有异常**<br/><sub>94.4% · TTFT 41234ms · 2142.8 tok/s</sub> | 87 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 45 | [**555 AI API**](https://www.aiapipk.com/site/555aiapi.com/)<br/><sub>`555aiapi.com`</sub> | 🟢 1645ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / DeepSeek 0.22x</sub> | **疑似变弱（降智）**<br/><sub>100.0% · TTFT 4381ms · 50.7 tok/s</sub> | 40 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 46 | [**9527code**](https://www.aiapipk.com/site/9527code.com/)<br/><sub>`9527code.com`</sub> | 🟢 5424ms | ¥1.0/$ (简介标注) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.04x / Gemini 0.07x</sub> | — | 173 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 47 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 2916ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.12x</sub> | — | 91 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 48 | [**1key**](https://www.aiapipk.com/site/1key.my/)<br/><sub>`1key.my`</sub> | 🟢 1218ms | ¥1.0/$ (站长填报) | **0.15x** `智谱 GLM-5.3 / 5.4`<br/><sub>GLM 0.15x / Qwen 0.30x / Kimi 0.16x</sub> | 🔑 已验 Key | 27 | `newapi` · OpenAI / GPT · 国产模型 · Gemini |
| 49 | [**OtterAPI**](https://www.aiapipk.com/site/otterapi.top/)<br/><sub>`otterapi.top`</sub> | 🟢 2103ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.05x / Gemini 0.05x</sub> | — | 48 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**711EV API**](https://www.aiapipk.com/site/ai.711ev.com/)<br/><sub>`ai.711ev.com`</sub> | 🟢 2484ms | ¥1.0/$ (站长填报) | **0.05x** `GPT-6.3 Astra`<br/><sub>GPT 0.05x / GLM 0.41x / Kimi 0.39x</sub> | **专项疑点待复核**<br/><sub>72.2% · TTFT 2447ms · 139.1 tok/s</sub> | 60 | `newapi` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-15 19:32 UTC | [yomiapi.com](https://www.aiapipk.com/site/yomiapi.com/) | `全站` / `gpt-6-luna` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:32 UTC | [yomiapi.com](https://www.aiapipk.com/site/yomiapi.com/) | `全站` / `gpt-5.6-luna` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:32 UTC | [wowaiai.com](https://www.aiapipk.com/site/wowaiai.com/) | `【均衡之选】GPT Pro 200 (全模型 · 24H不降智)` | 倍率下调 | `0.15x` → `0.13x` (-13%) |
| 2026-12-15 19:32 UTC | [woofapi.com](https://www.aiapipk.com/site/woofapi.com/) | `全站` / `gemini-3.5-flash-lite` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:32 UTC | [tok2.cc](https://www.aiapipk.com/site/tok2.cc/) | `全站` / `gpt-6.3-astra` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-15 19:32 UTC | [thinkweft.com](https://www.aiapipk.com/site/thinkweft.com/) | `12` / `deepseek-v4.1-flash-1214` | 模型降价 | `$3/1M` → `$0.6/1M` (-80%) |
| 2026-12-15 19:32 UTC | [sicoding.ai](https://www.aiapipk.com/site/sicoding.ai/) | `Codex防封不降智分组` | 倍率下调 | `0.45x` → `0.35x` (-22%) |
| 2026-12-15 19:31 UTC | [ouraic.cn](https://www.aiapipk.com/site/ouraic.cn/) | `全站` / `gpt-6-luna` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:31 UTC | [ouraic.cn](https://www.aiapipk.com/site/ouraic.cn/) | `全站` / `gpt-5.6-luna` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:31 UTC | [mytk.lol](https://www.aiapipk.com/site/mytk.lol/) | `全站` / `gemini-3.6-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-15 19:31 UTC | [mytk.lol](https://www.aiapipk.com/site/mytk.lol/) | `全站` / `gemini-3.7-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-15 19:31 UTC | [liangxinapi.top](https://www.aiapipk.com/site/liangxinapi.top/) | `全站` / `\[0.13\]［ gcp］gemini-4-argon` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:31 UTC | [liangxinapi.top](https://www.aiapipk.com/site/liangxinapi.top/) | `全站` / `\[0.09\]\[aistudio\]gemini-4-neon` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:31 UTC | [liangxinapi.top](https://www.aiapipk.com/site/liangxinapi.top/) | `全站` / `\[0.09\]\[aistudio\]gemini-4-carbon` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:31 UTC | [liangxinapi.top](https://www.aiapipk.com/site/liangxinapi.top/) | `全站` / `\[0.09\]\[aistudio\]gemini-4-argon` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:31 UTC | [liangxinapi.top](https://www.aiapipk.com/site/liangxinapi.top/) | `全站` / `deepseek-v4.1-flash-expires-on-0910` | 模型下架 | `在线` → `已下架` |
| 2026-12-15 19:31 UTC | [laysoai.com](https://www.aiapipk.com/site/laysoai.com/) | `全站` / `deepseek-v4.1-flash-1214` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-15 19:31 UTC | [layso.ai](https://www.aiapipk.com/site/layso.ai/) | `全站` / `deepseek-v4.1-flash-1214` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-15 19:31 UTC | [lantapi.top](https://www.aiapipk.com/site/lantapi.top/) | `全站` / `gpt-6.1-terra` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-15 19:31 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `gpt-6.1-terra` | 模型下架 | `在线` → `已下架` |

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
