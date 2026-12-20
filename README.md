# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--20-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-20 05:51 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **648** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **476** / 3 / 169 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **285** / 202 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **43 站 / 87 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 436 · 降价 297 · 上新 1313 · 下架 1201** | 覆盖 337 站 / 5643 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1551ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 26062ms · 77.7 tok/s</sub> | 453 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 2 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 4013ms | ¥1.50/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / Grok 0.35x / GLM 1.26x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3319ms · 103.7 tok/s</sub> | 981 | `newapi` · OpenAI / GPT · 国产模型 · 多模态 |
| 3 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1596ms | ¥3.33/$ (站长填报) | **0.50x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.50x / Grok 0.77x / GLM 2.79x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3319ms · 103.7 tok/s</sub> | 981 | `newapi` · 国产模型 · OpenAI / GPT · 多模态 |
| 4 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1806ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 0.53x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 25319ms · 331.1 tok/s</sub> | 268 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 5 | [**凌霄阁 API**](https://www.aiapipk.com/site/lxgcloud.com/)<br/><sub>`lxgcloud.com`</sub> | 🟢 2356ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.05x / GLM 0.15x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4715ms · 67.1 tok/s</sub> | 64 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 6 | [**源头 API**](https://www.aiapipk.com/site/yuantouapi.com/)<br/><sub>`yuantouapi.com`</sub> | 🟢 3920ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4069ms · 81.7 tok/s</sub> | 34 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 7 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 1670ms | ¥6.68/$ (站长填报) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.20x / Gemini 0.20x</sub> | **近期抽测正常**<br/><sub>94.4% · TTFT 1917ms · 101.8 tok/s</sub> | 50 | `custom` · Claude · OpenAI / GPT · Gemini |
| 8 | [**星门中转 AIXIM**](https://www.aiapipk.com/site/aixim.cc/)<br/><sub>`aixim.cc`</sub> | 🟢 1807ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3756ms · 69.9 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · DeepSeek |
| 9 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1473ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 293 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 10 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1407ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.30x</sub> | — | 431 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 11 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1365ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 1.70x / GLM 2.07x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 12 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 1989ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | — | 785 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 13 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1507ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.29x / GLM 0.31x</sub> | — | 161 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 14 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 2237ms | ¥2.0/$ (平台已核实) | **0.39x** `Gemini 4 Argon`<br/><sub>DeepSeek 2.38x / GLM 2.03x / Kimi 1.99x</sub> | — | 131 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 15 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 2062ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.12x</sub> | **额外上下文注入**<br/><sub>87.5% · TTFT 27581ms · 66.9 tok/s</sub> | 285 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 16 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 2089ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.05x / Gemini 0.05x</sub> | **额外上下文注入**<br/><sub>100.0% · TTFT 4178ms · 122.4 tok/s</sub> | 184 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 17 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 2583ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.36x / GPT 0.53x / Gemini 0.45x</sub> | — | 268 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 18 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 3204ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 79 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 19 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 3791ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 268 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 20 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1150ms | ¥0.50/$ (简介标注) | **0.15x** `Gemini 4 Carbon`<br/><sub>Gemini 0.15x / DeepSeek 0.27x / GLM 0.52x</sub> | — | 479 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 21 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1484ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.01x</sub> | — | 263 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 22 | [**ThinkWeft**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1291ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 107 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 23 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1773ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.08x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 24 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1351ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.19x / GLM 1.02x</sub> | — | 235 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 25 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1489ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 26 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1992ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 127 | `newapi` · 国产模型 · 支持发票 · Claude |
| 27 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 1901ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.09x</sub> | **抽测有异常**<br/><sub>83.3% · TTFT 4875ms · 40.0 tok/s</sub> | 116 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 28 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1396ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 96 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 29 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1705ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 2.99x / Grok 0.15x</sub> | — | 364 | `newapi` · OpenAI / GPT · 支持发票 · Claude |
| 30 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1314ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.47x</sub> | — | 268 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 31 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1542ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 334 | `newapi` · OpenAI / GPT · 多模态 · DeepSeek |
| 32 | [**拓元 AI**](https://www.aiapipk.com/site/tuoyuanai.cn/)<br/><sub>`tuoyuanai.cn`</sub> | 🟢 2092ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.03x / Gemini 0.10x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 33 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1818ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 361 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 34 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1646ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.06x / Gemini 0.03x</sub> | 🔑 已验 Key | 87 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 35 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1792ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 268 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 2600ms | ¥0.40/$ (简介标注) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.07x / Grok 0.03x</sub> | — | 244 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**蟹老板API**](https://www.aiapipk.com/site/xlbai.81ai.xyz/)<br/><sub>`xlbai.81ai.xyz`</sub> | 🟢 1613ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.03x</sub> | — | 76 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 38 | [**电子猫**](https://www.aiapipk.com/site/digitalcats.cc/)<br/><sub>`digitalcats.cc`</sub> | 🟢 1394ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.15x / Gemini 0.07x</sub> | **专项疑点待复核**<br/><sub>83.3% · TTFT 35993ms · 85.1 tok/s</sub> | 67 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 39 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 1870ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 82 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 40 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1911ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.12x</sub> | — | 91 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 41 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1867ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT 0.01x / Gemini 0.10x</sub> | **服务异常**<br/><sub>75.0% · TTFT 25711ms · 66.6 tok/s</sub> | 76 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 42 | [**施工ai**](https://www.aiapipk.com/site/shigong.xin/)<br/><sub>`shigong.xin`</sub> | 🟢 1965ms | ¥0.30/$ (站长填报) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT <0.01x / Gemini 0.03x</sub> | — | 76 | `sub2api` · Claude · OpenAI / GPT · 国产模型 |
| 43 | [**711EV-API**](https://www.aiapipk.com/site/ai.711ev.com/)<br/><sub>`ai.711ev.com`</sub> | 🟢 1397ms | ¥1.0/$ (站长填报) | **0.05x** `GPT-6.3 Astra`<br/><sub>GPT 0.05x / GLM 0.41x / Qwen 0.68x</sub> | **额外上下文注入**<br/><sub>72.2% · TTFT 32983ms · 135.6 tok/s</sub> | 58 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**NoMiss API**](https://www.aiapipk.com/site/nomissapi.com/)<br/><sub>`nomissapi.com`</sub> | 🟢 1424ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x / Gemini 0.09x</sub> | **签名校验异常**<br/><sub>87.5% · TTFT 6045ms · 113.2 tok/s</sub> | 61 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**9527code**](https://www.aiapipk.com/site/9527code.com/)<br/><sub>`9527code.com`</sub> | 🟢 3683ms | ¥1.0/$ (简介标注) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.04x / Gemini 0.07x</sub> | — | 218 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 46 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 2335ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.05x / Gemini 0.15x</sub> | **抽测有异常**<br/><sub>100.0% · TTFT 2872ms · 240.9 tok/s</sub> | 88 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 47 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 1896ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.18x / Gemini 0.25x</sub> | **额外上下文注入**<br/><sub>83.3% · TTFT 19580ms · 49.7 tok/s</sub> | 86 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**HZ AI**](https://www.aiapipk.com/site/hziai.cc/)<br/><sub>`hziai.cc`</sub> | 🟢 1363ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.04x / Gemini 0.13x</sub> | — | 52 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 49 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 2438ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 268 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1226ms | ¥6.75/$ (官网读取) | **0.60x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.60x / GPT 0.40x / Gemini 0.42x</sub> | — | 176 | `newapi` · Gemini · OpenAI / GPT · 国产模型 |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-20 04:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `deepseek-v4.1-flash` | 模型涨价 | `$0.003/1M` → `$0.004/1M` (+33%) |
| 2026-12-20 04:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `deepseek-v4.1-flash-1017` | 模型涨价 | `$0.003/1M` → `$0.004/1M` (+33%) |
| 2026-12-20 04:33 UTC | [shigong.xin](https://www.aiapipk.com/site/shigong.xin/) | `全站` / `claude-sonnet-4.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:33 UTC | [shigong.xin](https://www.aiapipk.com/site/shigong.xin/) | `全站` / `claude-opus-4.6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:33 UTC | [shigong.xin](https://www.aiapipk.com/site/shigong.xin/) | `全站` / `claude-opus-4.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:33 UTC | [shigong.xin](https://www.aiapipk.com/site/shigong.xin/) | `全站` / `claude-haiku-4.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [onehop.ai](https://www.aiapipk.com/site/onehop.ai/) | `minimax` / `minimax-m4` | 模型涨价 | `$0.24/1M` → `$0.4/1M` (+67%) |
| 2026-12-20 04:32 UTC | [mzhcloud.com](https://www.aiapipk.com/site/mzhcloud.com/) | `全站` / `gemini-4-helium` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `全站` / `qwen3.5-27b` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `全站` / `qwen3.7-max` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `全站` / `gpt-image-2-count` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `全站` / `gemini-4-argon-vertex-express-count` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [myapi-ai.com](https://www.aiapipk.com/site/myapi-ai.com/) | `全站` / `gemini-3.8-flash-aistudio-count` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [laomiaoai.com](https://www.aiapipk.com/site/laomiaoai.com/) | `全站` / `deepseek-v4.1-flash-1214-cyber` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `claude-sonnet-4.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `claude-opus-4.6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `claude-opus-4.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:32 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `claude-haiku-4.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-5.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-20 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `sora-2` | 新模型上架 | `未上架` → `新上架` |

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
