# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2027--01--02-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2027-01-02 07:35 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **811** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **612** / 3 / 196 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **343** / 0 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **66 站 / 140 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **58 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 0 · 降价 0 · 上新 0 · 下架 0** | 覆盖 0 站 / 0 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**创想ai**](https://www.aiapipk.com/site/vapi.chuangxiangai.asia/)<br/><sub>`vapi.chuangxiangai.asia`</sub> | 🟢 1270ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3970ms · 60.2 tok/s</sub> | 185 | `sub2api` · Claude · OpenAI / GPT · 国产模型 |
| 2 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1991ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3798ms · 60.5 tok/s</sub> | 979 | `newapi` · 支持发票 · OpenAI / GPT · 国产模型 |
| 3 | [**KK批发**](https://www.aiapipk.com/site/kkapi.kirinkoi.com/)<br/><sub>`kkapi.kirinkoi.com`</sub> | 🟢 1783ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4864ms · 44.9 tok/s</sub> | 147 | `sub2api` · Claude · OpenAI / GPT · DeepSeek |
| 4 | [**NeonFluxai**](https://www.aiapipk.com/site/neonfluxai.com/)<br/><sub>`neonfluxai.com`</sub> | 🟢 1796ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4104ms · 171.7 tok/s</sub> | 142 | `newapi` · DeepSeek · 国产模型 · OpenAI / GPT |
| 5 | [**Unode**](https://www.aiapipk.com/site/unodetech.xyz/)<br/><sub>`unodetech.xyz`</sub> | 🟢 2285ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 7825ms · 104.8 tok/s</sub> | 120 | Claude · OpenAI / GPT · Gemini |
| 6 | [**百川汇智API**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 1880ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3669ms · 48.7 tok/s</sub> | 65 | 支持发票 |
| 7 | [**VANKIT API**](https://www.aiapipk.com/site/sub.vankit.top/)<br/><sub>`sub.vankit.top`</sub> | 🟢 1501ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4648ms · 51.7 tok/s</sub> | 37 | `sub2api` · OpenAI / GPT · DeepSeek · Grok |
| 8 | [**SKY小站**](https://www.aiapipk.com/site/api.skyapi.asia/)<br/><sub>`api.skyapi.asia`</sub> | 🟢 1635ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3850ms · 193.4 tok/s</sub> | 33 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 9 | [**Tokenduo**](https://www.aiapipk.com/site/tokenduo.cn/)<br/><sub>`tokenduo.cn`</sub> | 🟢 3689ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 5180ms · 227.2 tok/s</sub> | 77 | `newapi` · DeepSeek · 国产模型 · 套餐/月卡 |
| 10 | [**91Token**](https://www.aiapipk.com/site/91token.com/)<br/><sub>`91token.com`</sub> | 🟢 3318ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4502ms · 148.5 tok/s</sub> | 74 | `newapi` · Claude · 支持发票 · DeepSeek |
| 11 | [**词元1688**](https://www.aiapipk.com/site/ciyuan1688.ai/)<br/><sub>`ciyuan1688.ai`</sub> | 🟢 2620ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4636ms · 114.6 tok/s</sub> | 18 | Claude · OpenAI / GPT · Gemini |
| 12 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 2435ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3798ms · 60.5 tok/s</sub> | — | `custom` · OpenAI / GPT |
| 13 | [**万模夜总汇（Token-Fox）**](https://www.aiapipk.com/site/sub-fox.aiw520.com/)<br/><sub>`sub-fox.aiw520.com`</sub> | 🟢 1805ms | — (待核实) | — | **近期抽测正常**<br/><sub>83.3% · TTFT 13204ms · 54.1 tok/s</sub> | 140 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 14 | [**711EV-API**](https://www.aiapipk.com/site/ai.711ev.com/)<br/><sub>`ai.711ev.com`</sub> | 🟢 1370ms | — (待核实) | — | **近期抽测正常**<br/><sub>87.5% · TTFT 3236ms · 47.7 tok/s</sub> | 54 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 15 | [**真API (ZhenAPI)**](https://www.aiapipk.com/site/zhenapi.ai/)<br/><sub>`zhenapi.ai`</sub> | 🟢 1493ms | — (待核实) | — | **近期抽测正常**<br/><sub>75.0% · TTFT 3443ms · 48.2 tok/s</sub> | 88 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 16 | [**Opens智算**](https://www.aiapipk.com/site/api.opens.chat/)<br/><sub>`api.opens.chat`</sub> | 🟢 1392ms | — (待核实) | — | **近期抽测正常**<br/><sub>75.0% · TTFT 5112ms · 57.3 tok/s</sub> | 54 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 17 | [**Sglbl**](https://www.aiapipk.com/site/ai.sglbl.cn/)<br/><sub>`ai.sglbl.cn`</sub> | 🟢 2229ms | — (待核实) | — | **近期抽测正常**<br/><sub>75.0% · TTFT 8914ms · 46.7 tok/s</sub> | 80 | `newapi` · OpenAI / GPT · 国产模型 · DeepSeek |
| 18 | [**APIJD**](https://www.aiapipk.com/site/ai.njdcn.com/)<br/><sub>`ai.njdcn.com`</sub> | 🟢 1238ms | — (待核实) | — | — | 217 | `newapi` · 多模态 · Grok · Gemini |
| 19 | [**Helstare（舵星）**](https://www.aiapipk.com/site/api.star-mc.top/)<br/><sub>`api.star-mc.top`</sub> | 🟢 1268ms | — (待核实) | — | — | 451 | `newapi` · Claude · OpenAI / GPT · 免费额度 |
| 20 | [**Modelflare**](https://www.aiapipk.com/site/modelflare.dev/)<br/><sub>`modelflare.dev`</sub> | 🟢 1342ms | — (待核实) | — | — | 213 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 21 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1426ms | — (待核实) | — | — | 289 | `newapi` · Gemini · Claude · 国产模型 |
| 22 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1487ms | — (待核实) | — | — | 275 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 23 | [**艾能API**](https://www.aiapipk.com/site/api.ainn.cc/)<br/><sub>`api.ainn.cc`</sub> | 🟢 1489ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 24 | [**良心api**](https://www.aiapipk.com/site/liangxinapi.top/)<br/><sub>`liangxinapi.top`</sub> | 🟢 1537ms | — (待核实) | — | — | 404 | `newapi` · 国产模型 · Gemini · DeepSeek |
| 25 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 1564ms | — (待核实) | — | **样本不足**<br/><sub>100.0% · TTFT 5690ms · 48.0 tok/s</sub> | 342 | Claude · OpenAI / GPT · Gemini |
| 26 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1564ms | — (待核实) | — | **样本不足**<br/><sub>100.0% · TTFT 3255ms · 285.6 tok/s</sub> | 217 | OpenAI / GPT · Gemini · Claude |
| 27 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1615ms | — (待核实) | — | — | 294 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 28 | [**XB API 中转站**](https://www.aiapipk.com/site/xb-api.com/)<br/><sub>`xb-api.com`</sub> | 🟢 1643ms | — (待核实) | — | — | 271 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 29 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 1677ms | — (待核实) | — | — | 1320 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 30 | [**zjuapi.com**](https://www.aiapipk.com/site/zjuapi.com/) | 🟢 1701ms | — (待核实) | — | — | 239 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 31 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1705ms | — (待核实) | — | — | 242 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1736ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 33 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1797ms | — (待核实) | — | **样本不足**<br/><sub>93.3% · TTFT 29615ms · 943.3 tok/s</sub> | 230 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 34 | [**兔子**](https://www.aiapipk.com/site/api.tu-zi.com/)<br/><sub>`api.tu-zi.com`</sub> | 🟢 1832ms | — (待核实) | — | — | 526 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 35 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 1862ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 36 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1873ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 37 | [**deepkey**](https://www.aiapipk.com/site/deepkey.top/)<br/><sub>`deepkey.top`</sub> | 🟢 2071ms | — (待核实) | — | — | 489 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 38 | [**钠API**](https://www.aiapipk.com/site/naapi.cc/)<br/><sub>`naapi.cc`</sub> | 🟢 2105ms | — (待核实) | — | — | 522 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 2122ms | — (待核实) | — | — | 536 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 40 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 2156ms | — (待核实) | — | — | 334 | `newapi` · 国产模型 · OpenAI / GPT · Gemini |
| 41 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 2165ms | — (待核实) | — | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 42 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 2340ms | — (待核实) | — | — | 205 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 2352ms | — (待核实) | — | **抽测有异常**<br/><sub>75.0% · TTFT 3478ms · 231.4 tok/s</sub> | 282 | `newapi` · 多模态 · 按量计费 · Claude |
| 44 | [**TommyAPI**](https://www.aiapipk.com/site/tommyapi.com/)<br/><sub>`tommyapi.com`</sub> | 🟢 1614ms | — (待核实) | — | — | 175 | `newapi` · OpenAI / GPT · DeepSeek · 国产模型 |
| 45 | [**Nexrel**](https://www.aiapipk.com/site/api.nexrel.top/)<br/><sub>`api.nexrel.top`</sub> | 🟢 2381ms | — (待核实) | — | — | 289 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 46 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1516ms | — (待核实) | — | — | 171 | `newapi` · DeepSeek · Gemini · OpenAI / GPT |
| 47 | [**GPTNiuX**](https://www.aiapipk.com/site/api.gptniux.com/)<br/><sub>`api.gptniux.com`</sub> | 🟢 2417ms | — (待核实) | — | — | 342 | `newapi` · OpenAI / GPT · 国产模型 · Gemini |
| 48 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 2495ms | — (待核实) | — | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 49 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 2500ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**code-cli**](https://www.aiapipk.com/site/code-cli.site/)<br/><sub>`code-cli.site`</sub> | 🟢 2415ms | — (待核实) | — | — | 196 | `newapi` · 编程专线 · 套餐/月卡 · DeepSeek |

> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](https://www.aiapipk.com/directory/)** · [Claude 专区](https://www.aiapipk.com/tag/claude/) · [OpenAI 专区](https://www.aiapipk.com/tag/openai/) · [Gemini 专区](https://www.aiapipk.com/tag/gemini/) · [DeepSeek 专区](https://www.aiapipk.com/tag/deepseek/)。

---

## 近 7 天确认调价与模型异动摘要

完整历史时间线见 **[AIAPIPK 价目异动雷达](https://www.aiapipk.com/changes/)**，支持通过 **[RSS Feed](https://www.aiapipk.com/feed.xml)** 实时订阅。

| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |
| :---: | :--- | :--- | :---: | :--- |
| — | 近期暂无确认异动记录 | — | — | — |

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
