# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--05-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-05 08:45 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **412** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **335** / 3 / 74 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **199** / 117 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **17 站 / 24 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **54 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 120 · 降价 178 · 上新 1415 · 下架 677** | 覆盖 223 站 / 4517 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 2564ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.31x / Grok 0.02x / Qwen 0.11x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 14268ms · 47.2 tok/s</sub> | 87 | `newapi` · 支持发票 · DeepSeek · Gemini |
| 2 | [**FlyRouter**](https://www.aiapipk.com/site/flyrouter.ai/)<br/><sub>`flyrouter.ai`</sub> | 🟢 4493ms | ¥6.80/$ (站长填报) | **0.21x** `Claude Opus 5.5`<br/><sub>Claude 0.31x / GPT 0.25x / Gemini 0.31x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 5380ms · 48.6 tok/s</sub> | 62 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 3 | [**WIDO**](https://www.aiapipk.com/site/weifengyun.xyz/)<br/><sub>`weifengyun.xyz`</sub> | 🟢 1691ms | ¥1.0/$ (站长填报) | **0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.01x / GPT <0.01x</sub> | **推荐可用**<br/><sub>100.0% · TTFT 15420ms · 49.8 tok/s</sub> | 27 | `sub2api` · OpenAI / GPT · Claude · 按量计费 |
| 4 | [**Fuel API**](https://www.aiapipk.com/site/fuelapi.top/)<br/><sub>`fuelapi.top`</sub> | 🟢 2116ms | ¥1.0/$ (站长填报) | — | **推荐可用**<br/><sub>98.6% · TTFT 7601ms · 74.5 tok/s</sub> | 38 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 5 | [**nekocode**](https://www.aiapipk.com/site/nekocode.io/)<br/><sub>`nekocode.io`</sub> | 🟢 2942ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **推荐可用**<br/><sub>95.7% · TTFT 10764ms · 76.5 tok/s</sub> | 46 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 6 | [**吨吨Token**](https://www.aiapipk.com/site/dunduntoken.com/)<br/><sub>`dunduntoken.com`</sub> | 🟢 2706ms | ¥1.0/$ (站长填报) | — | **偶发波动**<br/><sub>91.3% · TTFT 6216ms · 49.8 tok/s</sub> | 114 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 7 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 3270ms | ¥6.68/$ (站长填报) | — | **推荐可用**<br/><sub>97.5% · TTFT 2047ms · 86.7 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · Gemini |
| 8 | [**AiCode**](https://www.aiapipk.com/site/aicod.uk/)<br/><sub>`aicod.uk`</sub> | 🟢 4360ms | ¥1.0/$ (站长填报) | — | **偶发波动**<br/><sub>90.0% · TTFT 14866ms · 54.3 tok/s</sub> | — | `sub2api` · OpenAI / GPT · Gemini · DeepSeek |
| 9 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1455ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.01x</sub> | **疑似降智**<br/><sub>95.7% · TTFT 4233ms · 284.5 tok/s</sub> | 140 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 10 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1764ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.04x</sub> | **疑似降智**<br/><sub>91.3% · TTFT 7864ms · 51.2 tok/s</sub> | 71 | `sub2api` · OpenAI / GPT · DeepSeek · Grok |
| 11 | [**百川汇智**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 1730ms | ¥1.0/$ (站长填报) | **0.03x** `Claude Opus 5.5`<br/><sub>Claude 0.03x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 53 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 12 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 2887ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6.2 Astra`<br/><sub>GPT 0.02x / Grok 0.01x</sub> | 🔑 已验 Key | 44 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 13 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 2337ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.04x / GLM 0.13x / Kimi 0.09x</sub> | **疑似降智**<br/><sub>91.3% · TTFT 3971ms · 135.5 tok/s</sub> | 8 | `newapi` · DeepSeek · 国产模型 · 按量计费 |
| 14 | [**1key**](https://www.aiapipk.com/site/1key.my/)<br/><sub>`1key.my`</sub> | 🟢 7589ms | ¥1.0/$ (站长填报) | **0.14x** `智谱 GLM-5.3`<br/><sub>Qwen 0.30x</sub> | 🔑 已验 Key | 26 | `newapi` · DeepSeek · OpenAI / GPT · 国产模型 |
| 15 | [**星瑶**](https://www.aiapipk.com/site/xingyaoai.xyz/)<br/><sub>`xingyaoai.xyz`</sub> | 🟢 3204ms | ¥0.05/$ (站长填报) | **0.02x** `GPT-6.2 Astra`<br/><sub>GPT 0.02x</sub> | 🔑 已验 Key | 15 | `sub2api` · OpenAI / GPT · 多模态 · 按量计费 |
| 16 | [**darkin**](https://www.aiapipk.com/site/darkin.ai/)<br/><sub>`darkin.ai`</sub> | 🟢 2011ms | ¥6.67/$ (站长填报) | **0.85x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.85x</sub> | 🔑 已验 Key | 4 | `newapi` · 国产模型 · DeepSeek · 按量计费 |
| 17 | [**ArcAi**](https://www.aiapipk.com/site/arcaiapi.com/)<br/><sub>`arcaiapi.com`</sub> | 🟢 2435ms | ¥1.0/$ (站长填报) | **<0.01x** `Claude Opus 5.5`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.10x</sub> | 🔑 已验 Key | 123 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 18 | [**LittleTreeAI**](https://www.aiapipk.com/site/lt-api.site/)<br/><sub>`lt-api.site`</sub> | 🟢 2261ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 81 | `newapi` · OpenAI / GPT · DeepSeek · 编程专线 |
| 19 | [**Woof API**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 3022ms | ¥1.0/$ (站长填报) | — | 🔑 已验 Key | 97 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 20 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1479ms | ¥6.75/$ (站内接口参考) | **0.12x** `Claude Opus 5.5`<br/><sub>Claude 0.12x / GPT 0.04x / Gemini 0.21x</sub> | — | 208 | `newapi` · OpenAI / GPT · 多模态 · 国产模型 |
| 21 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1633ms | ¥0.50/$ (简介提取参考) | **0.08x** `Gemini 4 Carbon`<br/><sub>Gemini 0.08x / DeepSeek 2.00x / Grok 0.02x</sub> | — | 461 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 22 | [**艾能API**](https://www.aiapipk.com/site/api.ainn.cc/)<br/><sub>`api.ainn.cc`</sub> | 🟢 1613ms | ¥6.68/$ (站内接口参考) | **0.10x** `Claude Opus 5.5`<br/><sub>Claude 0.20x / GPT 0.04x / Gemini 0.16x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 23 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1477ms | ¥6.68/$ (站内接口参考) | **0.20x** `Claude Opus 5.5`<br/><sub>Claude 0.39x / GPT 0.08x / Gemini 0.32x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 24 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1395ms | ¥0.01/$ (站内接口参考) | **0.29x** `Claude Opus 5.5`<br/><sub>Claude 0.29x / GPT 0.10x / Gemini 2.56x</sub> | — | 285 | `newapi` · Claude · Gemini · 国产模型 |
| 25 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1389ms | ¥3.50/$ (站内接口参考) | **0.31x** `Grok 4.20`<br/><sub>Claude 0.42x / Gemini 0.53x / Grok 0.31x</sub> | — | 1016 | `newapi` · 国产模型 · OpenAI / GPT · Grok |
| 26 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1979ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Opus 5.5`<br/><sub>Claude 0.22x / GPT 0.05x / Gemini 0.18x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 27 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 2046ms | ¥6.68/$ (站内接口参考) | **0.12x** `Claude Opus 5.5`<br/><sub>Claude 0.23x / GPT 0.05x / Gemini 0.19x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 28 | [**AnyAIGC中转站**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 2138ms | ¥6.68/$ (站内接口参考) | **0.12x** `Claude Opus 5.5`<br/><sub>Claude 0.25x / GPT 0.05x / Gemini 0.20x</sub> | — | 290 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 29 | [**mnapi**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2483ms | ¥0.30/$ (简介提取参考) | **0.02x** `Claude Opus 5.5`<br/><sub>Claude 0.02x / GPT 0.39x / Gemini <0.01x</sub> | — | 258 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 30 | [**One API**](https://www.aiapipk.com/site/api.aabao.top/)<br/><sub>`api.aabao.top`</sub> | 🟢 2257ms | ¥1.0/$ (简介提取参考) | **0.28x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.08x / Grok 0.03x / GLM 0.31x</sub> | — | 263 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 2482ms | ¥6.70/$ (简介提取参考) | **0.19x** `Claude Opus 5.5`<br/><sub>Grok 0.03x</sub> | — | 278 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 3012ms | ¥6.68/$ (站内接口参考) | **0.11x** `Claude Opus 5.5`<br/><sub>Claude 0.21x / GPT 0.04x / Gemini 0.17x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 33 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 2972ms | ¥6.68/$ (站内接口参考) | **0.18x** `Claude Opus 5.5`<br/><sub>Claude 0.27x / GPT 0.07x / Gemini 0.29x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 34 | [**MaynorAPI**](https://www.aiapipk.com/site/apipro.maynor1024.live/)<br/><sub>`apipro.maynor1024.live`</sub> | 🟢 4847ms | ¥6.68/$ (站内接口参考) | **0.20x** `Claude Opus 5.5`<br/><sub>Claude 0.39x / GPT 0.08x / Gemini 0.32x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 35 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 4576ms | ¥1.0/$ (简介提取参考) | **0.24x** `Claude Opus 5.5`<br/><sub>Claude 0.24x / GPT 0.12x / Gemini 0.08x</sub> | — | 273 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**xiaojingai**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 2487ms | ¥1.0/$ (简介提取参考) | **0.06x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.25x / Qwen 2.61x</sub> | — | 168 | `newapi` · OpenAI / GPT · Gemini · 国产模型 |
| 37 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 2508ms | ¥1.0/$ (站长填报) | **0.23x** `Claude Opus 5.5`<br/><sub>Claude 0.23x / GPT <0.01x / Gemini 0.12x</sub> | — | 84 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 38 | [**CoreCode**](https://www.aiapipk.com/site/corecode.live/)<br/><sub>`corecode.live`</sub> | 🟢 1964ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.07x / GPT 0.07x / DeepSeek 1.19x</sub> | — | 46 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 39 | [**Burncloud**](https://www.aiapipk.com/site/ai.burncloud.com/)<br/><sub>`ai.burncloud.com`</sub> | 🟢 3955ms | ¥6.80/$ (站内接口参考) | **0.51x** `Claude Opus 5.5`<br/><sub>Claude 0.51x / Gemini 0.29x / DeepSeek 1.53x</sub> | — | 402 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**云兔 (YuntuToken)**](https://www.aiapipk.com/site/yuntuflow.com/)<br/><sub>`yuntuflow.com`</sub> | 🟢 1753ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5`<br/><sub>Claude 0.15x / GPT 0.05x / DeepSeek 0.50x</sub> | — | 38 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 41 | [**THQ API**](https://www.aiapipk.com/site/sub.thqllm.com/)<br/><sub>`sub.thqllm.com`</sub> | 🟢 1201ms | ¥1.0/$ (简介提取参考) | **0.02x** `Claude Opus 5.5`<br/><sub>Claude 0.01x / GPT 0.01x / Gemini 0.08x</sub> | — | 96 | `sub2api` · Claude · OpenAI / GPT · 编程专线 |
| 42 | [**钠API**](https://www.aiapipk.com/site/naapi.cc/)<br/><sub>`naapi.cc`</sub> | 🟢 4895ms | ¥0.30/$ (简介提取参考) | **0.81x** `Claude Opus 5.5`<br/><sub>Gemini 2.70x / DeepSeek 40.00x / Grok 0.45x</sub> | — | 459 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**kuaipao**](https://www.aiapipk.com/site/kuaipao.ai/)<br/><sub>`kuaipao.ai`</sub> | 🟢 2951ms | ¥0.40/$ (站内接口参考) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.18x / Gemini 0.06x / DeepSeek 0.91x</sub> | — | 126 | `newapi` · Claude · Gemini · Grok |
| 44 | [**BunnyClaude**](https://www.aiapipk.com/site/bunnyclaude.cc/)<br/><sub>`bunnyclaude.cc`</sub> | 🟢 1906ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5`<br/><sub>Claude 0.15x</sub> | — | 3 | `sub2api` · Claude · 按量计费 |
| 45 | [**itkk**](https://www.aiapipk.com/site/itkk.lol/)<br/><sub>`itkk.lol`</sub> | 🟢 1368ms | ¥6.72/$ (站内接口参考) | **0.56x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 0.56x / Grok 0.16x</sub> | — | 104 | `newapi` · Claude · Gemini · DeepSeek |
| 46 | [**9527code**](https://www.aiapipk.com/site/9527code.com/)<br/><sub>`9527code.com`</sub> | 🟢 5644ms | ¥1.0/$ (简介提取参考) | **0.05x** `Claude Opus 5.5`<br/><sub>Claude 0.22x / GPT 0.05x / Gemini 0.08x</sub> | — | 119 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 47 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1892ms | ¥1.0/$ (简介提取参考) | **1.69x** `DeepSeek-V4.1-Flash`<br/><sub>DeepSeek 1.69x</sub> | — | 376 | `newapi` · OpenAI / GPT · 支持发票 · 多模态 |
| 48 | [**yomiapi**](https://www.aiapipk.com/site/yomiapi.com/)<br/><sub>`yomiapi.com`</sub> | 🟢 1933ms | ¥6.95/$ (站内接口参考) | **0.06x** `GPT-6.2 Astra`<br/><sub>GPT 0.06x / DeepSeek 0.44x / GLM 0.62x</sub> | — | 68 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**llm-coding**](https://www.aiapipk.com/site/llm-coding.space/)<br/><sub>`llm-coding.space`</sub> | 🟢 2553ms | ¥1.0/$ (简介提取参考) | **0.02x** `Claude Opus 5.5`<br/><sub>Claude 0.02x / GPT 0.01x / Gemini 0.10x</sub> | — | 80 | `sub2api` · Grok · DeepSeek · 国产模型 |
| 50 | [**a6a**](https://www.aiapipk.com/site/a6a.app/)<br/><sub>`a6a.app`</sub> | 🟢 2764ms | ¥5.0/$ (站内接口参考) | **0.07x** `Claude Opus 5.5`<br/><sub>DeepSeek 0.83x / GLM 0.39x / Qwen 0.65x</sub> | — | 78 | `newapi` · Claude · OpenAI / GPT · Grok |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-05 07:33 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `gemini-4-hydrogen-medium` | 模型下架 | `在线` → `已下架` |
| 2026-12-05 07:33 UTC | [openai-labs.com](https://www.aiapipk.com/site/openai-labs.com/) | `全站` / `veo-3.1-fast` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:33 UTC | [qinzhiai.com](https://www.aiapipk.com/site/qinzhiai.com/) | `全站` / `deepseek-v4.1-flash-1017` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:32 UTC | [api.gemai.cc](https://www.aiapipk.com/site/api.gemai.cc/) | `全站` / `\[满血A\]gemini-3.1-pro-preview-thinking-512` | 模型下架 | `在线` → `已下架` |
| 2026-12-05 07:32 UTC | [api.gemai.cc](https://www.aiapipk.com/site/api.gemai.cc/) | `全站` / `\[满血A\]gemini-3.1-pro-preview-thinking-128` | 模型下架 | `在线` → `已下架` |
| 2026-12-05 07:32 UTC | [cottonapi.cloud](https://www.aiapipk.com/site/cottonapi.cloud/) | `全站` / `GLM-4-Flash-250414` | 模型下架 | `在线` → `已下架` |
| 2026-12-05 07:31 UTC | [mzhcloud.com](https://www.aiapipk.com/site/mzhcloud.com/) | `全站` / `qwen4-max` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [mzhcloud.com](https://www.aiapipk.com/site/mzhcloud.com/) | `全站` / `deepseek-v3.2` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [mzhcloud.com](https://www.aiapipk.com/site/mzhcloud.com/) | `全站` / `qwen3.8-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [mzhcloud.com](https://www.aiapipk.com/site/mzhcloud.com/) | `全站` / `qwen3.8-max-0902` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [mzhcloud.com](https://www.aiapipk.com/site/mzhcloud.com/) | `全站` / `minimax-m2.7` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [api.shiyun.io](https://www.aiapipk.com/site/api.shiyun.io/) | `全站` / `veo3.1-lite` | 模型下架 | `在线` → `已下架` |
| 2026-12-05 07:31 UTC | [api.shiyun.io](https://www.aiapipk.com/site/api.shiyun.io/) | `全站` / `claude-fable-5-1` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [api.shiyun.io](https://www.aiapipk.com/site/api.shiyun.io/) | `全站` / `claude-fable-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [api.shiyun.io](https://www.aiapipk.com/site/api.shiyun.io/) | `全站` / `claude-sonnet-4-5-20250929` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [api.shiyun.io](https://www.aiapipk.com/site/api.shiyun.io/) | `全站` / `claude-opus-4-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [api.shiyun.io](https://www.aiapipk.com/site/api.shiyun.io/) | `全站` / `claude-fable-5-2` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [kimera.cc](https://www.aiapipk.com/site/kimera.cc/) | `全站` / `minimax-m4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-05 07:31 UTC | [api.yisama.asia](https://www.aiapipk.com/site/api.yisama.asia/) | `全站` / `claude-sonnet-4-5-20250929` | 模型下架 | `在线` → `已下架` |
| 2026-12-05 07:31 UTC | [api.yisama.asia](https://www.aiapipk.com/site/api.yisama.asia/) | `全站` / `claude-sonnet-4-6` | 模型下架 | `在线` → `已下架` |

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
