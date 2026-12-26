# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--26-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-26 07:19 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **710** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **521** / 18 / 171 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **328** / 240 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **50 站 / 97 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **58 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 381 · 降价 367 · 上新 2016 · 下架 1301** | 覆盖 389 站 / 6396 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 4308ms | ¥1.50/$ (平台已核实) | **0.13x** `Grok 4.20`<br/><sub>Grok 0.13x / GLM 1.55x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4962ms · 57.4 tok/s</sub> | 977 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 2 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1392ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.02x / Gemini 0.05x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 5352ms · 162.5 tok/s</sub> | 142 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |
| 3 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 2806ms | ¥3.33/$ (站长填报) | **0.30x** `Grok 4.20`<br/><sub>Grok 0.30x / Qwen 2.99x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4962ms · 57.4 tok/s</sub> | 977 | `newapi` · 支持发票 · OpenAI / GPT · 国产模型 |
| 4 | [**Vector**](https://www.aiapipk.com/site/huablog.org/)<br/><sub>`huablog.org`</sub> | 🟢 1475ms | ¥1.0/$ (站长填报) | **0.18x** `Claude Opus 5.6`<br/><sub>Claude 0.18x / GPT 0.04x / Gemini 0.13x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 5840ms · 61.4 tok/s</sub> | 116 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 5 | [**真API (ZhenAPI)**](https://www.aiapipk.com/site/zhenapi.ai/)<br/><sub>`zhenapi.ai`</sub> | 🟢 1622ms | ¥1.0/$ (站长填报) | **0.34x** `Claude Opus 5.6`<br/><sub>Claude 0.34x / GPT 0.07x / Gemini 0.10x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3245ms · 70.5 tok/s</sub> | 88 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 6 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1672ms | ¥7.0/$ (站长填报) | **0.02x** `GPT-6.3 Astra`<br/><sub>GPT 0.02x / Qwen 0.03x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3412ms · 196.8 tok/s</sub> | 38 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 7 | [**柚刻算力**](https://www.aiapipk.com/site/youke.nyoru.com/)<br/><sub>`youke.nyoru.com`</sub> | 🟢 1682ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT <0.01x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 6395ms · 45.5 tok/s</sub> | 31 | `newapi` · Claude · OpenAI / GPT · 按量计费 |
| 8 | [**灵渠 AI 网关**](https://www.aiapipk.com/site/lingqu.io/)<br/><sub>`lingqu.io`</sub> | 🟢 2676ms | ¥6.68/$ (站长填报) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.20x / Gemini 0.20x</sub> | **近期抽测正常**<br/><sub>91.7% · TTFT 3138ms · 104.8 tok/s</sub> | 52 | `custom` · Claude · OpenAI / GPT · Gemini |
| 9 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 2076ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.6`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 1.34x</sub> | **近期抽测正常**<br/><sub>75.0% · TTFT 6220ms · 179.4 tok/s</sub> | 283 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 10 | [**创想ai**](https://www.aiapipk.com/site/vapi.chuangxiangai.asia/)<br/><sub>`vapi.chuangxiangai.asia`</sub> | 🟢 1433ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3866ms · 49.1 tok/s</sub> | 185 | `sub2api` · Claude · OpenAI / GPT · 国产模型 |
| 11 | [**ycore-api**](https://www.aiapipk.com/site/sub.nyoru.com/)<br/><sub>`sub.nyoru.com`</sub> | 🟢 3001ms | ¥1.0/$ (站长填报) | **<0.01x** `GPT-6.2 Sol`<br/><sub>GPT <0.01x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 6395ms · 45.5 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 12 | [**天空属于哈夫克**](https://www.aiapipk.com/site/ai.hafuke001.top/)<br/><sub>`ai.hafuke001.top`</sub> | 🟢 2776ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 7003ms · 65.4 tok/s</sub> | — | `sub2api` · OpenAI / GPT · 按量计费 |
| 13 | [**gptgod**](https://www.aiapipk.com/site/gptgod.cloud/)<br/><sub>`gptgod.cloud`</sub> | 🟢 1572ms | ¥0.60/$ (平台已核实) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.09x</sub> | **服务异常**<br/><sub>50.0%</sub> | 453 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 14 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 1655ms | ¥1.0/$ (平台已核实) | **0.27x** `Gemini 4 Carbon`<br/><sub>Gemini 0.27x / DeepSeek 2.10x / GLM 1.83x</sub> | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 15 | [**openaiLabs**](https://www.aiapipk.com/site/openai-labs.com/)<br/><sub>`openai-labs.com`</sub> | 🟢 2449ms | ¥0.50/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.07x / GPT 0.03x / Gemini 0.03x</sub> | — | 290 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 16 | [**xiaojing**](https://www.aiapipk.com/site/open.xiaojingai.com/)<br/><sub>`open.xiaojingai.com`</sub> | 🟢 1758ms | ¥1.0/$ (平台已核实) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 0.39x / GLM 0.62x / Qwen 2.59x</sub> | — | 168 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 17 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 2619ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.30x</sub> | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 18 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 3501ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | **抽测有异常**<br/><sub>75.0% · TTFT 4125ms · 211.1 tok/s</sub> | 783 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 19 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1242ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.6`<br/><sub>Claude 0.07x / GPT <0.01x / Gemini 0.07x</sub> | — | 292 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 20 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1754ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.6`<br/><sub>Claude 0.12x / GPT 0.67x / Gemini 0.13x</sub> | **签名校验异常**<br/><sub>58.3% · TTFT 3432ms · 100.1 tok/s</sub> | 248 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 21 | [**996444**](https://www.aiapipk.com/site/api.996444.cn/)<br/><sub>`api.996444.cn`</sub> | 🟢 2253ms | ¥0.40/$ (平台已核实) | **0.04x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.04x / DeepSeek 0.20x / Grok 0.01x</sub> | — | 97 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 22 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 1790ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.6`<br/><sub>Claude 0.36x / GPT 0.53x / Gemini 1.15x</sub> | — | 283 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 23 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1946ms | ¥1.0/$ (站长填报) | **0.14x** `Claude Opus 5.6`<br/><sub>Claude 0.14x / GPT 0.11x / Gemini 0.12x</sub> | **额外上下文注入**<br/><sub>92.0% · TTFT 3215ms · 54.4 tok/s</sub> | 186 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 24 | [**nekoapi**](https://www.aiapipk.com/site/api.nekoapi.com/)<br/><sub>`api.nekoapi.com`</sub> | 🟢 2204ms | ¥2.0/$ (平台已核实) | **0.51x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 2.37x / GLM 4.07x / Kimi 2.00x</sub> | — | 122 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 25 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1313ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.6`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 162 | `newapi` · 国产模型 · 免费额度 · 支持发票 |
| 26 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 2103ms | ¥6.80/$ (站长填报) | **0.36x** `Claude Opus 5.6`<br/><sub>Claude 0.36x / GPT 0.12x / Gemini 0.49x</sub> | — | 278 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 27 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 2317ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 283 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 28 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 1637ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.6`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **抽测有异常**<br/><sub>50.0% · TTFT 5649ms · 52.4 tok/s</sub> | 134 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 29 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1505ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.6`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.05x</sub> | 🔑 已验 Key | 128 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 30 | [**DeepRouter**](https://www.aiapipk.com/site/deeprouter.top/)<br/><sub>`deeprouter.top`</sub> | 🟢 1797ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Grok 1.02x / GLM 1.04x / Kimi 2.02x</sub> | — | 134 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**sbgpt**](https://www.aiapipk.com/site/go.sbgpt.site/)<br/><sub>`go.sbgpt.site`</sub> | 🟢 1212ms | ¥0.30/$ (平台已核实) | — | — | 477 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 32 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1675ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.08x</sub> | — | 118 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 33 | [**EMOAI**](https://www.aiapipk.com/site/emooo.cc/)<br/><sub>`emooo.cc`</sub> | 🟢 1286ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT <0.01x / Gemini 0.09x</sub> | — | 102 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 34 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1536ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.6`<br/><sub>Claude 0.04x / GPT 0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 98 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 35 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1433ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.06x</sub> | 🔑 已验 Key | 100 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 36 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1971ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / DeepSeek 1.58x / GLM 1.02x</sub> | — | 499 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 37 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1513ms | ¥1.0/$ (简介标注) | **0.30x** `Claude Opus 5.6`<br/><sub>Claude 0.30x / GPT 0.30x / Gemini 0.30x</sub> | — | 340 | `newapi` · 国产模型 · OpenAI / GPT · Claude |
| 38 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 2046ms | ¥0.40/$ (简介标注) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 0.11x / Grok 0.03x / GLM 0.81x</sub> | — | 247 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1874ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.6`<br/><sub>Claude 0.12x / GPT 0.01x / Gemini 0.10x</sub> | **服务异常**<br/><sub>80.0% · TTFT 234113ms · 1863.7 tok/s</sub> | 105 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 40 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1573ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 1.15x</sub> | — | 283 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**Byesu**](https://www.aiapipk.com/site/byesu.com/)<br/><sub>`byesu.com`</sub> | 🟢 1886ms | ¥6.70/$ (站长填报) | **0.20x** `Claude Opus 5.6`<br/><sub>Claude 0.20x / GPT 0.40x / Gemini 0.13x</sub> | 🔑 已验 Key | 108 | `newapi` · DeepSeek · 国产模型 · Gemini |
| 42 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1478ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 89 | `sub2api` · OpenAI / GPT · Claude · Grok |
| 43 | [**Openana**](https://www.aiapipk.com/site/openana.ccwu.cc/)<br/><sub>`openana.ccwu.cc`</sub> | 🟢 1749ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.09x</sub> | — | 94 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 44 | [**AiTrst**](https://www.aiapipk.com/site/aitrst.com/)<br/><sub>`aitrst.com`</sub> | 🟢 1522ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek V4.1 / V4 Pro`<br/><sub>DeepSeek 0.04x</sub> | — | 82 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1687ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 1.15x</sub> | 🔑 已验 Key | 283 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**yunai**](https://www.aiapipk.com/site/new.yunai.link/)<br/><sub>`new.yunai.link`</sub> | 🟢 2221ms | ¥0.50/$ (平台已核实) | **<0.01x** `Grok 4.20`<br/><sub>DeepSeek 0.04x / Grok <0.01x / Qwen 0.03x</sub> | — | 224 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 47 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 2204ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 2.97x / Grok 0.15x</sub> | — | 351 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 48 | [**施工ai**](https://www.aiapipk.com/site/shigong.xin/)<br/><sub>`shigong.xin`</sub> | 🟢 1892ms | ¥0.30/$ (站长填报) | **0.04x** `Claude Opus 5.6`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.03x</sub> | — | 87 | `sub2api` · Claude · OpenAI / GPT · Grok |
| 49 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1825ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.6`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 283 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**NOVA AI**](https://www.aiapipk.com/site/aitk.lol/)<br/><sub>`aitk.lol`</sub> | 🟢 2098ms | ¥1.0/$ (站长填报) | **0.21x** `Claude Opus 5.5 / Fable 5.2` | — | 102 | `newapi` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-26 04:33 UTC | [nexotoken.net](https://www.aiapipk.com/site/nexotoken.net/) | `全站` / `gpt-5.6-terra` | 模型下架 | `在线` → `已下架` |
| 2026-12-26 04:33 UTC | [nexotoken.net](https://www.aiapipk.com/site/nexotoken.net/) | `全站` / `gpt-5.6-sol` | 模型下架 | `在线` → `已下架` |
| 2026-12-26 04:32 UTC | [itkk.lol](https://www.aiapipk.com/site/itkk.lol/) | `全站` / `gemini-3.1-flash-lite` | 模型下架 | `在线` → `已下架` |
| 2026-12-26 04:32 UTC | [foxrouter.org](https://www.aiapipk.com/site/foxrouter.org/) | `全站` / `claude-haiku-5.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:32 UTC | [foxrouter.org](https://www.aiapipk.com/site/foxrouter.org/) | `全站` / `claude-opus-4-1-20250805` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:32 UTC | [foxrouter.org](https://www.aiapipk.com/site/foxrouter.org/) | `全站` / `gemini-3.1-pro-preview` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:32 UTC | [foxrouter.org](https://www.aiapipk.com/site/foxrouter.org/) | `全站` / `gemini-4-hydrogen` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:31 UTC | [daiapi.com](https://www.aiapipk.com/site/daiapi.com/) | `全站` / `\[次\]\[A\]gemini-4-argon` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:31 UTC | [codexhot.com](https://www.aiapipk.com/site/codexhot.com/) | `gpt福利组` / `gpt-6-astra` | 模型涨价 | `$0.4/1M` → `$0.5/1M` (+25%) |
| 2026-12-26 04:31 UTC | [codexhot.com](https://www.aiapipk.com/site/codexhot.com/) | `gpt福利组` / `gpt-6` | 模型涨价 | `$0.4/1M` → `$0.5/1M` (+25%) |
| 2026-12-26 04:31 UTC | [codexhot.com](https://www.aiapipk.com/site/codexhot.com/) | `gpt福利组` / `gpt-5.6-terra` | 模型涨价 | `$0.08/1M` → `$0.1/1M` (+25%) |
| 2026-12-26 04:31 UTC | [codexhot.com](https://www.aiapipk.com/site/codexhot.com/) | `gpt福利组` / `gpt-5.6-sol` | 模型涨价 | `$0.2/1M` → `$0.25/1M` (+25%) |
| 2026-12-26 04:31 UTC | [codexhot.com](https://www.aiapipk.com/site/codexhot.com/) | `gpt福利组` / `gpt-5.6` | 模型涨价 | `$0.2/1M` → `$0.25/1M` (+25%) |
| 2026-12-26 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `claude-fable-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-5.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `gpt-4o-all-c` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `claude-opus-5-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:31 UTC | [cnapi.kksj.org](https://www.aiapipk.com/site/cnapi.kksj.org/) | `全站` / `claude-opus-4-8` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-26 04:31 UTC | [arcaiapi.com](https://www.aiapipk.com/site/arcaiapi.com/) | `深度求索｜DeepSeek 自部署无甲` / `deepseek-v4.1-flash-1214-abliterated` | 模型降价 | `$2.145/1M` → `$1.56/1M` (-27%) |
| 2026-12-26 04:30 UTC | [anyaigc.ai](https://www.aiapipk.com/site/anyaigc.ai/) | `全站` / `gpt-4o-mini-tts` | 新模型上架 | `未上架` → `新上架` |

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
