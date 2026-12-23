# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--23-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-23 06:23 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **677** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **503** / 6 / 168 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **307** / 217 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **45 站 / 86 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 440 · 降价 344 · 上新 1585 · 下架 1243** | 覆盖 361 站 / 6008 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1548ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 15955ms · 76.1 tok/s</sub> | 453 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 2 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 1849ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4831ms · 43.5 tok/s</sub> | 120 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 3 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 1877ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.18x / Gemini 0.25x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3261ms · 70.6 tok/s</sub> | 88 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 4 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1693ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6.3 Astra`<br/><sub>GPT 0.02x / Qwen 0.03x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4529ms · 123.9 tok/s</sub> | 38 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 5 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1457ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.02x / Gemini 0.05x</sub> | **近期抽测正常**<br/><sub>80.0% · TTFT 2738ms · 235.8 tok/s</sub> | 141 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |
| 6 | [**sendapi**](https://www.aiapipk.com/site/sendapi.top/)<br/><sub>`sendapi.top`</sub> | 🟢 2388ms | ¥1.0/$ (站长填报) | **<0.01x** `GPT-6.3 Astra`<br/><sub>GPT <0.01x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4382ms · 58.9 tok/s</sub> | 9 | `sub2api` · OpenAI / GPT · 按量计费 |
| 7 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1448ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.30x</sub> | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 8 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1513ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 1.79x / GLM 1.27x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 9 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 1942ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | — | 782 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 10 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1379ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.39x / GLM 0.43x</sub> | — | 165 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 11 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 2549ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 287 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 12 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 4596ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 13 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2836ms | ¥1.50/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / Grok 0.22x / Qwen 2.53x</sub> | **抽测有异常**<br/><sub>60.0% · TTFT 3433ms · 200.8 tok/s</sub> | 945 | `newapi` · OpenAI / GPT · Grok · 多模态 |
| 14 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1188ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | — | 289 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 15 | [**Nexrel**](https://www.aiapipk.com/site/api.nexrel.top/)<br/><sub>`api.nexrel.top`</sub> | 🟢 1413ms | ¥1.0/$ (站长填报) | **0.06x** `Gemini 4 Carbon`<br/><sub>Gemini 0.06x / DeepSeek 0.10x</sub> | — | 206 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 16 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1229ms | ¥2.0/$ (平台已核实) | **0.51x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.51x / DeepSeek 2.43x / GLM 2.81x</sub> | — | 119 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 17 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1284ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 0.52x</sub> | **抽测有异常**<br/><sub>60.0% · TTFT 3400ms · 49.6 tok/s</sub> | 278 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 18 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1340ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.05x / Gemini 0.05x</sub> | 🔑 已验 Key | 173 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 19 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1274ms | ¥3.33/$ (站长填报) | **0.50x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.50x / Grok 0.50x / Qwen 5.61x</sub> | **抽测有异常**<br/><sub>60.0% · TTFT 3433ms · 200.8 tok/s</sub> | 945 | `newapi` · OpenAI / GPT · Grok · 多模态 |
| 20 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 1663ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.36x / GPT 0.52x / Gemini 0.45x</sub> | — | 278 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 21 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1763ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 278 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 22 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2064ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 78 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 23 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1291ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 159 | `newapi` · 国产模型 · 支持发票 · Claude |
| 24 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 2364ms | ¥6.80/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.02x / Gemini 0.49x</sub> | — | 195 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 25 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1263ms | ¥1.0/$ (站长填报) | **0.21x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.21x / GPT 0.07x / Gemini 0.12x</sub> | **样本不足**<br/><sub>80.0% · TTFT 207977ms · 12201.7 tok/s</sub> | 137 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 26 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1215ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.02x / Gemini 0.04x</sub> | — | 278 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 27 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1105ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 0.27x / GLM 0.70x</sub> | — | 486 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 28 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1327ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Grok |
| 29 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1463ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 2.32x / Grok 0.15x</sub> | — | 366 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 30 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1736ms | ¥0.40/$ (简介标注) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.08x / Grok 0.03x</sub> | — | 249 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**EMOAI**](https://www.aiapipk.com/site/emooo.cc/)<br/><sub>`emooo.cc`</sub> | 🟢 1256ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.13x / GPT <0.01x / Gemini 0.09x</sub> | — | 99 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 32 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1204ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 334 | `newapi` · Gemini · 国产模型 · OpenAI / GPT |
| 33 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1618ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 104 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 34 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1472ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.19x / Grok 0.07x / GLM 1.41x</sub> | — | 243 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 35 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1335ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.47x</sub> | — | 278 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 36 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1247ms | ¥1.0/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.04x / Gemini 0.12x</sub> | — | 96 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 37 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1379ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 278 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**Openana**](https://www.aiapipk.com/site/openana.ccwu.cc/)<br/><sub>`openana.ccwu.cc`</sub> | 🟢 1585ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.09x</sub> | — | 94 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 39 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1825ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 363 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**蟹老板API**](https://www.aiapipk.com/site/xlbai.81ai.xyz/)<br/><sub>`xlbai.81ai.xyz`</sub> | 🟢 1242ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.03x</sub> | — | 78 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 41 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1795ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 278 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**拓元 AI**](https://www.aiapipk.com/site/tuoyuanai.cn/)<br/><sub>`tuoyuanai.cn`</sub> | 🟢 2364ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.03x / Gemini 0.10x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 2709ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.08x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 44 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 2253ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 98 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 45 | [**ThinkWeft**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 2281ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 103 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**321AI**](https://www.aiapipk.com/site/321ai.cc/)<br/><sub>`321ai.cc`</sub> | 🟢 2696ms | ¥6.71/$ (官网读取) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.34x / Gemini 0.41x</sub> | — | 200 | `newapi` · 免费额度 · Gemini · OpenAI / GPT |
| 47 | [**真API (ZhenAPI)**](https://www.aiapipk.com/site/zhenapi.ai/)<br/><sub>`zhenapi.ai`</sub> | 🟢 1298ms | ¥1.0/$ (站长填报) | **0.34x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.34x / GPT 0.07x / Gemini 0.16x</sub> | **抽测有异常**<br/><sub>80.0% · TTFT 3894ms · 64.7 tok/s</sub> | 87 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 48 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1862ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.01x / Gemini 0.10x</sub> | **额外上下文注入**<br/><sub>100.0% · TTFT 3978ms · 39.6 tok/s</sub> | 87 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 49 | [**711EV-API**](https://www.aiapipk.com/site/ai.711ev.com/)<br/><sub>`ai.711ev.com`</sub> | 🟢 1214ms | ¥1.0/$ (站长填报) | **0.05x** `GPT-6.3 Astra`<br/><sub>GPT 0.05x / DeepSeek 0.22x / GLM 0.56x</sub> | **抽测有异常**<br/><sub>72.2% · TTFT 2449ms · 108.1 tok/s</sub> | 60 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1645ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.35x / Grok 0.03x</sub> | **专项疑点待复核**<br/><sub>60.0% · TTFT 4520ms · 38.3 tok/s</sub> | 78 | `newapi` · 支持发票 · Claude · OpenAI / GPT |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-23 04:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `glm-5.1` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-23 04:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `glm-5-turbo` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-23 04:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `glm-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-23 04:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `glm-4.7` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-23 04:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `glm-4.5-air` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-23 04:33 UTC | [viseapi.com](https://www.aiapipk.com/site/viseapi.com/) | `default` / `deepseek-v4.1-flash` | 模型涨价 | `$0.8/1M` → `$1.6/1M` (+100%) |
| 2026-12-23 04:33 UTC | [sub2api.wishtoapp.com](https://www.aiapipk.com/site/sub2api.wishtoapp.com/) | `全站` / `kimi-k3.2-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-23 04:32 UTC | [qfgapi.com](https://www.aiapipk.com/site/qfgapi.com/) | `全站` / `gpt-image-2.6` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [qfgapi.com](https://www.aiapipk.com/site/qfgapi.com/) | `全站` / `gpt-image-2.5-sunburst` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [qfgapi.com](https://www.aiapipk.com/site/qfgapi.com/) | `全站` / `gpt-image-2.5-flare` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [qfgapi.com](https://www.aiapipk.com/site/qfgapi.com/) | `全站` / `gpt-image-2.5` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [qfgapi.com](https://www.aiapipk.com/site/qfgapi.com/) | `全站` / `gpt-image-2` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `glm-5.3-flashx` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [nova.vcrauo.com](https://www.aiapipk.com/site/nova.vcrauo.com/) | `全站` / `claude-sonnet-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-23 04:32 UTC | [nova.vcrauo.com](https://www.aiapipk.com/site/nova.vcrauo.com/) | `全站` / `claude-opus-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-23 04:32 UTC | [neonfluxai.com](https://www.aiapipk.com/site/neonfluxai.com/) | `全站` / `astorias/kimi-k3.1-pro-uncensored` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [neonfluxai.com](https://www.aiapipk.com/site/neonfluxai.com/) | `全站` / `TEE/kimi-k3.1-pro-uncensored` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [neonfluxai.com](https://www.aiapipk.com/site/neonfluxai.com/) | `全站` / `TEE/glm-5.3-uncensored` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [neonfluxai.com](https://www.aiapipk.com/site/neonfluxai.com/) | `全站` / `TEE/deepseek-v4.1-flash-1214-uncensored` | 模型下架 | `在线` → `已下架` |
| 2026-12-23 04:32 UTC | [neonfluxai.com](https://www.aiapipk.com/site/neonfluxai.com/) | `全站` / `GLM-4.6-Derestricted-v5` | 模型下架 | `在线` → `已下架` |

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
