# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--21-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-21 04:33 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **662** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **488** / 8 / 166 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **293** / 205 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **42 站 / 83 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 422 · 降价 292 · 上新 1323 · 下架 1182** | 覆盖 345 站 / 5708 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1364ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 38210ms · 82.6 tok/s</sub> | 453 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 2 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1238ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.05x / Gemini 0.05x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 5282ms · 49.6 tok/s</sub> | 196 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 3 | [**百川汇智API**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 1335ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.04x / Gemini 0.04x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4194ms · 69.4 tok/s</sub> | 46 | `newapi` · 支持发票 · 国产模型 · Claude |
| 4 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 1660ms | ¥6.68/$ (站长填报) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.20x / Gemini 0.20x</sub> | **近期抽测正常**<br/><sub>94.4% · TTFT 1575ms · 101.7 tok/s</sub> | 50 | `custom` · Claude · OpenAI / GPT · Gemini |
| 5 | [**91Token**](https://www.aiapipk.com/site/91token.com/)<br/><sub>`91token.com`</sub> | 🟢 3352ms | ¥1.0/$ (站长填报) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.19x / DeepSeek 0.08x</sub> | **近期抽测正常**<br/><sub>91.7% · TTFT 3594ms · 130.1 tok/s</sub> | 80 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 6 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 1370ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4542ms · 60.0 tok/s</sub> | 108 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 7 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 1315ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.18x / Gemini 0.25x</sub> | **近期抽测正常**<br/><sub>83.3% · TTFT 6077ms · 49.9 tok/s</sub> | 85 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 8 | [**sendapi**](https://www.aiapipk.com/site/sendapi.top/)<br/><sub>`sendapi.top`</sub> | 🟢 1255ms | ¥1.0/$ (站长填报) | **<0.01x** `GPT-6.3 Astra`<br/><sub>GPT <0.01x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 2257ms · 64.0 tok/s</sub> | 9 | `sub2api` · OpenAI / GPT · 按量计费 |
| 9 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1424ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 301 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 10 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1582ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.30x</sub> | — | 431 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 11 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1514ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 1.53x / GLM 0.91x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 12 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 2304ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 13 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2065ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | — | 785 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 14 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 2373ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.29x / GLM 0.31x</sub> | — | 161 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 15 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1241ms | ¥2.0/$ (平台已核实) | **0.39x** `Gemini 4 Argon`<br/><sub>DeepSeek 2.38x / GLM 2.03x / Kimi 1.99x</sub> | — | 128 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 16 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1287ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.12x</sub> | **额外上下文注入**<br/><sub>87.5% · TTFT 44289ms · 1684.8 tok/s</sub> | 285 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 17 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1311ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 274 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 18 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1280ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 0.53x</sub> | **抽测有异常**<br/><sub>100.0% · TTFT 2941ms · 190.7 tok/s</sub> | 274 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 19 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 1571ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.36x / GPT 0.53x / Gemini 0.45x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 20 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1326ms | ¥3.33/$ (站长填报) | **0.50x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.50x / DeepSeek 0.62x / Grok 0.30x</sub> | **抽测有异常**<br/><sub>91.7% · TTFT 2663ms · 123.7 tok/s</sub> | 942 | `newapi` · 多模态 · 国产模型 · Gemini |
| 21 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 1963ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 86 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 22 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2641ms | ¥1.50/$ (平台已核实) | **1.55x** `智谱 GLM-5.3 / 5.4`<br/><sub>Claude 0.22x / Grok 0.31x / GLM 1.55x</sub> | **抽测有异常**<br/><sub>91.7% · TTFT 2663ms · 123.7 tok/s</sub> | 942 | `newapi` · OpenAI / GPT · DeepSeek · 国产模型 |
| 23 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 1807ms | ¥6.80/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.02x / Gemini 0.49x</sub> | — | 167 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 24 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1283ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 127 | `newapi` · 国产模型 · 支持发票 · Grok |
| 25 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1339ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.08x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 26 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1321ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.01x</sub> | — | 263 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 27 | [**ThinkWeft**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1303ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 105 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 28 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1543ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 29 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1693ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 0.09x / Qwen 0.84x</sub> | — | 479 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 30 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 1939ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.09x</sub> | **抽测有异常**<br/><sub>83.3% · TTFT 4178ms · 49.2 tok/s</sub> | 116 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 31 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1210ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 332 | `newapi` · OpenAI / GPT · 国产模型 · Gemini |
| 32 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1761ms | ¥0.40/$ (简介标注) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.22x / Grok 0.03x</sub> | — | 245 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 33 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1572ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.19x / Grok 0.07x / GLM 1.02x</sub> | — | 240 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 34 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1519ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.06x</sub> | 🔑 已验 Key | 98 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 35 | [**拓元 AI**](https://www.aiapipk.com/site/tuoyuanai.cn/)<br/><sub>`tuoyuanai.cn`</sub> | 🟢 1886ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.03x / Gemini 0.10x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1392ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.47x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 37 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1471ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 274 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**Openana**](https://www.aiapipk.com/site/openana.ccwu.cc/)<br/><sub>`openana.ccwu.cc`</sub> | 🟢 1642ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.09x</sub> | — | 94 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 39 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 2031ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 2.96x / Grok 0.15x</sub> | — | 366 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 40 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1496ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 274 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1883ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 361 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1638ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 274 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**蟹老板API**](https://www.aiapipk.com/site/xlbai.81ai.xyz/)<br/><sub>`xlbai.81ai.xyz`</sub> | 🟢 1281ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.03x</sub> | — | 76 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 44 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 1533ms | ¥6.69/$ (官网读取) | **0.44x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.44x / GPT 0.44x / Gemini 0.30x</sub> | — | 274 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**321AI**](https://www.aiapipk.com/site/321ai.cc/)<br/><sub>`321ai.cc`</sub> | 🟢 1715ms | ¥6.71/$ (官网读取) | **0.38x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.38x / GPT 0.06x / Gemini 0.33x</sub> | — | 200 | `newapi` · 免费额度 · Grok · OpenAI / GPT |
| 46 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 2069ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 96 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 47 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1706ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.35x / Grok 0.03x</sub> | **额外上下文注入**<br/><sub>66.7% · TTFT 7134ms · 42.0 tok/s</sub> | 86 | `newapi` · 支持发票 · OpenAI / GPT · 多模态 |
| 48 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 1581ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 76 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 49 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 2019ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.06x / Gemini 0.03x</sub> | 🔑 已验 Key | 87 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 50 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 2054ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.05x / Gemini 0.15x</sub> | **服务异常**<br/><sub>88.9% · TTFT 44918ms · 2361.0 tok/s</sub> | 88 | `sub2api` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-21 04:33 UTC | [xlbai.81ai.xyz](https://www.aiapipk.com/site/xlbai.81ai.xyz/) | `Kimi【官Key】` | 倍率下调 | `0.54x` → `0.39x` (-28%) |
| 2026-12-21 04:33 UTC | [viseapi.com](https://www.aiapipk.com/site/viseapi.com/) | `default` / `deepseek-v4.1-flash` | 模型涨价 | `$0.8/1M` → `$1.6/1M` (+100%) |
| 2026-12-21 04:32 UTC | [shigong.xin](https://www.aiapipk.com/site/shigong.xin/) | `全站` / `claude-sonnet-4-5-20250929` | 模型下架 | `在线` → `已下架` |
| 2026-12-21 04:31 UTC | [kedaya.ai](https://www.aiapipk.com/site/kedaya.ai/) | `全站` / `claude-sonnet-4-5-20250929` | 模型下架 | `在线` → `已下架` |
| 2026-12-21 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `o3-mini-high-all` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-21 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-image-1-all` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-21 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-6-luna` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-21 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-5.2-chat-latest` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-21 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `o3-2025-04-16` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-21 04:30 UTC | [arcaiapi.com](https://www.aiapipk.com/site/arcaiapi.com/) | `深度求索｜DeepSeek 自部署无甲` / `deepseek-v4.1-flash-1214-abliterated` | 模型降价 | `$2.145/1M` → `$1.56/1M` (-27%) |
| 2026-12-21 04:30 UTC | [api.yisama.asia](https://www.aiapipk.com/site/api.yisama.asia/) | `全站` / `gpt-image-2.6-web` | 模型下架 | `在线` → `已下架` |
| 2026-12-21 04:30 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `全站` / `gemini-4-neon-tools` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-21 04:30 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `全站` / `gemini-4-helium-tools` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-21 04:30 UTC | [api.squarefaceicon.org](https://www.aiapipk.com/site/api.squarefaceicon.org/) | `全站` / `gemini-4-carbon-tools` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-21 04:30 UTC | [api.goodapi.click](https://www.aiapipk.com/site/api.goodapi.click/) | `全站` / `gemini-3.6-flash-按次` | 模型下架 | `在线` → `已下架` |
| 2026-12-21 04:30 UTC | [api.goodapi.click](https://www.aiapipk.com/site/api.goodapi.click/) | `全站` / `gemini-3.5-flash-lite-按次` | 模型下架 | `在线` → `已下架` |
| 2026-12-21 04:30 UTC | [api.goodapi.click](https://www.aiapipk.com/site/api.goodapi.click/) | `全站` / `gemini-3.1-pro-preview-按次` | 模型下架 | `在线` → `已下架` |
| 2026-12-21 04:30 UTC | [api.goodapi.click](https://www.aiapipk.com/site/api.goodapi.click/) | `全站` / `gemini-3.1-flash-lite-按次` | 模型下架 | `在线` → `已下架` |
| 2026-12-21 04:30 UTC | [api.goodapi.click](https://www.aiapipk.com/site/api.goodapi.click/) | `全站` / `gemini-3-flash-preview-按次` | 模型下架 | `在线` → `已下架` |
| 2026-12-21 01:32 UTC | [shigong.xin](https://www.aiapipk.com/site/shigong.xin/) | `全站` / `gpt-6` | 新模型上架 | `未上架` → `新上架` |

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
