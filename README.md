# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--29-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-29 08:11 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **754** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **584** / 3 / 167 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **340** / 230 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **63 站 / 135 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **58 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 439 · 降价 400 · 上新 2149 · 下架 1302** | 覆盖 424 站 / 6794 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**云舟API**](https://www.aiapipk.com/site/yzapi.dev/)<br/><sub>`yzapi.dev`</sub> | 🟢 1199ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT <0.01x / Gemini 0.04x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 9616ms · 65.6 tok/s</sub> | 59 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 2 | [**创想ai**](https://www.aiapipk.com/site/vapi.chuangxiangai.asia/)<br/><sub>`vapi.chuangxiangai.asia`</sub> | 🟢 1223ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4092ms · 51.0 tok/s</sub> | 186 | `sub2api` · Claude · OpenAI / GPT · 国产模型 |
| 3 | [**叙鸥·Xuo**](https://www.aiapipk.com/site/api.xuo.cc/)<br/><sub>`api.xuo.cc`</sub> | 🟢 2139ms | ¥7.30/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 38829ms · 87.3 tok/s</sub> | 45 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 4 | [**威科API**](https://www.aiapipk.com/site/line1.weidongtech.cn/)<br/><sub>`line1.weidongtech.cn`</sub> | 🟢 2399ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 5176ms · 101.7 tok/s</sub> | 14 | `newapi` · OpenAI / GPT · DeepSeek · 国产模型 |
| 5 | [**星湾中转**](https://www.aiapipk.com/site/xingwan.store/)<br/><sub>`xingwan.store`</sub> | 🟢 1243ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>75.0% · TTFT 2121ms · 67.8 tok/s</sub> | 47 | `newapi` · OpenAI / GPT · 按量计费 · Claude |
| 6 | [**TokenMigo**](https://www.aiapipk.com/site/tokenmigo.com/)<br/><sub>`tokenmigo.com`</sub> | 🟢 1664ms | ¥6.70/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 16498ms · 52.8 tok/s</sub> | — | `custom` · OpenAI / GPT · Gemini · DeepSeek |
| 7 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1583ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.30x</sub> | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 8 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2128ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | **样本不足**<br/><sub>100.0% · TTFT 2972ms · 179.1 tok/s</sub> | 783 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 9 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1308ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.6`<br/><sub>Claude 0.12x / GPT 0.30x / Gemini 0.09x</sub> | **样本不足**<br/><sub>100.0% · TTFT 2696ms · 217.0 tok/s</sub> | 213 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 10 | [**APIJD**](https://www.aiapipk.com/site/ai.njdcn.com/)<br/><sub>`ai.njdcn.com`</sub> | 🟢 1512ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 0.14x / GLM 0.78x / Qwen 0.30x</sub> | — | 217 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 11 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1507ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.6`<br/><sub>Claude 0.09x / GPT <0.01x / Gemini 0.07x</sub> | — | 294 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 12 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1210ms | ¥3.33/$ (站长填报) | **0.30x** `Grok 4.20`<br/><sub>Claude 0.50x / Gemini 1.12x / DeepSeek 1.96x</sub> | **样本不足**<br/><sub>100.0% · TTFT 4060ms · 50.0 tok/s</sub> | 979 | `newapi` · 支持发票 · OpenAI / GPT · Grok |
| 13 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1276ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 280 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 14 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1273ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.6`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 1.34x</sub> | **服务异常**<br/><sub>75.0% · TTFT 73119ms · 6798.9 tok/s</sub> | 280 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 15 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1632ms | ¥1.0/$ (站长填报) | **0.14x** `Claude Opus 5.6`<br/><sub>Claude 0.14x / GPT 0.11x / Gemini 0.12x</sub> | **样本不足**<br/><sub>85.0% · TTFT 50077ms · 3106.1 tok/s</sub> | 184 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 16 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 1761ms | ¥6.80/$ (站长填报) | **0.30x** `Claude Opus 5.6`<br/><sub>Claude 0.30x / GPT 0.07x / Gemini 0.49x</sub> | — | 325 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 17 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 1773ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.6`<br/><sub>Claude 0.36x / GPT 0.53x / Gemini 1.15x</sub> | — | 280 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 18 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1590ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.6`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 160 | `newapi` · 国产模型 · 免费额度 · 支持发票 |
| 19 | [**Nexrel**](https://www.aiapipk.com/site/api.nexrel.top/)<br/><sub>`api.nexrel.top`</sub> | 🟢 3349ms | ¥1.0/$ (站长填报) | **0.06x** `Gemini 4 Carbon`<br/><sub>Gemini 0.06x / DeepSeek 0.09x</sub> | — | 293 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 20 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1473ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.02x / Gemini 0.05x</sub> | **抽测有异常**<br/><sub>75.0% · TTFT 2784ms · 200.6 tok/s</sub> | 142 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |
| 21 | [**DeepRouter**](https://www.aiapipk.com/site/deeprouter.top/)<br/><sub>`deeprouter.top`</sub> | 🟢 1299ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Grok 1.02x / GLM 1.04x / Kimi 1.00x</sub> | — | 126 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 22 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 1846ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.6`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **样本不足**<br/><sub>100.0% · TTFT 4099ms · 41.1 tok/s</sub> | 136 | `sub2api` · OpenAI / GPT · Claude · DeepSeek |
| 23 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1252ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.6`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.05x</sub> | 🔑 已验 Key | 120 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 24 | [**玄枢AI**](https://www.aiapipk.com/site/xuanshutang.com/)<br/><sub>`xuanshutang.com`</sub> | 🟢 1166ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.6`<br/><sub>Claude 0.09x / Gemini 0.11x / DeepSeek 0.14x</sub> | — | 110 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 25 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1266ms | ¥0.50/$ (简介标注) | **0.07x** `Gemini 4 Carbon`<br/><sub>Gemini 0.07x / GLM 0.52x / Qwen 0.85x</sub> | — | 525 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 26 | [**EMOAI**](https://www.aiapipk.com/site/emooo.cc/)<br/><sub>`emooo.cc`</sub> | 🟢 1192ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT 0.04x / Gemini 0.09x</sub> | — | 106 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 27 | [**Vector**](https://www.aiapipk.com/site/huablog.org/)<br/><sub>`huablog.org`</sub> | 🟢 1844ms | ¥1.0/$ (站长填报) | **0.18x** `Claude Opus 5.6`<br/><sub>Claude 0.18x / GPT 0.04x / Gemini 0.13x</sub> | **样本不足**<br/><sub>100.0% · TTFT 4764ms · 54.6 tok/s</sub> | 130 | `newapi` · 多模态 · OpenAI / GPT · Grok |
| 28 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 1319ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.06x</sub> | 🔑 已验 Key | 104 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 29 | [**ThinkWeft**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1254ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.6`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 100 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 30 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 1655ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.6`<br/><sub>Claude 0.04x / GPT 0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 103 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 31 | [**拓元 AI**](https://www.aiapipk.com/site/tuoyuanai.cn/)<br/><sub>`tuoyuanai.cn`</sub> | 🟢 1703ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.03x / Gemini 0.10x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1572ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.6`<br/><sub>Claude 0.12x / GPT 0.01x / Gemini 0.10x</sub> | **额外上下文注入**<br/><sub>100.0% · TTFT 4368ms · 47.7 tok/s</sub> | 105 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 33 | [**Ai Trst**](https://www.aiapipk.com/site/aitrst.com/)<br/><sub>`aitrst.com`</sub> | 🟢 1287ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek V4.1 / V4 Pro`<br/><sub>DeepSeek 0.04x / Kimi <0.01x</sub> | **样本不足**<br/><sub>75.0% · TTFT 5003ms · 57.8 tok/s</sub> | 83 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 34 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1793ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.35x / Grok 0.03x</sub> | 🔑 已验 Key | 102 | `newapi` · 支持发票 · Claude · OpenAI / GPT |
| 35 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 1267ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT 0.01x / Gemini 0.06x</sub> | **样本不足**<br/><sub>95.0% · TTFT 4342ms · 52.0 tok/s</sub> | 86 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 1323ms | ¥6.69/$ (官网读取) | **0.44x** `Claude Opus 5.6`<br/><sub>Claude 0.44x / GPT 0.44x / Gemini 0.30x</sub> | — | 280 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1482ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.6`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 1.20x</sub> | — | 280 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 38 | [**万模夜总汇（Token-Fox）**](https://www.aiapipk.com/site/sub-fox.aiw520.com/)<br/><sub>`sub-fox.aiw520.com`</sub> | 🟢 1332ms | ¥1.0/$ (站长填报) | **0.19x** `Claude Opus 5.6`<br/><sub>Claude 0.19x / GPT 0.06x / Gemini 0.12x</sub> | **样本不足**<br/><sub>91.7% · TTFT 3355ms · 71.3 tok/s</sub> | 91 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 39 | [**CDNAI**](https://www.aiapipk.com/site/cdnai.org/)<br/><sub>`cdnai.org`</sub> | 🟢 1556ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 1.15x</sub> | — | 280 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1666ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 1.15x</sub> | 🔑 已验 Key | 280 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1986ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>GPT 0.15x / Gemini 0.15x / DeepSeek 0.51x</sub> | — | 205 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**321AI**](https://www.aiapipk.com/site/321ai.cc/)<br/><sub>`321ai.cc`</sub> | 🟢 1534ms | ¥6.69/$ (官网读取) | **0.41x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.41x / GPT 0.33x / Gemini 0.41x</sub> | — | 196 | `newapi` · 免费额度 · 国产模型 · OpenAI / GPT |
| 43 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1663ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 89 | `sub2api` · OpenAI / GPT · Grok · DeepSeek |
| 44 | [**元启AI（YQI AI）**](https://www.aiapipk.com/site/api.yqiai.ai/)<br/><sub>`api.yqiai.ai`</sub> | 🟢 1978ms | ¥1.0/$ (站长填报) | **0.36x** `Claude Opus 5.6`<br/><sub>Claude 0.36x / GPT 0.13x / Gemini 0.13x</sub> | — | 116 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 45 | [**施工ai**](https://www.aiapipk.com/site/shigong.xin/)<br/><sub>`shigong.xin`</sub> | 🟢 1835ms | ¥0.30/$ (站长填报) | **0.04x** `Claude Opus 5.6`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.03x</sub> | — | 87 | `sub2api` · Claude · OpenAI / GPT · Grok |
| 46 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 2286ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 2.60x / Grok 0.15x</sub> | — | 347 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 47 | [**NOVA AI**](https://www.aiapipk.com/site/aitk.lol/)<br/><sub>`aitk.lol`</sub> | 🟢 1879ms | ¥1.0/$ (站长填报) | **0.21x** `Claude Opus 5.5 / Fable 5.2` | — | 100 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1788ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.6`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 280 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**真API (ZhenAPI)**](https://www.aiapipk.com/site/zhenapi.ai/)<br/><sub>`zhenapi.ai`</sub> | 🟢 1285ms | ¥1.0/$ (站长填报) | **0.34x** `Claude Opus 5.6`<br/><sub>Claude 0.34x / GPT 0.07x / Gemini 0.10x</sub> | **样本不足**<br/><sub>87.5% · TTFT 2835ms · 65.4 tok/s</sub> | 88 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 50 | [**热核算力**](https://www.aiapipk.com/site/codexhot.com/)<br/><sub>`codexhot.com`</sub> | 🟢 1269ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.6`<br/><sub>Claude 0.22x / GPT 0.02x / DeepSeek 0.42x</sub> | — | 78 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-29 07:34 UTC | [wokey.ai](https://www.aiapipk.com/site/wokey.ai/) | `全站` / `gemini-3.8-flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:34 UTC | [weipangai.com](https://www.aiapipk.com/site/weipangai.com/) | `AWS Quick企业版` | 倍率上调 | `0.1x` → `0.12x` (+20%) |
| 2026-12-29 07:33 UTC | [tokenduo.cn](https://www.aiapipk.com/site/tokenduo.cn/) | `全站` / `grok-4.7` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [tokenduo.cn](https://www.aiapipk.com/site/tokenduo.cn/) | `全站` / `gpt-6.2-astra` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [tokenduo.cn](https://www.aiapipk.com/site/tokenduo.cn/) | `全站` / `claude-fable-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [tokenduo.cn](https://www.aiapipk.com/site/tokenduo.cn/) | `全站` / `gpt-5.6-sol` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `qwen4-max` | 模型下架 | `在线` → `已下架` |
| 2026-12-29 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `qwen3.8-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-29 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `MiniMax-M2.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `GLM-5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `Qwen3.7-Plus` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `Qwen3.6-Plus` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `Kimi-K2.5` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [superai.sbs](https://www.aiapipk.com/site/superai.sbs/) | `全站` / `minimax-m3` | 模型下架 | `在线` → `已下架` |
| 2026-12-29 07:33 UTC | [superai.sbs](https://www.aiapipk.com/site/superai.sbs/) | `全站` / `MiniMax-M3` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-29 07:33 UTC | [routerra.ai](https://www.aiapipk.com/site/routerra.ai/) | `全站` / `kling-v3` | 模型下架 | `在线` → `已下架` |
| 2026-12-29 07:33 UTC | [routerra.ai](https://www.aiapipk.com/site/routerra.ai/) | `全站` / `kling-v2-6` | 模型下架 | `在线` → `已下架` |
| 2026-12-29 07:33 UTC | [routerra.ai](https://www.aiapipk.com/site/routerra.ai/) | `全站` / `kling-v2-5-turbo` | 模型下架 | `在线` → `已下架` |
| 2026-12-29 07:33 UTC | [routerra.ai](https://www.aiapipk.com/site/routerra.ai/) | `全站` / `kling-4.0` | 模型下架 | `在线` → `已下架` |
| 2026-12-29 07:33 UTC | [routemesh.ai](https://www.aiapipk.com/site/routemesh.ai/) | `全站` / `kimi-k3.2-flash` | 新模型上架 | `未上架` → `新上架` |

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
