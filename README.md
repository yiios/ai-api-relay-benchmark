# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--27-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-27 07:14 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **720** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **543** / 9 / 168 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **317** / 214 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **55 站 / 107 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **58 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 379 · 降价 375 · 上新 2062 · 下架 1231** | 覆盖 396 站 / 6500 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1718ms | ¥3.33/$ (站长填报) | **0.50x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Grok 0.50x / GLM 3.38x / Kimi 4.05x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 2840ms · 60.7 tok/s</sub> | 977 | `newapi` · 支持发票 · Grok · 国产模型 |
| 2 | [**Vector**](https://www.aiapipk.com/site/huablog.org/)<br/><sub>`huablog.org`</sub> | 🟢 1657ms | ¥1.0/$ (站长填报) | **0.18x** `Claude Opus 5.6`<br/><sub>Claude 0.18x / GPT 0.04x / Gemini 0.13x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3502ms · 64.7 tok/s</sub> | 129 | `newapi` · OpenAI / GPT · 多模态 · DeepSeek |
| 3 | [**真API (ZhenAPI)**](https://www.aiapipk.com/site/zhenapi.ai/)<br/><sub>`zhenapi.ai`</sub> | 🟢 1828ms | ¥1.0/$ (站长填报) | **0.34x** `Claude Opus 5.6`<br/><sub>Claude 0.34x / GPT 0.07x / Gemini 0.10x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3222ms · 70.5 tok/s</sub> | 88 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 4 | [**百川汇智API**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 2343ms | ¥1.0/$ (站长填报) | **0.18x** `Claude Opus 5.6`<br/><sub>Claude 0.18x / GPT 0.04x / Gemini 0.09x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3045ms · 70.0 tok/s</sub> | 66 | `newapi` · 支持发票 · Claude · OpenAI / GPT |
| 5 | [**柚刻算力**](https://www.aiapipk.com/site/youke.nyoru.com/)<br/><sub>`youke.nyoru.com`</sub> | 🟢 2264ms | ¥1.0/$ (站长填报) | **0.06x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.06x / GPT <0.01x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3425ms · 70.7 tok/s</sub> | 31 | `newapi` · Claude · OpenAI / GPT · 按量计费 |
| 6 | [**Tokenduo**](https://www.aiapipk.com/site/tokenduo.cn/)<br/><sub>`tokenduo.cn`</sub> | 🟢 3903ms | ¥1.0/$ (站长填报) | **0.69x** `DeepSeek V4.1 / V4 Pro`<br/><sub>DeepSeek 0.69x / GLM 2.03x / Qwen 1.52x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 3846ms · 238.1 tok/s</sub> | 83 | `newapi` · DeepSeek · 国产模型 · 套餐/月卡 |
| 7 | [**夕下积分池**](https://www.aiapipk.com/site/pool.xixias.site/)<br/><sub>`pool.xixias.site`</sub> | 🟢 4835ms | ¥7.20/$ (站长填报) | **0.77x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.77x / GPT 0.08x / Gemini 0.07x</sub> | **近期抽测正常**<br/><sub>100.0% · TTFT 9401ms · 93.1 tok/s</sub> | 31 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 8 | [**FuelApi**](https://www.aiapipk.com/site/fuelapi.top/)<br/><sub>`fuelapi.top`</sub> | 🟢 1285ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3844ms · 77.3 tok/s</sub> | 37 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 9 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2609ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 2840ms · 60.7 tok/s</sub> | 977 | `newapi` · OpenAI / GPT · Grok · 多模态 |
| 10 | [**灵码Hiddencode**](https://www.aiapipk.com/site/api.hiddencode.top/)<br/><sub>`api.hiddencode.top`</sub> | 🟢 1978ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3113ms · 51.5 tok/s</sub> | — | `sub2api` · OpenAI / GPT · 多模态 · Claude |
| 11 | [**ToolCode**](https://www.aiapipk.com/site/toolcode.cc/)<br/><sub>`toolcode.cc`</sub> | 🟢 3001ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3014ms · 58.7 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 12 | [**ycore-api**](https://www.aiapipk.com/site/sub.nyoru.com/)<br/><sub>`sub.nyoru.com`</sub> | 🟢 3361ms | ¥1.0/$ (站长填报) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3425ms · 70.7 tok/s</sub> | — | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 13 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1447ms | ¥1.0/$ (平台已核实) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.04x / Gemini 0.30x</sub> | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 14 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 1945ms | ¥1.0/$ (平台已核实) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.07x</sub> | **抽测有异常**<br/><sub>90.0% · TTFT 2394ms · 187.4 tok/s</sub> | 783 | `newapi` · OpenAI / GPT · Claude · 多模态 |
| 15 | [**Nexrel**](https://www.aiapipk.com/site/api.nexrel.top/)<br/><sub>`api.nexrel.top`</sub> | 🟢 1636ms | ¥1.0/$ (站长填报) | **0.06x** `Gemini 4 Carbon`<br/><sub>Gemini 0.06x / DeepSeek 0.09x</sub> | — | 287 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 16 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1877ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.6`<br/><sub>Claude 0.09x / GPT <0.01x / Gemini 0.07x</sub> | — | 293 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 17 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1366ms | ¥1.0/$ (站长填报) | **0.14x** `Claude Opus 5.6`<br/><sub>Claude 0.14x / GPT 0.07x / Gemini 0.12x</sub> | **额外上下文注入**<br/><sub>100.0% · TTFT 6074ms · 77.6 tok/s</sub> | 186 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 18 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1435ms | ¥6.70/$ (站长填报) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.44x / Gemini 0.30x</sub> | — | 283 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 19 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 2119ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.6`<br/><sub>Claude 0.12x / GPT 0.67x / Gemini 0.13x</sub> | 🔑 已验 Key | 248 | `newapi` · OpenAI / GPT · Gemini · Claude |
| 20 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 2018ms | ¥6.80/$ (站长填报) | **0.30x** `Claude Opus 5.6`<br/><sub>Claude 0.30x / GPT 0.07x / Gemini 0.49x</sub> | — | 325 | `sub2api` · OpenAI / GPT · DeepSeek · 编程专线 |
| 21 | [**FoxRouter**](https://www.aiapipk.com/site/foxrouter.org/)<br/><sub>`foxrouter.org`</sub> | 🟢 1310ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.6`<br/><sub>Claude 0.15x / GPT 0.15x / Gemini 0.15x</sub> | 🔑 已验 Key | 165 | `newapi` · 国产模型 · 免费额度 · 支持发票 |
| 22 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1860ms | ¥6.70/$ (站长填报) | **0.41x** `Claude Opus 5.6`<br/><sub>Claude 0.41x / GPT 0.31x / Gemini 1.34x</sub> | **样本不足**<br/><sub>60.0% · TTFT 58674ms · 11485.0 tok/s</sub> | 283 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 23 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 2286ms | ¥6.70/$ (站长填报) | **0.36x** `Claude Opus 5.6`<br/><sub>Claude 0.36x / GPT 0.53x / Gemini 1.15x</sub> | — | 283 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 24 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1713ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.05x / GPT 0.02x / Gemini 0.05x</sub> | **样本不足**<br/><sub>100.0% · TTFT 3009ms · 159.8 tok/s</sub> | 142 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |
| 25 | [**梦幻AI**](https://www.aiapipk.com/site/menghuan.si/)<br/><sub>`menghuan.si`</sub> | 🟢 1235ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.6`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.05x</sub> | 🔑 已验 Key | 125 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 26 | [**DeepRouter**](https://www.aiapipk.com/site/deeprouter.top/)<br/><sub>`deeprouter.top`</sub> | 🟢 1646ms | ¥1.0/$ (站长填报) | **0.15x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Grok 1.02x / GLM 1.04x / Kimi 2.02x</sub> | — | 134 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 27 | [**ThinkWeft**](https://www.aiapipk.com/site/thinkweft.com/)<br/><sub>`thinkweft.com`</sub> | 🟢 1313ms | ¥1.0/$ (站长填报) | **0.11x** `Claude Opus 5.6`<br/><sub>Claude 0.11x / GPT 0.05x / Gemini 0.09x</sub> | 🔑 已验 Key | 106 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 28 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 2550ms | ¥1.0/$ (站长填报) | **0.05x** `Claude Opus 5.6`<br/><sub>Claude 0.05x / GPT <0.01x / Gemini 0.06x</sub> | **抽测有异常**<br/><sub>60.0% · TTFT 8795ms · 30.3 tok/s</sub> | 134 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 29 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1650ms | ¥1.0/$ (简介标注) | **0.15x** `GPT-6.3 Astra`<br/><sub>GPT 0.15x / DeepSeek 1.80x / Grok 0.15x</sub> | — | 347 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 30 | [**EMOAI**](https://www.aiapipk.com/site/emooo.cc/)<br/><sub>`emooo.cc`</sub> | 🟢 1279ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT 0.01x / Gemini 0.09x</sub> | — | 95 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 31 | [**NOVA AI**](https://www.aiapipk.com/site/aitk.lol/)<br/><sub>`aitk.lol`</sub> | 🟢 1282ms | ¥1.0/$ (站长填报) | **0.21x** `Claude Opus 5.5 / Fable 5.2` | — | 100 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 1682ms | ¥6.70/$ (简介标注) | **0.19x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>DeepSeek 3.55x / GLM 2.04x / Qwen 1.93x</sub> | — | 251 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 33 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1316ms | ¥6.69/$ (官网读取) | **0.37x** `Claude Opus 5.6`<br/><sub>Claude 0.37x / GPT 0.55x / Gemini 1.20x</sub> | — | 283 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 34 | [**Kedaya**](https://www.aiapipk.com/site/kedaya.ai/)<br/><sub>`kedaya.ai`</sub> | 🟢 1487ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.6`<br/><sub>Claude 0.12x / GPT 0.01x / Gemini 0.10x</sub> | **额外上下文注入**<br/><sub>60.0% · TTFT 13608ms · 57.3 tok/s</sub> | 96 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 35 | [**Ai Trst**](https://www.aiapipk.com/site/aitrst.com/)<br/><sub>`aitrst.com`</sub> | 🟢 1333ms | ¥1.0/$ (站长填报) | **0.04x** `DeepSeek V4.1 / V4 Pro`<br/><sub>DeepSeek 0.04x / Kimi <0.01x</sub> | **额外上下文注入**<br/><sub>100.0% · TTFT 9098ms · 63.6 tok/s</sub> | 83 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**千流 API**](https://www.aiapipk.com/site/plusapi.cn/)<br/><sub>`plusapi.cn`</sub> | 🟢 1463ms | ¥6.69/$ (官网读取) | **0.35x** `Claude Opus 5.6`<br/><sub>Claude 0.35x / GPT 0.53x / Gemini 1.15x</sub> | 🔑 已验 Key | 283 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**拓元 AI**](https://www.aiapipk.com/site/tuoyuanai.cn/)<br/><sub>`tuoyuanai.cn`</sub> | 🟢 2052ms | ¥1.0/$ (站长填报) | **0.22x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.22x / GPT 0.03x / Gemini 0.10x</sub> | — | 118 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**天下一家大爱盟**](https://www.aiapipk.com/site/daaiapi.com/)<br/><sub>`daaiapi.com`</sub> | 🟢 1440ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT <0.01x / Gemini 0.04x</sub> | 🔑 已验 Key | 89 | `sub2api` · OpenAI / GPT · Grok · DeepSeek |
| 39 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 2104ms | ¥1.0/$ (站长填报) | **0.08x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.08x / GPT 0.04x / Gemini 0.10x</sub> | — | 105 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 40 | [**清风阁API**](https://www.aiapipk.com/site/qfgapi.com/)<br/><sub>`qfgapi.com`</sub> | 🟢 1785ms | ¥1.0/$ (站长填报) | **0.10x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.10x / DeepSeek 0.51x / Grok 0.03x</sub> | 🔑 已验 Key | 95 | `newapi` · 支持发票 · 国产模型 · OpenAI / GPT |
| 41 | [**RamoFio**](https://www.aiapipk.com/site/ramofio.com/)<br/><sub>`ramofio.com`</sub> | 🟢 1570ms | ¥1.0/$ (站长填报) | **0.07x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>GPT 0.04x / Gemini 0.07x / DeepSeek 0.10x</sub> | **专项疑点待复核**<br/><sub>100.0% · TTFT 6316ms · 47.3 tok/s</sub> | 84 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**WoofAPI**](https://www.aiapipk.com/site/woofapi.com/)<br/><sub>`woofapi.com`</sub> | 🟢 1530ms | ¥1.0/$ (站长填报) | **0.13x** `Claude Opus 5.6`<br/><sub>Claude 0.13x / GPT 0.01x / Gemini 0.06x</sub> | **样本不足**<br/><sub>92.0% · TTFT 31931ms · 1912.8 tok/s</sub> | 86 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**FastAIToken**](https://www.aiapipk.com/site/fastaitoken.com/)<br/><sub>`fastaitoken.com`</sub> | 🟢 1660ms | ¥1.0/$ (站长填报) | **0.25x** `Claude Opus 5.6`<br/><sub>Claude 0.25x / GPT 0.04x / Gemini 0.12x</sub> | — | 98 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 44 | [**WeiPang**](https://www.aiapipk.com/site/weipangai.com/)<br/><sub>`weipangai.com`</sub> | 🟢 2190ms | ¥1.0/$ (站长填报) | **0.04x** `Claude Opus 5.6`<br/><sub>Claude 0.04x / GPT 0.01x / Gemini 0.07x</sub> | 🔑 已验 Key | 99 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 45 | [**LAYSO AI**](https://www.aiapipk.com/site/layso.ai/)<br/><sub>`layso.ai`</sub> | 🟢 2122ms | ¥1.0/$ (站长填报) | **0.12x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Claude 0.12x / GPT 0.07x / Gemini 0.06x</sub> | 🔑 已验 Key | 101 | `newapi` · 编程专线 · 多模态 · 按量计费 |
| 46 | [**施工ai**](https://www.aiapipk.com/site/shigong.xin/)<br/><sub>`shigong.xin`</sub> | 🟢 1917ms | ¥0.30/$ (站长填报) | **0.04x** `Claude Opus 5.6`<br/><sub>Claude 0.04x / GPT <0.01x / Gemini 0.03x</sub> | — | 87 | `sub2api` · Claude · OpenAI / GPT · Grok |
| 47 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 2160ms | ¥1.0/$ (简介标注) | **0.24x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>GPT 0.15x / Gemini 0.15x / DeepSeek 0.51x</sub> | — | 205 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 48 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1873ms | ¥6.69/$ (官网读取) | **0.39x** `Claude Opus 5.6`<br/><sub>Claude 0.39x / GPT 0.48x / Gemini 0.32x</sub> | — | 283 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 49 | [**OpenVeer**](https://www.aiapipk.com/site/openveer.com/)<br/><sub>`openveer.com`</sub> | 🟢 1840ms | ¥6.74/$ (站长填报) | **0.54x** `Claude Opus 5.5 / Fable 5.2`<br/><sub>Gemini 0.14x / DeepSeek 0.09x / Grok 0.03x</sub> | — | 119 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**蟹老板API**](https://www.aiapipk.com/site/xlbai.81ai.xyz/)<br/><sub>`xlbai.81ai.xyz`</sub> | 🟢 1538ms | ¥1.0/$ (站长填报) | **0.09x** `Claude Opus 5.6`<br/><sub>Claude 0.09x / GPT 0.06x / Gemini 0.03x</sub> | — | 73 | `sub2api` · Claude · OpenAI / GPT · Gemini |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| 2026-12-27 04:34 UTC | [woofapi.com](https://www.aiapipk.com/site/woofapi.com/) | `GPT-特惠` | 倍率下调 | `0.06x` → `0.05x` (-17%) |
| 2026-12-27 04:34 UTC | [woofapi.com](https://www.aiapipk.com/site/woofapi.com/) | `全站` / `gemini-3.8-flash-medium` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:34 UTC | [woofapi.com](https://www.aiapipk.com/site/woofapi.com/) | `全站` / `gemini-3.8-flash-low` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:34 UTC | [woofapi.com](https://www.aiapipk.com/site/woofapi.com/) | `全站` / `gemini-3.8-flash-high` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `qwen3.8-max` | 模型涨价 | `$0.033/1M` → `$0.11/1M` (+233%) |
| 2026-12-27 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `claude-fable-5-2` | 模型涨价 | `$0.114/1M` → `$0.696/1M` (+511%) |
| 2026-12-27 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `gpt-5.6-sol` | 模型涨价 | `$0.018/1M` → `$0.026/1M` (+44%) |
| 2026-12-27 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `kimi-k3` | 模型涨价 | `$0.06/1M` → `$0.067/1M` (+12%) |
| 2026-12-27 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `default` / `qwen3.8-flash` | 缓存计费涨价 | `缓存读 0.125x` → `缓存读 0.2x` (+60%) |
| 2026-12-27 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `gemini-3.1-pro-preview` | 模型下架 | `在线` → `已下架` |
| 2026-12-27 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `deepseek-v4.1-flash` | 模型下架 | `在线` → `已下架` |
| 2026-12-27 04:34 UTC | [tokendos.com](https://www.aiapipk.com/site/tokendos.com/) | `全站` / `DeepSeek-V4.1-Flash` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:33 UTC | [routercall.com](https://www.aiapipk.com/site/routercall.com/) | `全站` / `gemini-pro-latest` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:33 UTC | [routercall.com](https://www.aiapipk.com/site/routercall.com/) | `全站` / `gemini-flash-lite-latest` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:33 UTC | [routercall.com](https://www.aiapipk.com/site/routercall.com/) | `全站` / `gpt-5.6-sol-fast` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:33 UTC | [routercall.com](https://www.aiapipk.com/site/routercall.com/) | `全站` / `gpt-6.2-astra-fast` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:33 UTC | [routercall.com](https://www.aiapipk.com/site/routercall.com/) | `全站` / `gemini-flash-latest` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:33 UTC | [ninjamiao.com](https://www.aiapipk.com/site/ninjamiao.com/) | `全站` / `claude-sonnet-4` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:32 UTC | [foxrouter.org](https://www.aiapipk.com/site/foxrouter.org/) | `全站` / `claude-sonnet-4-5-20250929-thinking` | 新模型上架 | `未上架` → `新上架` |
| 2026-12-27 04:32 UTC | [foxrouter.org](https://www.aiapipk.com/site/foxrouter.org/) | `全站` / `claude-sonnet-5-5` | 新模型上架 | `未上架` → `新上架` |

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
