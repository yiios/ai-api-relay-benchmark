# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--12-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-12 11:52 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **467** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **382** / 1 / 84 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **234** / 160 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **36 站 / 64 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **55 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 259 · 降价 189 · 上新 1457 · 下架 929** | 覆盖 261 站 / 4713 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**WIDO**](https://www.aiapipk.com/site/weifengyun.xyz/)<br/><sub>`weifengyun.xyz`</sub> | 🟢 1241ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / GPT 0.01x</sub> | **推荐**<br/><sub>100.0% · TTFT 31059ms · 52.3 tok/s</sub> | 23 | `sub2api` · OpenAI / GPT · Claude · 多模态 |
| 2 | [**星流**](https://www.aiapipk.com/site/ai.musecz.xyz/)<br/><sub>`ai.musecz.xyz`</sub> | 🟢 5045ms | ¥1.0/$ (站长填报) | **0.05x** `GPT-6.3 Astra` | **推荐**<br/><sub>100.0% · TTFT 4090ms · 54.8 tok/s</sub> | 46 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 3 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 2360ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>GPT 0.05x / Gemini 0.07x / minimax 0.26x</sub> | **推荐**<br/><sub>91.7% · TTFT 5253ms · 118.1 tok/s</sub> | 89 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 4 | [**Maplerouter - 专业 Azure 提供商**](https://www.aiapipk.com/site/maplerouter.net/)<br/><sub>`maplerouter.net`</sub> | 🟢 2688ms | ¥1.0/$ (站长填报) | **0.42x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.42x / GPT 0.05x</sub> | **推荐**<br/><sub>100.0% · TTFT 2766ms · 107.5 tok/s</sub> | 16 | `custom` · OpenAI / GPT · Claude · 按量计费 |
| 5 | [**91token**](https://www.aiapipk.com/site/91token.com/)<br/><sub>`91token.com`</sub> | 🟢 2819ms | ¥1.0/$ (站长填报) | **0.24x** `Claude Opus 5.5 / Fable 5.2` | **推荐**<br/><sub>93.3% · TTFT 12785ms · 108.3 tok/s</sub> | 72 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 6 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2323ms | ¥1.0/$ (站长填报) | **0.19x** `Claude Opus 5.5 / Fable 5.2` | **推荐**<br/><sub>87.5% · TTFT 4617ms · 160.1 tok/s</sub> | 97 | `newapi` · 支持发票 · 国产模型 · OpenAI / GPT |
| 7 | [**吨吨Token**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 3369ms | ¥1.0/$ (站长填报) | **0.01x** `GPT-6.3 Astra` | **推荐**<br/><sub>100.0% · TTFT 5297ms · 46.4 tok/s</sub> | 137 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 8 | [**NAMEIDI**](https://www.aiapipk.com/site/token.nameidi.com.cn/)<br/><sub>`token.nameidi.com.cn`</sub> | 🟢 3884ms | ¥8.0/$ (官网读取) | **0.04x** `GPT-6.3 Astra` | **推荐**<br/><sub>100.0% · TTFT 30689ms · 33.3 tok/s</sub> | 22 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 9 | [**FuelApi**](https://www.aiapipk.com/site/fuelapi.top/)<br/><sub>`fuelapi.top`</sub> | 🟢 1723ms | ¥1.0/$ (站长填报) | — | **推荐**<br/><sub>100.0% · TTFT 3172ms · 127.6 tok/s</sub> | 40 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 10 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1490ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.05x / Gemini 0.05x</sub> | **有小问题**<br/><sub>100.0% · TTFT 6355ms · 124.1 tok/s</sub> | 212 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 11 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 3877ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **实扣高于标价**<br/><sub>100.0% · TTFT 29023ms · 76.5 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 12 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 2136ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / Gemini 0.06x / DeepSeek 0.19x</sub> | **有小问题**<br/><sub>100.0% · TTFT 8390ms · 281.8 tok/s</sub> | 97 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 13 | [**高诺·SI**](https://www.aiapipk.com/site/gonode.si/)<br/><sub>`gonode.si`</sub> | 🟢 1746ms | ¥1.0/$ (站长填报) | **<0.01x** `GPT-6.2 Sol`<br/><sub>GPT <0.01x / DeepSeek 0.15x / GLM 0.12x</sub> | **推荐**<br/><sub>80.0% · TTFT 11724ms · 28.5 tok/s</sub> | 34 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 14 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 3600ms | ¥7.0/$ (站长填报) | **0.03x** `GPT-6.2 Sol`<br/><sub>GPT 0.03x / GLM 0.03x</sub> | **有小问题**<br/><sub>100.0% · TTFT 4264ms · 258.5 tok/s</sub> | 39 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 15 | [**555 AI API**](https://www.aiapipk.com/site/555aiapi.com/)<br/><sub>`555aiapi.com`</sub> | 🟢 3043ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT <0.01x / DeepSeek 0.11x</sub> | **有小问题**<br/><sub>100.0% · TTFT 4802ms · 45.4 tok/s</sub> | 40 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 16 | [**喵枢api**](https://www.aiapipk.com/site/miaomux.com/)<br/><sub>`miaomux.com`</sub> | 🟢 3483ms | ¥1.0/$ (站长填报) | — | **推荐**<br/><sub>80.0% · 0.0 tok/s</sub> | 9 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 17 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 3076ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek V4.1 / V4 Pro`<br/><sub>DeepSeek 0.04x / GLM 0.13x / Qwen 0.03x</sub> | **有小问题**<br/><sub>100.0% · TTFT 2656ms · 193.5 tok/s</sub> | 10 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 18 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 3771ms | ¥6.68/$ (站长填报) | **0.30x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.20x / Gemini 0.15x</sub> | **推荐**<br/><sub>47.2% · TTFT 2576ms · 107.3 tok/s</sub> | 50 | `custom` · Claude · OpenAI / GPT · Gemini |
| 19 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1664ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.07x</sub> | **有小问题**<br/><sub>75.0% · TTFT 23749ms · 0.0 tok/s</sub> | 95 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 20 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 2847ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.38x / GPT 0.18x / Gemini 0.25x</sub> | **有小问题**<br/><sub>75.0% · TTFT 67760ms · 105.7 tok/s</sub> | 76 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 21 | [**WindSky**](https://www.aiapipk.com/site/windsky.cc/)<br/><sub>`windsky.cc`</sub> | 🟢 4309ms | ¥1.0/$ (站长填报) | — | **疑似偷换模型**<br/><sub>100.0% · TTFT 6225ms · 30.3 tok/s</sub> | 9 | `newapi` · Claude · 按量计费 |
| 22 | [**IKUN LOVE**](https://www.aiapipk.com/site/ikun.love/)<br/><sub>`ikun.love`</sub> | 🟢 4603ms | — (待核实) | — | **疑似偷换模型**<br/><sub>100.0% · TTFT 3374ms · 193.2 tok/s</sub> | 108 | `newapi` · OpenAI / GPT · Gemini · 多模态 |
| 23 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 2248ms | ¥1.0/$ (站长填报) | — | **有小问题**<br/><sub>77.5% · TTFT 4451ms · 44.5 tok/s</sub> | 102 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 24 | [**CDA**](https://www.aiapipk.com/site/api.cheapdirectapi.asia/)<br/><sub>`api.cheapdirectapi.asia`</sub> | 🟢 1781ms | — (待核实) | — | **有小问题**<br/><sub>75.0% · TTFT 27406ms · 48.6 tok/s</sub> | 123 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 25 | [**一路API**](https://www.aiapipk.com/site/yiluapi.top/)<br/><sub>`yiluapi.top`</sub> | 🟢 3460ms | ¥1.0/$ (站长填报) | **0.15x** `Gemini 4 Carbon`<br/><sub>Gemini 0.15x</sub> | **有小问题**<br/><sub>50.0% · TTFT 3962ms · 68.9 tok/s</sub> | 21 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 26 | [**管饱**](https://www.aiapipk.com/site/directapi.cn/)<br/><sub>`directapi.cn`</sub> | 🟢 2359ms | — (待核实) | — | **有小问题**<br/><sub>66.7% · TTFT 7137ms · 48.8 tok/s</sub> | 72 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 27 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 2656ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.05x / Gemini 0.12x</sub> | **推荐**<br/><sub>100.0% · TTFT 33995ms · 1266.8 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 28 | [**BuddyCode**](https://www.aiapipk.com/site/buddycode.cloud/)<br/><sub>`buddycode.cloud`</sub> | 🟢 2301ms | — (待核实) | — | **推荐**<br/><sub>100.0% · TTFT 4902ms · 253.4 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · DeepSeek |
| 29 | [**CheapRouter**](https://www.aiapipk.com/site/cheaprouter.cc/)<br/><sub>`cheaprouter.cc`</sub> | 🟢 2083ms | ¥1.0/$ (站长填报) | — | **有小问题**<br/><sub>80.0% · TTFT 4472ms · 72.8 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · 支持发票 |
| 30 | [**开桥**](https://www.aiapipk.com/site/openqiao.com/)<br/><sub>`openqiao.com`</sub> | 🟢 2715ms | — (待核实) | — | **有小问题**<br/><sub>66.7% · TTFT 6529ms · 49.6 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 31 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 1448ms | ¥0.50/$ (平台已核实) | **0.04x** `GPT-6.2 Sol`<br/><sub>DeepSeek 0.04x / Qwen 0.03x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 32 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 2046ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / Gemini 0.03x / DeepSeek 0.26x</sub> | — | 301 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 33 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1743ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 0.89x / GLM 0.93x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 34 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 2152ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.83x / Gemini 0.30x</sub> | — | 416 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 35 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 3099ms | ¥0.60/$ (平台已核实) | **0.05x** `Claude Opus 5.5 / Fable 5.2` | — | 354 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 36 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1694ms | ¥1.0/$ (平台已核实) | **0.11x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 0.15x</sub> | — | 160 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 37 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 4601ms | ¥1.0/$ (平台已核实) | **0.28x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.17x</sub> | — | 779 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 38 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 1983ms | ¥2.0/$ (平台已核实) | **0.33x** `Claude Opus 5.5 / Fable 5.2` | — | 145 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 39 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1518ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | 🔑 已验 Key | 110 | `newapi` · 国产模型 · 支持发票 · Gemini |
| 40 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 2110ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.14x / GPT <0.01x / Gemini 0.09x</sub> | 🔑 已验 Key | 123 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 41 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2701ms | ¥0.40/$ (平台已核实) | **0.08x** `Claude Opus 5.5 / Fable 5.2` | — | 97 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 42 | [**百川汇智**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 1507ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.18x / GPT 0.05x / Gemini 0.05x</sub> | 🔑 已验 Key | 53 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 43 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1302ms | ¥0.30/$ (简介标注) | **0.02x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.01x / Gemini 0.02x</sub> | — | 264 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 44 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 2110ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 45 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 4012ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.06x / Gemini 0.06x</sub> | 🔑 已验 Key | 48 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 46 | [**1key**](https://www.aiapipk.com/site/1key.my/)<br/><sub>`1key.my`</sub> | 🟢 2462ms | ¥1.0/$ (站长填报) | **0.14x** `智谱 GLM-5.3 / 5.4` | 🔑 已验 Key | 27 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 47 | [**xeduapi**](https://www.aiapipk.com/site/xeduapi.com/)<br/><sub>`xeduapi.com`</sub> | 🟢 3232ms | ¥2.0/$ (平台已核实) | **0.03x** `Grok 4.7`<br/><sub>GPT 0.04x / Grok 0.03x</sub> | — | 6 | `newapi` · OpenAI / GPT · Grok · 国产模型 |
| 48 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 5891ms | ¥1.50/$ (平台已核实) | **2.54x** `通义 Qwen4 / 3.8 Max`<br/><sub>Claude 0.23x / DeepSeek 1.61x / GLM 0.41x</sub> | — | 914 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 49 | [**azapi**](https://www.aiapipk.com/site/azapi.com.cn/)<br/><sub>`azapi.com.cn`</sub> | 🟢 1451ms | ¥0.50/$ (平台已核实) | — | — | 123 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 50 | [**LittleTreeAI**](https://www.aiapipk.com/site/lt-api.site/)<br/><sub>`lt-api.site`</sub> | 🟢 2306ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 64 | `newapi` · OpenAI / GPT · DeepSeek · 编程专线 |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-12 10:33 UTC | [api.nekoapi.com](https://www.aiapipk.com/site/api.nekoapi.com/) | `全站` / `gpt-6.3-astra` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-5.4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-4o-mini-2024-07-18` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-4.1-mini-2025-04-14` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `o1-preview-all` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [open.xiaojingai.com](https://www.aiapipk.com/site/open.xiaojingai.com/) | `全站` / `gemini-3-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-12 10:33 UTC | [api.gemai.cc](https://www.aiapipk.com/site/api.gemai.cc/) | `全站` / `\[满血F\]gemini-3-flash-preview` | 模型下架 | `在线` → `已下架` |
| 2026-12-12 10:33 UTC | [api.gemai.cc](https://www.aiapipk.com/site/api.gemai.cc/) | `全站` / `\[满血D\]gemini-3-flash-preview` | 模型下架 | `在线` → `已下架` |
| 2026-12-12 10:33 UTC | [api.gemai.cc](https://www.aiapipk.com/site/api.gemai.cc/) | `全站` / `\[满血A\]gemini-3-flash-preview` | 模型下架 | `在线` → `已下架` |
| 2026-12-12 10:33 UTC | [api.gemai.cc](https://www.aiapipk.com/site/api.gemai.cc/) | `全站` / `gpt-6.3-astra` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [api.gemai.cc](https://www.aiapipk.com/site/api.gemai.cc/) | `全站` / `\[特价B\]claude-opus-5-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [api.gemai.cc](https://www.aiapipk.com/site/api.gemai.cc/) | `全站` / `\[特价B\]claude-sonnet-5-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [api.gemai.cc](https://www.aiapipk.com/site/api.gemai.cc/) | `全站` / `\[特价B\]claude-haiku-5-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:33 UTC | [api.augmentproxy.com](https://www.aiapipk.com/site/api.augmentproxy.com/) | `全站` / `gpt-6.3-astra` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-12 10:32 UTC | [kuaipao.ai](https://www.aiapipk.com/site/kuaipao.ai/) | `全站` / `gemini-3.5-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-12 10:32 UTC | [kuaipao.ai](https://www.aiapipk.com/site/kuaipao.ai/) | `全站` / `gemini-3-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-12 10:32 UTC | [kuaipao.ai](https://www.aiapipk.com/site/kuaipao.ai/) | `全站` / `gemini-2.5-flash-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-12 10:32 UTC | [kuaipao.ai](https://www.aiapipk.com/site/kuaipao.ai/) | `全站` / `gemini-2.5-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-12 10:32 UTC | [aitoke.top](https://www.aiapipk.com/site/aitoke.top/) | `全站` / `gpt-6.3-astra` | 新模型上架 | `未上架` → `新上架` |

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
