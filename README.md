# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--25-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-25 07:35 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **700** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **522** / 4 / 174 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **320** / 236 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **52 站 / 100 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **58 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 388 · 降价 376 · 上新 1982 · 下架 1394** | 覆盖 380 站 / 6301 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 4664ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.6`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 19057ms · 38.1 tok/s</sub> | 134 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 2 | [**NoMiss API**](https://www.aiapipk.com/site/nomissapi.com/)<br/><sub>`nomissapi.com`</sub> | 🟢 6374ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>GPT 0.09x / Gemini 0.15x / DeepSeek 2.74x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 14931ms · 65.1 tok/s</sub> | 63 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 3 | [**吾爱破解-aiAPI**](https://www.aiapipk.com/site/aiapi.52pojie.xyz/)<br/><sub>`aiapi.52pojie.xyz`</sub> | 🟢 2130ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 23640ms · 311.1 tok/s</sub> | 200 | `newapi` · 免费额度 · OpenAI / GPT · Gemini |
| 4 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 3337ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.6`<br/><sub>Claude 0.12x / GPT 0.01x / Gemini 0.10x</sub> | **近期抽测正常**<br/><sub>83.3% · TTFT 4198ms · 74.6 tok/s</sub> | 95 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 5 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1282ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.6`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 0.20x</sub> | **近期抽测正常**<br/><sub>66.7% · TTFT 5229ms · 70.4 tok/s</sub> | 282 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 6 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1684ms | ¥7.0/$ (站长填报) | **0.01x** `GPT-6.3 Astra`<br/><sub>GPT 0.01x / Qwen 0.03x</sub> | **近期抽测正常**<br/><sub>66.7% · TTFT 5199ms · 204.3 tok/s</sub> | 38 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 7 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1485ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.03x / Gemini 0.03x</sub> | — | 288 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 8 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1618ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.30x</sub> | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 9 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1653ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 0.90x / GLM 2.07x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 10 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1521ms | ¥1.0/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 0.39x / GLM 0.62x / Qwen 2.59x</sub> | — | 167 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 11 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2787ms | ¥1.50/$ (平台已核实) | **0.13x** `Grok 4.20`<br/><sub>Claude 0.22x / Grok 0.13x</sub> | **抽测有异常**<br/><sub>22.2% · TTFT 3571ms · 132.6 tok/s</sub> | 944 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 12 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 3202ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **抽测有异常**<br/><sub>83.3% · TTFT 32446ms · 45.8 tok/s</sub> | 453 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1263ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.6`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | — | 292 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 14 | [**Nexrel**](https://www.aiapipk.com/site/api.nexrel.top/)<br/><sub>`api.nexrel.top`</sub> | 🟢 1556ms | ¥1.0/$ (站长填报) | **0.06x** `Gemini 4 Carbon`<br/><sub>Gemini 0.06x / DeepSeek 0.10x</sub> | — | 307 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 15 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1331ms | ¥2.0/$ (平台已核实) | **0.51x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 2.37x / GLM 4.07x / Kimi 2.00x</sub> | — | 122 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 16 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1369ms | ¥1.0/$ (站长填报) | **0.14x** `Claude Opus 5.6`<br/><sub>Claude 0.14x / GPT 0.11x / Gemini 0.12x</sub> | **样本不足**<br/><sub>54.2% · TTFT 39950ms · 450.5 tok/s</sub> | 186 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 17 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1380ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 282 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 18 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 1394ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.6`<br/><sub>Claude 0.36x / GPT 0.53x / Gemini 0.17x</sub> | — | 282 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 19 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 1654ms | ¥6.80/$ (站长填报) | **0.36x** `Claude Opus 5.6`<br/><sub>Claude 0.36x / GPT 0.12x / Gemini 0.49x</sub> | — | 233 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 20 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2294ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.6`<br/><sub>Claude 0.15x / GPT 0.67x / Gemini 0.13x</sub> | **样本不足**<br/><sub>88.9% · TTFT 2764ms · 117.1 tok/s</sub> | 248 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 21 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1324ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.6`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 162 | `newapi` · 国产模型 · 免费额度 · 支持发票 |
| 22 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1986ms | ¥3.33/$ (站长填报) | **0.50x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.50x / Grok 0.30x / GLM 6.82x</sub> | **抽测有异常**<br/><sub>22.2% · TTFT 3571ms · 132.6 tok/s</sub> | 944 | `newapi` · 支持发票 · Grok · Claude |
| 23 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1652ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.02x / Gemini 0.05x</sub> | **服务异常**<br/><sub>66.7% · TTFT 4547ms · 211.5 tok/s</sub> | 142 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |
| 24 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 3018ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.14x / Grok 0.01x</sub> | — | 85 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 25 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1231ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.08x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 26 | [**ThinkWeft**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1261ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.6`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 110 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 27 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1226ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · 多模态 |
| 28 | [**Vector**](https://www.aiapipk.com/site/huablog.org/)<br/><sub>`huablog.org`</sub> | 🟢 1456ms | ¥1.0/$ (站长填报) | **0.18x** `Claude Opus 5.6`<br/><sub>Claude 0.18x / GPT 0.04x / Gemini 0.13x</sub> | **样本不足**<br/><sub>100.0% · TTFT 3731ms · 54.6 tok/s</sub> | 116 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 29 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1455ms | ¥0.50/$ (简介标注) | **0.15x** `Gemini 4 Carbon`<br/><sub>Gemini 0.15x / DeepSeek 1.58x / GLM 0.52x</sub> | — | 499 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 30 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1582ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.6`<br/><sub>Claude 0.04x / GPT 0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 103 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 31 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1813ms | ¥0.40/$ (简介标注) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 0.07x / GLM 0.81x</sub> | — | 246 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1627ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 2.97x / Grok 0.15x</sub> | — | 351 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 33 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 2505ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.6`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.05x</sub> | 🔑 已验 Key | 136 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 34 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1214ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | — | 282 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 35 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1751ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Grok 0.07x / GLM 2.04x</sub> | — | 237 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1938ms | ¥0.50/$ (平台已核实) | **<0.01x** `Grok 4.20`<br/><sub>DeepSeek 0.04x / Grok <0.01x / Qwen 0.03x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 37 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1586ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.6`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 340 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**DeepRouter**](https://www.aiapipk.com/site/deeprouter.top/)<br/><sub>`deeprouter.top`</sub> | 🟢 2561ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Grok 1.02x / GLM 1.04x / Kimi 2.02x</sub> | — | 131 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1563ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 0.17x</sub> | 🔑 已验 Key | 282 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1532ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.6`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 0.18x</sub> | — | 282 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 41 | [**NOVA AI**](https://www.aiapipk.com/site/aitk.lol/)<br/><sub>`aitk.lol`</sub> | 🟢 1668ms | ¥1.0/$ (站长填报) | **0.21x** `Claude Opus 5.5 / Fable 5.2` | — | 102 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1463ms | ¥1.0/$ (站长填报) | **0.25x** `Claude Opus 5.6`<br/><sub>Claude 0.25x / GPT 0.04x / Gemini 0.12x</sub> | — | 98 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 43 | [**Openana**](https://www.aiapipk.com/site/openana.ccwu.cc/)<br/><sub>`openana.ccwu.cc`</sub> | 🟢 1706ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.09x</sub> | — | 94 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 44 | [**AiTrst**](https://www.aiapipk.com/site/aitrst.com/)<br/><sub>`aitrst.com`</sub> | 🟢 1470ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek V4.1 / V4 Pro`<br/><sub>DeepSeek 0.04x</sub> | — | 82 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**蟹老板API**](https://www.aiapipk.com/site/xlbai.81ai.xyz/)<br/><sub>`xlbai.81ai.xyz`</sub> | 🟢 1243ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.6`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.03x</sub> | — | 78 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 46 | [**321AI**](https://www.aiapipk.com/site/321ai.cc/)<br/><sub>`321ai.cc`</sub> | 🟢 1566ms | ¥6.69/$ (官网读取) | **0.38x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.38x / GPT 0.34x / Gemini 0.61x</sub> | — | 200 | `newapi` · 免费额度 · Claude · Gemini |
| 47 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 1524ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>GPT 0.04x / Gemini 0.07x / DeepSeek 0.10x</sub> | 🔑 已验 Key | 84 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**万模夜总汇（Token-Fox）**](https://www.aiapipk.com/site/sub-fox.aiw520.com/)<br/><sub>`sub-fox.aiw520.com`</sub> | 🟢 1259ms | ¥1.0/$ (站长填报) | **0.19x** `Claude Opus 5.6`<br/><sub>Claude 0.19x / GPT 0.06x / Gemini 0.09x</sub> | **服务异常**<br/><sub>44.4% · TTFT 102809ms · 5588.6 tok/s</sub> | 82 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 49 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1622ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.35x / Grok 0.03x</sub> | 🔑 已验 Key | 85 | `newapi` · 支持发票 · 国产模型 · Grok |
| 50 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 2066ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.06x</sub> | 🔑 已验 Key | 100 | `newapi` · 编程专线 · 多模态 · 按量计费 |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-25 07:34 UTC | [yuantouapi.com](https://www.aiapipk.com/site/yuantouapi.com/) | `测试渠道` | 倍率上调 | `1.3x` → `1.8x` (+39%) |
| 2026-12-25 07:34 UTC | [xxapi.ai](https://www.aiapipk.com/site/xxapi.ai/) | `全站` / `gpt-5.6-terra` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [xxapi.ai](https://www.aiapipk.com/site/xxapi.ai/) | `全站` / `gpt-5.6-sol` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [xxapi.ai](https://www.aiapipk.com/site/xxapi.ai/) | `全站` / `gpt-5.6-luna` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [waooapi.com](https://www.aiapipk.com/site/waooapi.com/) | `全站` / `gpt-6.3-astra` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [waooapi.com](https://www.aiapipk.com/site/waooapi.com/) | `全站` / `gemini-4-neon` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [waooapi.com](https://www.aiapipk.com/site/waooapi.com/) | `全站` / `deepseek-v4-pro` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [waooapi.com](https://www.aiapipk.com/site/waooapi.com/) | `全站` / `deepseek-v4-1-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `deepseek-v4-flash` | 模型降价 | `$0.025/1M` → `$0.019/1M` (-24%) |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `deepseek-v4-flash-vision-exp` | 模型降价 | `$0.298/1M` → `$0.179/1M` (-40%) |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `deepseek-v4-flash-0731` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `claude-sonnet-4.5` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `claude-sonnet-4` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `claude-haiku-4.5` | 模型下架 | `在线` → `已下架` |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `DeepSeek-V4-Flash-0731` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `minimax-h3` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `kimi-k3.2-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-25 07:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `gemini-3.1-flash-lite\[c\]` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-25 07:34 UTC | [shushutoken.com](https://www.aiapipk.com/site/shushutoken.com/) | `全站` / `kimi-k3.1-pro-abliterated` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-25 07:34 UTC | [shushutoken.com](https://www.aiapipk.com/site/shushutoken.com/) | `全站` / `deepseek-v4.1-flash-abliterated` | 新模型上架 | `未上架` → `新上架` |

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
