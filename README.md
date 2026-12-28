# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--28-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-28 08:13 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **741** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **569** / 2 / 170 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **328** / 223 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **54 站 / 113 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **58 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 425 · 降价 409 · 上新 2173 · 下架 1280** | 覆盖 411 站 / 6633 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1610ms | ¥3.33/$ (站长填报) | **0.50x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 1.96x / Grok 0.51x / Kimi 3.32x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4067ms · 44.4 tok/s</sub> | 977 | `newapi` · 支持发票 · 国产模型 · OpenAI / GPT |
| 2 | [**Vector**](https://www.aiapipk.com/site/huablog.org/)<br/><sub>`huablog.org`</sub> | 🟢 1386ms | ¥1.0/$ (站长填报) | **0.18x** `Claude Opus 5.6`<br/><sub>Claude 0.18x / GPT 0.04x / Gemini 0.13x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 4927ms · 52.5 tok/s</sub> | 129 | `newapi` · DeepSeek · OpenAI / GPT · Claude |
| 3 | [**真API (ZhenAPI)**](https://www.aiapipk.com/site/zhenapi.ai/)<br/><sub>`zhenapi.ai`</sub> | 🟢 1240ms | ¥1.0/$ (站长填报) | **0.34x** `Claude Opus 5.6`<br/><sub>Claude 0.34x / GPT 0.07x / Gemini 0.10x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3517ms · 69.3 tok/s</sub> | 88 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 4 | [**ShineO OpenAPI**](https://www.aiapipk.com/site/openapi.shineo.app/)<br/><sub>`openapi.shineo.app`</sub> | 🟢 1497ms | ¥1.0/$ (站长填报) | **0.14x** `Claude Opus 5.6`<br/><sub>Claude 0.14x / GPT <0.01x / Gemini 0.06x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 10264ms · 66.8 tok/s</sub> | 32 | `sub2api` · OpenAI / GPT · Claude · Gemini |
| 5 | [**NoMiss API**](https://www.aiapipk.com/site/nomissapi.com/)<br/><sub>`nomissapi.com`</sub> | 🟢 1496ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>GPT 0.09x / Gemini 0.15x / DeepSeek 2.74x</sub> | **近期抽测正常**<br/><sub>91.7% · TTFT 15133ms · 73.0 tok/s</sub> | 64 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 6 | [**Clawport**](https://www.aiapipk.com/site/clawport.app/)<br/><sub>`clawport.app`</sub> | 🟢 1499ms | ¥3.07/$ (官网按量充值，任意金额档) | **0.46x** `Claude Opus 5.6`<br/><sub>Claude 0.46x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 2077ms · 117.9 tok/s</sub> | 10 | `newapi` · Claude · 编程专线 · 按量计费 |
| 7 | [**星湾中转**](https://www.aiapipk.com/site/xingwan.store/)<br/><sub>`xingwan.store`</sub> | 🟢 1215ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 2217ms · 62.3 tok/s</sub> | 47 | `newapi` · OpenAI / GPT · 按量计费 · Claude |
| 8 | [**Tokenduo**](https://www.aiapipk.com/site/tokenduo.cn/)<br/><sub>`tokenduo.cn`</sub> | 🟢 3677ms | ¥1.0/$ (站长填报) | **0.69x** `DeepSeek V4.1 / V4 Pro`<br/><sub>DeepSeek 0.69x / GLM 2.03x / Qwen 1.52x</sub> | **近期抽测正常**<br/><sub>83.3% · TTFT 5564ms · 242.1 tok/s</sub> | 85 | `newapi` · DeepSeek · 国产模型 · 套餐/月卡 |
| 9 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2534ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4067ms · 44.4 tok/s</sub> | 977 | `newapi` · OpenAI / GPT · 国产模型 · 多模态 |
| 10 | [**灵码Hiddencode**](https://www.aiapipk.com/site/api.hiddencode.top/)<br/><sub>`api.hiddencode.top`</sub> | 🟢 1473ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 5397ms · 64.1 tok/s</sub> | — | `sub2api` · OpenAI / GPT · 多模态 · Claude |
| 11 | [**TokenMigo**](https://www.aiapipk.com/site/tokenmigo.com/)<br/><sub>`tokenmigo.com`</sub> | 🟢 1480ms | ¥6.70/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 12855ms · 51.1 tok/s</sub> | — | `custom` · OpenAI / GPT · Gemini · DeepSeek |
| 12 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1551ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.30x</sub> | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2109ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | **服务异常**<br/><sub>75.0% · TTFT 2763ms · 174.7 tok/s</sub> | 783 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 14 | [**Nexrel**](https://www.aiapipk.com/site/api.nexrel.top/)<br/><sub>`api.nexrel.top`</sub> | 🟢 1222ms | ¥1.0/$ (站长填报) | **0.06x** `Gemini 4 Carbon`<br/><sub>Gemini 0.06x / DeepSeek 0.10x</sub> | — | 290 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 15 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1229ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.6`<br/><sub>Claude 0.09x / GPT <0.01x / Gemini 0.07x</sub> | — | 293 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 16 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1373ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.6`<br/><sub>Claude 0.12x / GPT 0.67x / Gemini 0.09x</sub> | 🔑 已验 Key | 207 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 17 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1314ms | ¥1.0/$ (站长填报) | **0.14x** `Claude Opus 5.6`<br/><sub>Claude 0.14x / GPT 0.07x / Gemini 0.12x</sub> | **额外上下文注入**<br/><sub>86.7% · TTFT 6889ms · 71.6 tok/s</sub> | 186 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 18 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1329ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.6`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 1.34x</sub> | **抽测有异常**<br/><sub>16.7% · TTFT 60131ms · 7714.6 tok/s</sub> | 285 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 19 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1492ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 285 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 20 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 1729ms | ¥6.80/$ (站长填报) | **0.30x** `Claude Opus 5.6`<br/><sub>Claude 0.30x / GPT 0.07x / Gemini 0.49x</sub> | — | 329 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 21 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 1743ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.6`<br/><sub>Claude 0.36x / GPT 0.53x / Gemini 1.15x</sub> | — | 285 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 22 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1330ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.6`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 166 | `newapi` · 国产模型 · 免费额度 · 支持发票 |
| 23 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1621ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.02x / Gemini 0.05x</sub> | **抽测有异常**<br/><sub>83.3% · TTFT 3109ms · 202.8 tok/s</sub> | 142 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |
| 24 | [**DeepRouter**](https://www.aiapipk.com/site/deeprouter.top/)<br/><sub>`deeprouter.top`</sub> | 🟢 1182ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Grok 1.02x / GLM 1.04x / Kimi 2.02x</sub> | — | 131 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 25 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 1641ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.6`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **抽测有异常**<br/><sub>83.3% · TTFT 4192ms · 50.2 tok/s</sub> | 135 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 26 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1284ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.6`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.05x</sub> | 🔑 已验 Key | 121 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 27 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1217ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / GLM 1.02x / Qwen 0.85x</sub> | — | 525 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 28 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1222ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.06x</sub> | 🔑 已验 Key | 104 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 29 | [**ThinkWeft**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1341ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.6`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 105 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 30 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1423ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.6`<br/><sub>Claude 0.12x / GPT 0.01x / Gemini 0.10x</sub> | **额外上下文注入**<br/><sub>100.0% · TTFT 4166ms · 57.4 tok/s</sub> | 105 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 31 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1635ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 1.80x / Grok 0.15x</sub> | — | 347 | `newapi` · OpenAI / GPT · 支持发票 · Claude |
| 32 | [**Byesu**](https://www.aiapipk.com/site/byesu.com/)<br/><sub>`byesu.com`</sub> | 🟢 1608ms | ¥6.70/$ (站长填报) | **0.20x** `Claude Opus 5.6`<br/><sub>Claude 0.20x / GPT 0.40x / Gemini 0.13x</sub> | 🔑 已验 Key | 108 | `newapi` · Claude · Gemini · Grok |
| 33 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1219ms | ¥1.0/$ (站长填报) | **0.25x** `Claude Opus 5.6`<br/><sub>Claude 0.25x / GPT 0.04x / Gemini 0.12x</sub> | — | 98 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 34 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1325ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.6`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 1.20x</sub> | — | 285 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 35 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1236ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 89 | `sub2api` · OpenAI / GPT · Grok · DeepSeek |
| 36 | [**玄枢AI**](https://www.aiapipk.com/site/xuanshutang.com/)<br/><sub>`xuanshutang.com`</sub> | 🟢 2204ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.6`<br/><sub>Claude 0.09x / Gemini 0.11x / DeepSeek 0.14x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1426ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 1.15x</sub> | — | 285 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1730ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>GPT 0.15x / Gemini 0.15x / DeepSeek 0.51x</sub> | — | 205 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1846ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 3.55x / Grok 0.07x / GLM 2.04x</sub> | — | 248 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1419ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.6`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 285 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 1290ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT 0.01x / Gemini 0.06x</sub> | **额外上下文注入**<br/><sub>86.7% · TTFT 5388ms · 56.1 tok/s</sub> | 86 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 1325ms | ¥6.69/$ (官网读取) | **0.44x** `Claude Opus 5.6`<br/><sub>Claude 0.44x / GPT 0.44x / Gemini 0.30x</sub> | — | 285 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**Ai Trst**](https://www.aiapipk.com/site/aitrst.com/)<br/><sub>`aitrst.com`</sub> | 🟢 1423ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek V4.1 / V4 Pro`<br/><sub>DeepSeek 0.04x / Kimi <0.01x</sub> | **额外上下文注入**<br/><sub>72.2% · TTFT 31025ms · 172.2 tok/s</sub> | 83 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1607ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 1.15x</sub> | 🔑 已验 Key | 285 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**NOVA AI**](https://www.aiapipk.com/site/aitk.lol/)<br/><sub>`aitk.lol`</sub> | 🟢 1656ms | ¥1.0/$ (站长填报) | **0.21x** `Claude Opus 5.5 / Fable 5.2` | — | 100 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 1574ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>GPT 0.04x / Gemini 0.07x / DeepSeek 0.10x</sub> | 🔑 已验 Key | 84 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 47 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1805ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.6`<br/><sub>Claude 0.04x / GPT 0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 89 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 48 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1808ms | ¥1.0/$ (站长填报) | **0.03x** `Grok 4.20`<br/><sub>DeepSeek 0.35x / Grok 0.03x / Qwen 0.18x</sub> | 🔑 已验 Key | 88 | `newapi` · 支持发票 · DeepSeek · 国产模型 |
| 49 | [**万模夜总汇（Token-Fox）**](https://www.aiapipk.com/site/sub-fox.aiw520.com/)<br/><sub>`sub-fox.aiw520.com`</sub> | 🟢 1569ms | ¥1.0/$ (站长填报) | **0.19x** `Claude Opus 5.6`<br/><sub>Claude 0.19x / GPT 0.06x / Gemini 0.10x</sub> | 🔑 已验 Key | 91 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 50 | [**施工ai**](https://www.aiapipk.com/site/shigong.xin/)<br/><sub>`shigong.xin`</sub> | 🟢 1824ms | ¥0.30/$ (站长填报) | **0.04x** `Claude Opus 5.6`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.03x</sub> | — | 87 | `sub2api` · Claude · OpenAI / GPT · Grok |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-28 07:34 UTC | [wokey.ai](https://www.aiapipk.com/site/wokey.ai/) | `全站` / `gemini-3.8-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-28 07:34 UTC | [wochirou.com](https://www.aiapipk.com/site/wochirou.com/) | `全站` / `gemini-3.6-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:34 UTC | [wochirou.com](https://www.aiapipk.com/site/wochirou.com/) | `全站` / `gemini-3.5-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:34 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `AWS Quick企业版` | 倍率下调 | `0.15x` → `0.1x` (-33%) |
| 2026-12-28 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `deepseek-v4.1-flash-1214` | 模型降价 | `$0.009/1M` → `$0.006/1M` (-33%) |
| 2026-12-28 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `claude-sonnet-4.5` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `claude-sonnet-4` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `claude-haiku-4.5` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:33 UTC | [runapi.co](https://www.aiapipk.com/site/runapi.co/) | `全站` / `claude-sonnet-4-6-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:33 UTC | [runapi.co](https://www.aiapipk.com/site/runapi.co/) | `全站` / `claude-sonnet-4-5-20250929-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:33 UTC | [runapi.co](https://www.aiapipk.com/site/runapi.co/) | `全站` / `claude-opus-4-6-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:33 UTC | [runapi.co](https://www.aiapipk.com/site/runapi.co/) | `全站` / `claude-opus-4-5-20251101-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:33 UTC | [runapi.co](https://www.aiapipk.com/site/runapi.co/) | `全站` / `claude-haiku-4-5-20251001-thinking` | 模型下架 | `在线` → `已下架` |
| 2026-12-28 07:32 UTC | [onetoken.one](https://www.aiapipk.com/site/onetoken.one/) | `全站` / `glm-5.3-zbs` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-28 07:32 UTC | [menghuan.si](https://www.aiapipk.com/site/menghuan.si/) | `全站` / `gemini-3.5-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-28 07:32 UTC | [menghuan.si](https://www.aiapipk.com/site/menghuan.si/) | `全站` / `gemini-3.1-flash-lite-preview` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-28 07:32 UTC | [menghuan.si](https://www.aiapipk.com/site/menghuan.si/) | `全站` / `gemini-3-flash-preview` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-28 07:32 UTC | [litehub.cc](https://www.aiapipk.com/site/litehub.cc/) | `GPT-Pro 福利` | 倍率下调 | `0.16x` → `0.14x` (-12%) |
| 2026-12-28 07:32 UTC | [kokomi-api.com](https://www.aiapipk.com/site/kokomi-api.com/) | `claudecheap` / `claude-opus-5` | 模型涨价 | `$1/1M` → `$5/1M` (+400%) |
| 2026-12-28 07:32 UTC | [itkk.lol](https://www.aiapipk.com/site/itkk.lol/) | `全站` / `gemini-3.1-pro-preview` | 模型下架 | `在线` → `已下架` |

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
