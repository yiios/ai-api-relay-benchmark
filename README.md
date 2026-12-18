# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--18-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-18 06:34 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **617** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **434** / 11 / 172 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **268** / 188 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **39 站 / 68 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 385 · 降价 272 · 上新 1707 · 下架 1064** | 覆盖 314 站 / 5330 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 2625ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 40531ms · 56.2 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 2 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 1794ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 5197ms · 46.5 tok/s</sub> | 109 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 3 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 2242ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6.3 Astra`<br/><sub>GPT 0.02x / GLM 0.03x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3506ms · 248.6 tok/s</sub> | 37 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 4 | [**ShineO OpenAPI**](https://www.aiapipk.com/site/openapi.shineo.app/)<br/><sub>`openapi.shineo.app`</sub> | 🟢 1889ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 5626ms · 61.1 tok/s</sub> | 27 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 5 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1231ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 292 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 6 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1489ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 7 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1629ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.30x</sub> | — | 431 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 8 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1779ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 1.53x / GLM 1.52x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 9 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2416ms | ¥1.50/$ (平台已核实) | **0.13x** `Grok 4.20`<br/><sub>DeepSeek 1.60x / Grok 0.13x / GLM 1.27x</sub> | — | 914 | `newapi` · OpenAI / GPT · Gemini · 多模态 |
| 10 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2676ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | — | 788 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 11 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1319ms | ¥2.0/$ (平台已核实) | **0.18x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.18x / DeepSeek 2.37x / GLM 3.38x</sub> | — | 143 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 12 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 2207ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.29x / GLM 0.52x</sub> | — | 162 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1323ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 14 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1298ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 0.52x</sub> | **抽测有异常**<br/><sub>25.0% · TTFT 3387ms · 49.9 tok/s</sub> | 279 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 15 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2134ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 83 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 16 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 2740ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.05x / Gemini 0.05x</sub> | **专项疑点待复核**<br/><sub>100.0% · TTFT 4506ms · 49.8 tok/s</sub> | 167 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 17 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1510ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 124 | `newapi` · 国产模型 · 支持发票 · OpenAI / GPT |
| 18 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1542ms | ¥0.40/$ (简介标注) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.07x / Grok 0.03x</sub> | — | 244 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 19 | [**ThinkWeft 织思**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1329ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 106 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 20 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1428ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.06x</sub> | 🔑 已验 Key | 104 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 21 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1611ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 22 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1407ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 355 | `newapi` · 国产模型 · 多模态 · OpenAI / GPT |
| 23 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1764ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 2.98x</sub> | — | 362 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 24 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1299ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.47x</sub> | — | 279 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 25 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1484ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.01x / Gemini 0.10x</sub> | **样本不足**<br/><sub>100.0% · TTFT 2148ms · 77.9 tok/s</sub> | 90 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 26 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 1732ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 99 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 27 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1867ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 96 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 28 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 2532ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.05x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 29 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1626ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 30 | [**蟹老板API**](https://www.aiapipk.com/site/xlbai.81ai.xyz/)<br/><sub>`xlbai.81ai.xyz`</sub> | 🟢 1330ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.06x / Gemini 0.05x</sub> | — | 75 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 31 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2558ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.01x</sub> | — | 263 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 32 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 2521ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 0.13x / GLM 0.84x</sub> | — | 467 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 33 | [**电子猫**](https://www.aiapipk.com/site/digitalcats.cc/)<br/><sub>`digitalcats.cc`</sub> | 🟢 1294ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.15x / Gemini 0.07x</sub> | **专项疑点待复核**<br/><sub>75.0% · TTFT 33535ms · 88.8 tok/s</sub> | 66 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 34 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1889ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.06x / Gemini 0.03x</sub> | 🔑 已验 Key | 82 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 35 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1485ms | ¥6.75/$ (官网读取) | **0.60x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.60x / GPT 0.40x / Gemini 0.42x</sub> | — | 205 | `newapi` · OpenAI / GPT · 国产模型 · Gemini |
| 36 | [**711EV API**](https://www.aiapipk.com/site/ai.711ev.com/)<br/><sub>`ai.711ev.com`</sub> | 🟢 1258ms | ¥1.0/$ (站长填报) | **0.05x** `GPT-6.3 Astra`<br/><sub>GPT 0.05x / GLM 0.68x / Kimi 0.39x</sub> | **样本不足**<br/><sub>83.3% · TTFT 24514ms · 2564.7 tok/s</sub> | 60 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**拓元 AI**](https://www.aiapipk.com/site/tuoyuanai.cn/)<br/><sub>`tuoyuanai.cn`</sub> | 🟢 2689ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.03x / Gemini 0.10x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 2536ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.19x / Grok 0.07x / GLM 1.04x</sub> | — | 241 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 2231ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 279 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**DX API**](https://www.aiapipk.com/site/api.dxlingxiapi.top/)<br/><sub>`api.dxlingxiapi.top`</sub> | 🟢 1558ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.13x / Qwen 0.59x / Kimi 0.35x</sub> | — | 68 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**9527code**](https://www.aiapipk.com/site/9527code.com/)<br/><sub>`9527code.com`</sub> | 🟢 3106ms | ¥1.0/$ (简介标注) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.04x / Gemini 0.07x</sub> | — | 216 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 42 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 2074ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.12x</sub> | — | 91 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 43 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2110ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.35x / Grok 0.03x</sub> | **专项疑点待复核**<br/><sub>100.0% · TTFT 5139ms · 38.3 tok/s</sub> | 83 | `newapi` · 支持发票 · OpenAI / GPT · DeepSeek |
| 44 | [**施工ai**](https://www.aiapipk.com/site/shigong.xin/)<br/><sub>`shigong.xin`</sub> | 🟢 2574ms | ¥0.30/$ (站长填报) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT <0.01x / Gemini 0.03x</sub> | — | 89 | `sub2api` · Claude · OpenAI / GPT · 国产模型 |
| 45 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 2123ms | ¥3.50/$ (官网读取) | **0.52x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.52x / Grok 0.31x</sub> | — | 914 | `newapi` · Claude · 国产模型 · OpenAI / GPT |
| 46 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 1632ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.06x / Gemini 0.06x</sub> | 🔑 已验 Key | 58 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 47 | [**loop AI**](https://www.aiapipk.com/site/vibeloop.cc/)<br/><sub>`vibeloop.cc`</sub> | 🟢 1481ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.06x / Gemini 0.21x</sub> | — | 60 | `sub2api` · OpenAI / GPT · 多模态 · Grok |
| 48 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 2814ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 360 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 2513ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.05x / Gemini 0.12x</sub> | **服务异常**<br/><sub>73.3% · TTFT 40473ms · 1322.0 tok/s</sub> | 87 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 50 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1621ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.01x / Gemini 0.04x</sub> | **服务异常**<br/><sub>80.0% · TTFT 3402ms · 96.8 tok/s</sub> | 55 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-18 05:53 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `GPT Pro 500 机房专供` | 倍率下调 | `0.25x` → `0.2x` (-20%) |
| 2026-12-18 05:53 UTC | [openapi.shineo.app](https://www.aiapipk.com/site/openapi.shineo.app/) | `\[强力推荐\] 6.3Astra 限时专享` | 倍率下调 | `0.07x` → `0.06x` (-14%) |
| 2026-12-18 03:28 UTC | [91token.com](https://www.aiapipk.com/site/91token.com/) | `全站` / `glm-5.3-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 03:28 UTC | [91token.com](https://www.aiapipk.com/site/91token.com/) | `全站` / `deepseek-v4-pro` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 03:28 UTC | [91token.com](https://www.aiapipk.com/site/91token.com/) | `全站` / `glm-5.4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 03:28 UTC | [91token.com](https://www.aiapipk.com/site/91token.com/) | `全站` / `glm-5.3-flashx` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 01:31 UTC | [itkk.lol](https://www.aiapipk.com/site/itkk.lol/) | `全站` / `as/gemini-3.6-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 01:31 UTC | [itkk.lol](https://www.aiapipk.com/site/itkk.lol/) | `全站` / `kimi-k2.8` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 01:31 UTC | [itkk.lol](https://www.aiapipk.com/site/itkk.lol/) | `全站` / `kimi-k2.7-code-highspeed` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 01:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-5-all-c` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 01:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `o3-mini` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 01:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-5.1-chat-latest` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 01:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-image-2-all` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 01:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-5-codex` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-18 01:30 UTC | [apiniuma.com](https://www.aiapipk.com/site/apiniuma.com/) | `MJ-2` | 倍率上调 | `0.1471x` → `0.294x` (+100%) |
| 2026-12-18 01:30 UTC | [api.yisama.asia](https://www.aiapipk.com/site/api.yisama.asia/) | `全站` / `gpt-image-2.6-flare` | 模型下架 | `在线` → `已下架` |
| 2026-12-18 01:30 UTC | [airouter.mxyhi.com](https://www.aiapipk.com/site/airouter.mxyhi.com/) | `claude` | 倍率下调 | `0.019x` → `0.014x` (-26%) |
| 2026-12-17 22:32 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `gpt-5.6-luna` | 模型涨价 | `$0.001/1M` → `$0.002/1M` (+100%) |
| 2026-12-17 22:32 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `gpt-6.1-terra` | 模型涨价 | `$0.007/1M` → `$0.012/1M` (+71%) |
| 2026-12-17 22:32 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `deepseek-v4-flash-0731` | 模型下架 | `在线` → `已下架` |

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
