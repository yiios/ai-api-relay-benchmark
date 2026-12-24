# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--24-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-24 07:28 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **688** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **518** / 2 / 168 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **313** / 226 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **47 站 / 96 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **58 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 389 · 降价 358 · 上新 1656 · 下架 1286** | 覆盖 370 站 / 6137 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1580ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.02x / Gemini 0.05x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3022ms · 252.8 tok/s</sub> | 142 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |
| 2 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 2503ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4740ms · 45.7 tok/s</sub> | 120 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 3 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1472ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.01x / Gemini 0.10x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4614ms · 49.5 tok/s</sub> | 90 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 4 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 1991ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.18x / Gemini 0.25x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 11378ms · 86.0 tok/s</sub> | 79 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 5 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 1825ms | ¥6.68/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.20x / Gemini 0.20x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 2174ms · 101.5 tok/s</sub> | 52 | `custom` · Claude · OpenAI / GPT · Gemini |
| 6 | [**Tokenduo**](https://www.aiapipk.com/site/tokenduo.cn/)<br/><sub>`tokenduo.cn`</sub> | 🟢 5942ms | ¥1.0/$ (站长填报) | **0.69x** `DeepSeek V4.1 / V4 Pro`<br/><sub>DeepSeek 0.69x / GLM 2.02x / Qwen 1.35x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4140ms · 195.3 tok/s</sub> | 81 | `newapi` · DeepSeek · 国产模型 · 支持发票 |
| 7 | [**真API (ZhenAPI)**](https://www.aiapipk.com/site/zhenapi.ai/)<br/><sub>`zhenapi.ai`</sub> | 🟢 1362ms | ¥1.0/$ (站长填报) | **0.34x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.34x / GPT 0.07x / Gemini 0.16x</sub> | **近期抽测正常**<br/><sub>90.0% · TTFT 3093ms · 69.7 tok/s</sub> | 87 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 8 | [**吨吨Token**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 2455ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>93.3% · TTFT 7131ms · 52.9 tok/s</sub> | 192 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 9 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 2284ms | ¥7.0/$ (站长填报) | **0.01x** `GPT-6.3 Astra`<br/><sub>GPT 0.01x / Qwen 0.03x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3553ms · 208.5 tok/s</sub> | 38 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 10 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1253ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 287 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 11 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1391ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 12 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1458ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.30x</sub> | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1764ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **抽测有异常**<br/><sub>80.0% · TTFT 16532ms · 64.8 tok/s</sub> | 453 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 14 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1558ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 11.88x / GLM 1.82x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 15 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 1936ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | **抽测有异常**<br/><sub>75.0% · TTFT 3644ms · 188.0 tok/s</sub> | 783 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 16 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1578ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.39x / GLM 0.62x</sub> | — | 166 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 17 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2448ms | ¥1.50/$ (平台已核实) | **0.13x** `Grok 4.20`<br/><sub>Grok 0.13x / GLM 1.52x</sub> | **抽测有异常**<br/><sub>76.7% · TTFT 88365ms · 1237.5 tok/s</sub> | 945 | `newapi` · OpenAI / GPT · Grok · 国产模型 |
| 18 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1453ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | — | 289 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 19 | [**Nexrel**](https://www.aiapipk.com/site/api.nexrel.top/)<br/><sub>`api.nexrel.top`</sub> | 🟢 1651ms | ¥1.0/$ (站长填报) | **0.06x** `Gemini 4 Carbon`<br/><sub>Gemini 0.06x / DeepSeek 0.15x</sub> | — | 213 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 20 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1205ms | ¥3.33/$ (站长填报) | **0.30x** `Grok 4.20`<br/><sub>Grok 0.30x / GLM 3.36x</sub> | **抽测有异常**<br/><sub>76.7% · TTFT 88365ms · 1237.5 tok/s</sub> | 945 | `newapi` · Grok · 国产模型 · Gemini |
| 21 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1411ms | ¥2.0/$ (平台已核实) | **0.51x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.51x / DeepSeek 2.37x / GLM 4.05x</sub> | — | 119 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 22 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 1292ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.36x / GPT 0.52x / Gemini 0.17x</sub> | — | 279 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 23 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1297ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 0.20x</sub> | **服务异常**<br/><sub>33.3%</sub> | 279 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 24 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2239ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.06x / Gemini 0.13x</sub> | 🔑 已验 Key | 246 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 25 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1639ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 26 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 1657ms | ¥6.80/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.02x / Gemini 0.49x</sub> | — | 199 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 27 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1336ms | ¥1.0/$ (站长填报) | **0.07x** `GPT-6.3 Astra`<br/><sub>GPT 0.07x / Gemini 0.12x / DeepSeek 0.99x</sub> | **额外上下文注入**<br/><sub>75.0% · TTFT 40756ms · 76.6 tok/s</sub> | 157 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 28 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1519ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 159 | `newapi` · 国产模型 · 支持发票 · DeepSeek |
| 29 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2522ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 78 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 30 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1335ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.08x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 31 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1185ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 1.58x / GLM 1.01x</sub> | — | 483 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 32 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 2055ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.05x / Gemini 0.05x</sub> | 🔑 已验 Key | 130 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 33 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1340ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 104 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 34 | [**ThinkWeft**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1476ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 109 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 35 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1398ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 98 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 36 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1211ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.52x</sub> | — | 335 | `newapi` · 国产模型 · OpenAI / GPT · Claude |
| 37 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1621ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 2.95x / Grok 0.15x</sub> | — | 365 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 38 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1260ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1749ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 40 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1225ms | ¥1.0/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.04x / Gemini 0.12x</sub> | — | 98 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 41 | [**Openana**](https://www.aiapipk.com/site/openana.ccwu.cc/)<br/><sub>`openana.ccwu.cc`</sub> | 🟢 1564ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.09x</sub> | — | 94 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 42 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 1318ms | ¥6.69/$ (官网读取) | **0.44x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.44x / GPT 0.44x / Gemini 0.30x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1547ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | 🔑 已验 Key | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**万模夜总汇（Token-Fox）**](https://www.aiapipk.com/site/sub-fox.aiw520.com/)<br/><sub>`sub-fox.aiw520.com`</sub> | 🟢 1523ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.09x</sub> | **服务异常**<br/><sub>93.3% · TTFT 14351ms · 44.7 tok/s</sub> | 89 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 45 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1537ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.18x</sub> | — | 279 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 46 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1864ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 363 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 47 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1836ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.06x</sub> | 🔑 已验 Key | 98 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 48 | [**EMOAI**](https://www.aiapipk.com/site/emooo.cc/)<br/><sub>`emooo.cc`</sub> | 🟢 1975ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.13x / GPT <0.01x / Gemini 0.09x</sub> | — | 100 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 49 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 1849ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.04x / Gemini 0.07x</sub> | 🔑 已验 Key | 91 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 2098ms | ¥6.70/$ (简介标注) | **0.28x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.28x / GLM 2.03x / Kimi 1.00x</sub> | — | 236 | `newapi` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `claude-3-sonnet-20240229` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `claude-3-haiku-20240307` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `claude-3-7-sonnet-20250219-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `claude-3-7-sonnet-20250219` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `chatgpt-4o-latest` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `deepseek-v4-pro` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `deepseek-v4-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `glm-5.3-flashx` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `MiniMax-M3.1-Flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-24 07:28 UTC | [mnapi.com](https://www.aiapipk.com/site/mnapi.com/) | `全站` / `MiniMax-M4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-24 04:33 UTC | [viseapi.com](https://www.aiapipk.com/site/viseapi.com/) | `default` / `deepseek-v4.1-flash` | 模型涨价 | `$0.8/1M` → `$1.6/1M` (+100%) |
| 2026-12-24 04:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `gpt-6.1-sol` | 模型涨价 | `$0.007/1M` → `$0.014/1M` (+100%) |
| 2026-12-24 04:33 UTC | [routerra.ai](https://www.aiapipk.com/site/routerra.ai/) | `全站` / `deepseek-V4.1-flash-1214` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-24 04:33 UTC | [qinzhiai.com](https://www.aiapipk.com/site/qinzhiai.com/) | `全站` / `gpt-4.1-nano` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 04:33 UTC | [qinzhiai.com](https://www.aiapipk.com/site/qinzhiai.com/) | `全站` / `grok-imagine` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 04:33 UTC | [qinzhiai.com](https://www.aiapipk.com/site/qinzhiai.com/) | `全站` / `grok-4.7` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 04:33 UTC | [qinzhiai.com](https://www.aiapipk.com/site/qinzhiai.com/) | `全站` / `grok-4.6` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 04:33 UTC | [qinzhiai.com](https://www.aiapipk.com/site/qinzhiai.com/) | `全站` / `grok-4.5` | 模型下架 | `在线` → `已下架` |
| 2026-12-24 04:33 UTC | [qinzhiai.com](https://www.aiapipk.com/site/qinzhiai.com/) | `全站` / `claude-sonnet-4-5-20250929` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-24 04:33 UTC | [qinzhiai.com](https://www.aiapipk.com/site/qinzhiai.com/) | `全站` / `claude-opus-4-5-20251101` | 新模型上架 | `未上架` → `新上架` |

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
