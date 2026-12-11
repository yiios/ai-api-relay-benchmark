# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--11-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-11 16:17 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **464** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **375** / 5 / 84 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **232** / 174 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **33 站 / 60 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **54 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 235 · 降价 173 · 上新 1361 · 下架 854** | 覆盖 259 站 / 4675 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1684ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Fable 5.2`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.01x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 8446ms · 177.1 tok/s</sub> | 95 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 2 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 3480ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Fable 5.2`<br/><sub>GPT 0.03x / Gemini 0.08x / DeepSeek 0.11x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 3650ms · 155.7 tok/s</sub> | 82 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 3 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1780ms | ¥7.0/$ (站长填报) | **0.04x** `GPT-6.2 Astra`<br/><sub>GPT 0.04x / GLM 0.03x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 3939ms · 157.3 tok/s</sub> | 36 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 4 | [**91token**](https://www.aiapipk.com/site/91token.com/)<br/><sub>`91token.com`</sub> | 🟢 2529ms | ¥1.0/$ (站长填报) | **0.19x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.09x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 3855ms · 119.5 tok/s</sub> | 67 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 5 | [**Omni AI**](https://www.aiapipk.com/site/api.omniproxy.cn/)<br/><sub>`api.omniproxy.cn`</sub> | 🟢 5490ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.02x / Gemini 0.12x</sub> | **推荐可用**<br/><sub>95.2% · TTFT 5594ms · 199.1 tok/s</sub> | 86 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 6 | [**Maplerouter - 专业 Azure 提供商**](https://www.aiapipk.com/site/maplerouter.net/)<br/><sub>`maplerouter.net`</sub> | 🟢 2742ms | ¥1.0/$ (站长填报) | **0.42x** `Claude Fable 5.2`<br/><sub>Claude 0.42x / GPT 0.05x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 2307ms · 102.7 tok/s</sub> | 16 | `custom` · OpenAI / GPT · Claude · 按量计费 |
| 7 | [**一路API**](https://www.aiapipk.com/site/yiluapi.top/)<br/><sub>`yiluapi.top`</sub> | 🟢 5320ms | ¥1.0/$ (站长填报) | **0.15x** `Gemini 4 Carbon`<br/><sub>Gemini 0.15x</sub> | **推荐可用**<br/><sub>95.2% · TTFT 4980ms · 46.7 tok/s</sub> | 19 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 8 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 3624ms | ¥6.68/$ (站长填报) | **0.30x** `Claude Fable 5.2`<br/><sub>Claude 0.30x / GPT 0.20x / Gemini 0.15x</sub> | **推荐可用**<br/><sub>90.5% · TTFT 2548ms · 112.4 tok/s</sub> | 56 | `custom` · Claude · OpenAI / GPT · Gemini |
| 9 | [**吨吨Token**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 5078ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 5841ms · 47.3 tok/s</sub> | 137 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 10 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 4005ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.08x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 15478ms · 42.1 tok/s</sub> | 94 | `sub2api` · OpenAI / GPT · DeepSeek · Claude |
| 11 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1547ms | ¥0.60/$ (已核验) | **0.09x** `Claude Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **计费偏高**<br/><sub>100.0% · TTFT 26851ms · 76.9 tok/s</sub> | 452 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 12 | [**WIDO**](https://www.aiapipk.com/site/weifengyun.xyz/)<br/><sub>`weifengyun.xyz`</sub> | 🟢 1876ms | ¥1.0/$ (站长填报) | **0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.01x / GPT 0.01x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 5167ms · 49.3 tok/s</sub> | 23 | `sub2api` · OpenAI / GPT · Claude · 多模态 |
| 13 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 1987ms | ¥6.80/$ (站长填报) | **0.25x** `Claude Fable 5.2`<br/><sub>Claude 0.38x / GPT 0.15x / Gemini 0.25x</sub> | **推荐可用**<br/><sub>75.0% · TTFT 45129ms · 121.4 tok/s</sub> | 76 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 14 | [**FuelApi**](https://www.aiapipk.com/site/fuelapi.top/)<br/><sub>`fuelapi.top`</sub> | 🟢 2276ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>96.9% · TTFT 4910ms · 53.1 tok/s</sub> | 39 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 15 | [**喵枢api**](https://www.aiapipk.com/site/miaomux.com/)<br/><sub>`miaomux.com`</sub> | 🟢 3302ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>100.0% · TTFT 3196ms · 266.1 tok/s</sub> | 9 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 16 | [**管饱**](https://www.aiapipk.com/site/directapi.cn/)<br/><sub>`directapi.cn`</sub> | 🟢 3068ms | — (汇率待核实) | — | **推荐可用**<br/><sub>100.0% · TTFT 6317ms · 49.4 tok/s</sub> | 72 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 17 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 2580ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.04x / GLM 0.13x / Qwen 0.03x</sub> | **偶发波动**<br/><sub>100.0% · TTFT 3064ms · 167.1 tok/s</sub> | 10 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 18 | [**高诺·SI**](https://www.aiapipk.com/site/gonode.si/)<br/><sub>`gonode.si`</sub> | 🟢 2890ms | ¥1.0/$ (站长填报) | **<0.01x** `GPT-6.2 Astra`<br/><sub>GPT <0.01x / DeepSeek 1.00x / GLM 0.12x</sub> | **推荐可用**<br/><sub>66.7% · TTFT 6157ms · 66.8 tok/s</sub> | 33 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 19 | [**CDA**](https://www.aiapipk.com/site/api.cheapdirectapi.asia/)<br/><sub>`api.cheapdirectapi.asia`</sub> | 🟢 1728ms | — (汇率待核实) | — | **偶发波动**<br/><sub>100.0% · TTFT 9537ms · 39.1 tok/s</sub> | 123 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 20 | [**IKUN LOVE**](https://www.aiapipk.com/site/ikun.love/)<br/><sub>`ikun.love`</sub> | 🟢 4069ms | — (汇率待核实) | — | **疑似掉包**<br/><sub>100.0% · TTFT 3675ms · 182.6 tok/s</sub> | 93 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 21 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 3442ms | ¥1.0/$ (站长填报) | — | **偶发波动**<br/><sub>77.4% · TTFT 4818ms · 68.8 tok/s</sub> | 99 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 22 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2156ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.31x / Grok 0.02x / Qwen 0.11x</sub> | **偶发波动**<br/><sub>52.7% · TTFT 5914ms · 156.3 tok/s</sub> | 96 | `newapi` · 支持发票 · 国产模型 · Claude |
| 23 | [**BuddyCode**](https://www.aiapipk.com/site/buddycode.cloud/)<br/><sub>`buddycode.cloud`</sub> | 🟢 2053ms | — (汇率待核实) | — | **推荐可用**<br/><sub>100.0% · TTFT 9213ms · 265.8 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · DeepSeek |
| 24 | [**AiCode**](https://www.aiapipk.com/site/aicod.uk/)<br/><sub>`aicod.uk`</sub> | 🟢 2348ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>85.7% · TTFT 7465ms · 46.3 tok/s</sub> | — | `sub2api` · OpenAI / GPT · Gemini · DeepSeek |
| 25 | [**CheapRouter**](https://www.aiapipk.com/site/cheaprouter.cc/)<br/><sub>`cheaprouter.cc`</sub> | 🟢 2702ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>71.4% · TTFT 4771ms · 69.0 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · 支持发票 |
| 26 | [**WindSky**](https://www.aiapipk.com/site/windsky.cc/)<br/><sub>`windsky.cc`</sub> | 🟢 2910ms | ¥1.0/$ (站长填报) | — | **疑似掉包**<br/><sub>100.0% · TTFT 5749ms · 33.6 tok/s</sub> | — | `newapi` · Claude · 按量计费 |
| 27 | [**开桥**](https://www.aiapipk.com/site/openqiao.com/)<br/><sub>`openqiao.com`</sub> | 🟢 2819ms | — (汇率待核实) | — | **偶发波动**<br/><sub>100.0% · TTFT 11323ms · 45.2 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 28 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 1894ms | ¥0.50/$ (已核验) | **0.08x** `Claude Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.03x / Gemini 0.03x</sub> | — | 301 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 29 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 2094ms | ¥0.50/$ (已核验) | **0.04x** `GPT-6.2 Astra`<br/><sub>GPT 0.04x / DeepSeek 0.04x / Grok <0.01x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 30 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 2182ms | ¥1.0/$ (已核验) | **0.23x** `Claude Fable 5.2`<br/><sub>Claude 0.23x / GPT 0.04x / Gemini 0.30x</sub> | — | 416 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 31 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 2281ms | ¥1.0/$ (已核验) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 4.80x / GLM 0.93x</sub> | — | 273 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 32 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 3466ms | ¥0.20/$ (已核验) | **0.02x** `Claude Fable 5.2`<br/><sub>Claude 0.03x / Kimi 0.21x / minimax 0.14x</sub> | — | 1434 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 33 | [**ggwk1**](https://www.aiapipk.com/site/ggwk1.online/)<br/><sub>`ggwk1.online`</sub> | 🟢 3547ms | ¥0.60/$ (已核验) | **0.05x** `Claude Fable 5.2`<br/><sub>GPT 0.02x / DeepSeek 0.11x / Grok 0.04x</sub> | — | 354 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 34 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 2088ms | ¥1.0/$ (已核验) | **0.06x** `Claude Fable 5.2`<br/><sub>DeepSeek 1.00x / Qwen 2.61x</sub> | — | 164 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 35 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 6385ms | ¥1.0/$ (已核验) | **0.22x** `Claude Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.15x / Gemini 0.17x</sub> | — | 779 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 36 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 3682ms | ¥2.0/$ (已核验) | **0.18x** `Claude Fable 5.2`<br/><sub>DeepSeek 1.49x</sub> | — | 144 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 37 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2256ms | ¥0.40/$ (已核验) | **0.04x** `Claude Fable 5.2`<br/><sub>DeepSeek 0.12x / Grok <0.01x / Qwen 0.04x</sub> | — | 96 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 38 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1672ms | ¥0.30/$ (已核验) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 39 | [**百川汇智**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 3789ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Fable 5.2`<br/><sub>Claude 0.03x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 52 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 40 | [**1key**](https://www.aiapipk.com/site/1key.my/)<br/><sub>`1key.my`</sub> | 🟢 2570ms | ¥1.0/$ (站长填报) | **0.20x** `智谱 GLM-5.3`<br/><sub>Qwen 0.30x</sub> | 🔑 已验 Key | 26 | `newapi` · OpenAI / GPT · 国产模型 · Gemini |
| 41 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 4269ms | ¥0.20/$ (已核验) | **0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.06x / GPT <0.01x / Gemini 0.01x</sub> | — | 264 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 42 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 4883ms | ¥1.50/$ (已核验) | — | — | 910 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 43 | [**星瑶**](https://www.aiapipk.com/site/xingyaoai.xyz/)<br/><sub>`xingyaoai.xyz`</sub> | 🟢 3919ms | ¥0.05/$ (站长填报) | **0.03x** `GPT-6.2 Astra`<br/><sub>GPT 0.03x</sub> | 🔑 已验 Key | 15 | `sub2api` · OpenAI / GPT · 多模态 · 按量计费 |
| 44 | [**azapi**](https://www.aiapipk.com/site/azapi.com.cn/)<br/><sub>`azapi.com.cn`</sub> | 🟢 1522ms | ¥0.50/$ (已核验) | — | — | 123 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 45 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 1530ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.14x / GPT <0.01x / Gemini 0.09x</sub> | 🔑 已验 Key | 122 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 46 | [**Openlux**](https://www.aiapipk.com/site/openlux.ai/)<br/><sub>`openlux.ai`</sub> | 🟢 1379ms | — (汇率待核实) | — | 🔑 已验 Key | 287 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 47 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 1933ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Fable 5.2`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | 🔑 已验 Key | 47 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 48 | [**xeduapi**](https://www.aiapipk.com/site/xeduapi.com/)<br/><sub>`xeduapi.com`</sub> | 🟢 1693ms | ¥2.0/$ (已核验) | — | — | 6 | `newapi` · OpenAI / GPT · 国产模型 · Grok |
| 49 | [**LittleTreeAI**](https://www.aiapipk.com/site/lt-api.site/)<br/><sub>`lt-api.site`</sub> | 🟢 3454ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 65 | `newapi` · OpenAI / GPT · DeepSeek · 编程专线 |
| 50 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1461ms | ¥6.75/$ (站内接口参考) | **0.12x** `Claude Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.04x / Gemini 0.21x</sub> | — | 203 | `newapi` · 国产模型 · OpenAI / GPT · DeepSeek |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-11 13:35 UTC | [3.5.996444.icu](https://www.aiapipk.com/site/3.5.996444.icu/) | `全站` / `claude-haiku-4-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:35 UTC | [3.5.996444.icu](https://www.aiapipk.com/site/3.5.996444.icu/) | `全站` / `gemini-3.8-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:35 UTC | [3.5.996444.icu](https://www.aiapipk.com/site/3.5.996444.icu/) | `全站` / `gemini-3.5-flash(按次)` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:35 UTC | [3.5.996444.icu](https://www.aiapipk.com/site/3.5.996444.icu/) | `全站` / `gemini-3.5-flash-lite` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:35 UTC | [3.5.996444.icu](https://www.aiapipk.com/site/3.5.996444.icu/) | `全站` / `gemini-3-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `claude-fable-5-1` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-4o-mini-2024-07-18` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `o3-pro-all` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-5.1-all` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `deepseek-v4.1-flash-1017` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [api.996444.cn](https://www.aiapipk.com/site/api.996444.cn/) | `全站` / `claude-haiku-4-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [api.996444.cn](https://www.aiapipk.com/site/api.996444.cn/) | `全站` / `gemini-3.8-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [api.996444.cn](https://www.aiapipk.com/site/api.996444.cn/) | `全站` / `gemini-3.5-flash(按次)` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [api.996444.cn](https://www.aiapipk.com/site/api.996444.cn/) | `全站` / `gemini-3.5-flash-lite` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:34 UTC | [api.996444.cn](https://www.aiapipk.com/site/api.996444.cn/) | `全站` / `gemini-3-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:33 UTC | [kuaipao.ai](https://www.aiapipk.com/site/kuaipao.ai/) | `全站` / `claude-haiku-4.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:33 UTC | [kuaipao.ai](https://www.aiapipk.com/site/kuaipao.ai/) | `全站` / `MiniMax/MiniMax-M3` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:33 UTC | [kuaipao.ai](https://www.aiapipk.com/site/kuaipao.ai/) | `全站` / `codex-auto-review` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:33 UTC | [kuaipao.ai](https://www.aiapipk.com/site/kuaipao.ai/) | `全站` / `gemini-4-carbon` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-11 13:33 UTC | [kuaipao.ai](https://www.aiapipk.com/site/kuaipao.ai/) | `全站` / `claude-haiku-5-5` | 新模型上架 | `未上架` → `新上架` |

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
