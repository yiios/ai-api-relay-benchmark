# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--22-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-22 07:34 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **669** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **497** / 4 / 168 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **299** / 211 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **43 站 / 82 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **56 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 419 · 降价 307 · 上新 1396 · 下架 1186** | 覆盖 353 站 / 5824 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 2983ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 20058ms · 75.5 tok/s</sub> | 453 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 2 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 2377ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.05x / Gemini 0.05x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4977ms · 70.8 tok/s</sub> | 184 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 3 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 1666ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4765ms · 35.3 tok/s</sub> | 118 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 4 | [**Unode**](https://www.aiapipk.com/site/unodetech.xyz/)<br/><sub>`unodetech.xyz`</sub> | 🟢 1491ms | ¥6.70/$ (站长填报) | **1.00x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 1.00x / GPT 1.00x / Gemini 1.00x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 2768ms · 77.4 tok/s</sub> | 137 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 5 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1422ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.02x / Gemini 0.05x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 5645ms · 246.5 tok/s</sub> | 57 | `newapi` · DeepSeek · 国产模型 · Claude |
| 6 | [**Opens智算**](https://www.aiapipk.com/site/api.opens.chat/)<br/><sub>`api.opens.chat`</sub> | 🟢 1251ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 6916ms · 70.2 tok/s</sub> | 52 | `sub2api` · 免费额度 · OpenAI / GPT · Grok |
| 7 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 2187ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6.3 Astra`<br/><sub>GPT 0.02x / GLM 0.03x / Qwen 0.03x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 2851ms · 249.8 tok/s</sub> | 42 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 8 | [**711EV-API**](https://www.aiapipk.com/site/ai.711ev.com/)<br/><sub>`ai.711ev.com`</sub> | 🟢 1399ms | ¥1.0/$ (站长填报) | **0.05x** `GPT-6.3 Astra`<br/><sub>GPT 0.05x / DeepSeek 0.22x / GLM 0.41x</sub> | **近期抽测正常**<br/><sub>94.4% · TTFT 3343ms · 107.3 tok/s</sub> | 57 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 9 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 1646ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.18x / Gemini 0.25x</sub> | **近期抽测正常**<br/><sub>83.3% · TTFT 4785ms · 49.6 tok/s</sub> | 88 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 10 | [**创想ai**](https://www.aiapipk.com/site/vapi.chuangxiangai.asia/)<br/><sub>`vapi.chuangxiangai.asia`</sub> | 🟢 1317ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3383ms · 48.2 tok/s</sub> | 195 | `sub2api` · Claude · OpenAI / GPT · 国产模型 |
| 11 | [**sendapi**](https://www.aiapipk.com/site/sendapi.top/)<br/><sub>`sendapi.top`</sub> | 🟢 1259ms | ¥1.0/$ (站长填报) | **<0.01x** `GPT-6.3 Astra`<br/><sub>GPT <0.01x</sub> | **近期抽测正常**<br/><sub>92.9% · TTFT 2809ms · 62.1 tok/s</sub> | 9 | `sub2api` · OpenAI / GPT · 按量计费 |
| 12 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1411ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.30x</sub> | — | 431 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 1981ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | — | 782 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 14 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 2256ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.07x / Gemini 0.03x</sub> | — | 292 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 15 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 2399ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.3 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 16 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1963ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 2.10x / GLM 0.91x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 17 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1574ms | ¥1.0/$ (平台已核实) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / DeepSeek 0.39x / GLM 0.31x</sub> | — | 165 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 18 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2577ms | ¥1.50/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / DeepSeek 0.28x / Grok 0.13x</sub> | **抽测有异常**<br/><sub>83.3% · TTFT 3304ms · 115.1 tok/s</sub> | 945 | `newapi` · OpenAI / GPT · 国产模型 · DeepSeek |
| 19 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1247ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | — | 284 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 20 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1478ms | ¥2.0/$ (平台已核实) | **0.39x** `Gemini 4 Argon`<br/><sub>DeepSeek 2.39x / GLM 2.03x / Kimi 1.99x</sub> | — | 115 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 21 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1304ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 22 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1435ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 0.53x</sub> | **额外上下文注入**<br/><sub>66.7% · TTFT 27889ms · 302.8 tok/s</sub> | 277 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 23 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1271ms | ¥3.33/$ (站长填报) | **0.50x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.50x / DeepSeek 0.62x / Grok 0.30x</sub> | **抽测有异常**<br/><sub>83.3% · TTFT 3304ms · 115.1 tok/s</sub> | 945 | `newapi` · 国产模型 · DeepSeek · Grok |
| 24 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 1626ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.36x / GPT 0.53x / Gemini 0.45x</sub> | — | 277 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 25 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2101ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 84 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 26 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 2415ms | ¥1.0/$ (站长填报) | **0.21x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.21x / GPT 0.07x / Gemini 0.11x</sub> | **额外上下文注入**<br/><sub>79.2% · TTFT 65951ms · 418.7 tok/s</sub> | 251 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 27 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1279ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 153 | `newapi` · 国产模型 · 支持发票 · DeepSeek |
| 28 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 1667ms | ¥6.80/$ (站长填报) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.02x / Gemini 0.49x</sub> | — | 172 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 29 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1319ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 0.27x / GLM 0.52x</sub> | — | 465 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 30 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1628ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.08x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 31 | [**ThinkWeft**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1323ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 107 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1278ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 98 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 33 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1623ms | ¥0.40/$ (简介标注) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / DeepSeek 0.07x / Grok 0.03x</sub> | — | 249 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 34 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1264ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.06x</sub> | 🔑 已验 Key | 100 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 35 | [**EMOAI**](https://www.aiapipk.com/site/emooo.cc/)<br/><sub>`emooo.cc`</sub> | 🟢 1285ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.13x / GPT <0.01x / Gemini 0.09x</sub> | — | 98 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 36 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1516ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.19x / Grok 0.07x / GLM 1.02x</sub> | — | 242 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1302ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 334 | `newapi` · Claude · 国产模型 · Gemini |
| 38 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1715ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 2.96x / Grok 0.15x</sub> | — | 365 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 39 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1283ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1282ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.47x</sub> | — | 277 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 41 | [**拓元 AI**](https://www.aiapipk.com/site/tuoyuanai.cn/)<br/><sub>`tuoyuanai.cn`</sub> | 🟢 1906ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.03x / Gemini 0.10x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1634ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.06x / Gemini 0.03x</sub> | 🔑 已验 Key | 95 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 43 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1940ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 44 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1276ms | ¥1.0/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.25x / GPT 0.04x / Gemini 0.12x</sub> | — | 96 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 45 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1388ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 1305ms | ¥6.69/$ (官网读取) | **0.44x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.44x / GPT 0.44x / Gemini 0.30x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 47 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1510ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.45x</sub> | — | 277 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1832ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.24x / GPT 0.15x / Gemini 0.15x</sub> | — | 361 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2364ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.04x</sub> | — | 271 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 50 | [**Openana**](https://www.aiapipk.com/site/openana.ccwu.cc/)<br/><sub>`openana.ccwu.cc`</sub> | 🟢 1731ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.09x</sub> | — | 94 | `sub2api` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-22 07:33 UTC | [xiu.ai](https://www.aiapipk.com/site/xiu.ai/) | `全站` / `claude-sonnet-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [xiu.ai](https://www.aiapipk.com/site/xiu.ai/) | `全站` / `claude-opus-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [xingyi888.com](https://www.aiapipk.com/site/xingyi888.com/) | `全站` / `claude-sonnet-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [xingyi888.com](https://www.aiapipk.com/site/xingyi888.com/) | `全站` / `claude-opus-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [wokey.ai](https://www.aiapipk.com/site/wokey.ai/) | `default` / `claude-sonnet-5-6` | 模型降价 | `$0.6/1M` → `$0.33/1M` (-45%) |
| 2026-12-22 07:33 UTC | [wokey.ai](https://www.aiapipk.com/site/wokey.ai/) | `default` / `claude-opus-5-6` | 模型降价 | `$1.2/1M` → `$0.66/1M` (-45%) |
| 2026-12-22 07:33 UTC | [wochirou.com](https://www.aiapipk.com/site/wochirou.com/) | `全站` / `claude-opus-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [wochirou.com](https://www.aiapipk.com/site/wochirou.com/) | `全站` / `claude-sonnet-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [windsky.cc](https://www.aiapipk.com/site/windsky.cc/) | `全站` / `claude-sonnet-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [windsky.cc](https://www.aiapipk.com/site/windsky.cc/) | `全站` / `claude-opus-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `claude-opus-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `claude-opus-4-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `claude-fable-5.2` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `claude-fable-5.1` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `全站` / `deepseek-v4.1-flash-0910` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [uocode.com](https://www.aiapipk.com/site/uocode.com/) | `全站` / `claude-opus-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [uocode.com](https://www.aiapipk.com/site/uocode.com/) | `全站` / `claude-sonnet-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `claude-opus-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [tokenbyte.ai](https://www.aiapipk.com/site/tokenbyte.ai/) | `全站` / `claude-opus-5-6` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-22 07:33 UTC | [tokenbyte.ai](https://www.aiapipk.com/site/tokenbyte.ai/) | `全站` / `claude-sonnet-5-6` | 新模型上架 | `未上架` → `新上架` |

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
