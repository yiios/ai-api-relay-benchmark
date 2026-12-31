# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2026--12--31-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2026-12-31 07:56 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **785** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **590** / 4 / 191 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **323** / 0 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **71 站 / 148 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **58 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 0 · 降价 0 · 上新 0 · 下架 0** | 覆盖 0 站 / 0 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 1776ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 7095ms · 49.5 tok/s</sub> | 335 | Claude · OpenAI / GPT · Gemini |
| 2 | [**Xray**](https://www.aiapipk.com/site/xraynvns.com/)<br/><sub>`xraynvns.com`</sub> | 🟢 1497ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3565ms · 70.2 tok/s</sub> | 84 | `newapi` · Grok · DeepSeek · Claude |
| 3 | [**星湾中转**](https://www.aiapipk.com/site/xingwan.store/)<br/><sub>`xingwan.store`</sub> | 🟢 1615ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 2026ms · 69.0 tok/s</sub> | 47 | `newapi` · OpenAI / GPT · 按量计费 · 多模态 |
| 4 | [**123api**](https://www.aiapipk.com/site/123api.top/)<br/><sub>`123api.top`</sub> | 🟢 1830ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 9035ms · 71.0 tok/s</sub> | 12 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 5 | [**Clawport**](https://www.aiapipk.com/site/clawport.app/)<br/><sub>`clawport.app`</sub> | 🟢 2091ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 2664ms · 114.5 tok/s</sub> | 15 | `newapi` · Claude · 编程专线 · 按量计费 |
| 6 | [**Modelflare**](https://www.aiapipk.com/site/modelflare.dev/)<br/><sub>`modelflare.dev`</sub> | 🟢 1258ms | — (待核实) | — | — | 213 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 7 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 1283ms | — (待核实) | — | — | 1320 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 8 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1303ms | — (待核实) | — | — | 294 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 9 | [**APIJD**](https://www.aiapipk.com/site/ai.njdcn.com/)<br/><sub>`ai.njdcn.com`</sub> | 🟢 1320ms | — (待核实) | — | — | 219 | `newapi` · 多模态 · DeepSeek · Claude |
| 10 | [**可乐AI**](https://www.aiapipk.com/site/code28.ccwu.cc/)<br/><sub>`code28.ccwu.cc`</sub> | 🟢 1334ms | — (待核实) | — | — | 230 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 11 | [**良心api**](https://www.aiapipk.com/site/liangxinapi.top/)<br/><sub>`liangxinapi.top`</sub> | 🟢 1425ms | — (待核实) | — | — | 394 | `newapi` · Gemini · 国产模型 · OpenAI / GPT |
| 12 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 1432ms | — (待核实) | — | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 13 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1457ms | — (待核实) | — | **样本不足**<br/><sub>100.0% · TTFT 2919ms · 41.5 tok/s</sub> | 979 | `newapi` · 支持发票 · Gemini · OpenAI / GPT |
| 14 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1463ms | — (待核实) | — | — | 326 | `newapi` · OpenAI / GPT · 支持发票 · Gemini |
| 15 | [**poloai**](https://www.aiapipk.com/site/poloai.top/)<br/><sub>`poloai.top`</sub> | 🟢 1464ms | — (待核实) | — | — | 336 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 16 | [**Burncloud**](https://www.aiapipk.com/site/ai.burncloud.com/)<br/><sub>`ai.burncloud.com`</sub> | 🟢 1484ms | — (待核实) | — | — | 370 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 17 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1513ms | — (待核实) | — | **样本不足**<br/><sub>100.0% · TTFT 2815ms · 238.0 tok/s</sub> | 217 | OpenAI / GPT · Gemini · Claude |
| 18 | [**悟空API**](https://www.aiapipk.com/site/wukong.support/)<br/><sub>`wukong.support`</sub> | 🟢 1555ms | — (待核实) | — | — | 1365 | `newapi` · 支持发票 · 多模态 · 国产模型 |
| 19 | [**zjuapi.com**](https://www.aiapipk.com/site/zjuapi.com/) | 🟢 1559ms | — (待核实) | — | — | 239 | `newapi` · OpenAI / GPT · 多模态 · Gemini |
| 20 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1578ms | — (待核实) | — | — | 334 | `newapi` · 国产模型 · Gemini · OpenAI / GPT |
| 21 | [**321AI**](https://www.aiapipk.com/site/321ai.cc/)<br/><sub>`321ai.cc`</sub> | 🟢 1485ms | — (待核实) | — | — | 196 | `newapi` · 免费额度 · Gemini · DeepSeek |
| 22 | [**兔子**](https://www.aiapipk.com/site/api.tu-zi.com/)<br/><sub>`api.tu-zi.com`</sub> | 🟢 1612ms | — (待核实) | — | — | 527 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 23 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 1642ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 24 | [**Helstare（舵星）**](https://www.aiapipk.com/site/api.star-mc.top/)<br/><sub>`api.star-mc.top`</sub> | 🟢 1657ms | — (待核实) | — | — | 563 | `newapi` · Claude · OpenAI / GPT · 免费额度 |
| 25 | [**Cotton API**](https://www.aiapipk.com/site/cottonapi.cloud/)<br/><sub>`cottonapi.cloud`</sub> | 🟢 1665ms | — (待核实) | — | — | 220 | `newapi` · OpenAI / GPT · Gemini · DeepSeek |
| 26 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1723ms | — (待核实) | — | — | 289 | `newapi` · Gemini · Claude · 国产模型 |
| 27 | [**创想ai**](https://www.aiapipk.com/site/vapi.chuangxiangai.asia/)<br/><sub>`vapi.chuangxiangai.asia`</sub> | 🟢 1286ms | — (待核实) | — | **样本不足**<br/><sub>100.0% · TTFT 3827ms · 41.5 tok/s</sub> | 185 | `sub2api` · Claude · OpenAI / GPT · 国产模型 |
| 28 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1745ms | — (待核实) | — | — | 275 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 29 | [**Nexrel**](https://www.aiapipk.com/site/api.nexrel.top/)<br/><sub>`api.nexrel.top`</sub> | 🟢 1787ms | — (待核实) | — | — | 289 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 30 | [**ocgRouter**](https://www.aiapipk.com/site/ocgrouter.com/)<br/><sub>`ocgrouter.com`</sub> | 🟢 1832ms | — (待核实) | — | — | 205 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**艾能API**](https://www.aiapipk.com/site/api.ainn.cc/)<br/><sub>`api.ainn.cc`</sub> | 🟢 1868ms | — (待核实) | — | — | 282 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 32 | [**GPTNB**](https://www.aiapipk.com/site/api.gptnb.ai/)<br/><sub>`api.gptnb.ai`</sub> | 🟢 1918ms | — (待核实) | — | — | 450 | `newapi` · DeepSeek · Claude · 多模态 |
| 33 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1961ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 34 | [**速语AI**](https://www.aiapipk.com/site/suyu.io/)<br/><sub>`suyu.io`</sub> | 🟢 1971ms | — (待核实) | — | — | 205 | `newapi` · OpenAI / GPT · Gemini · Grok |
| 35 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1298ms | — (待核实) | — | — | 176 | `newapi` · 国产模型 · OpenAI / GPT · DeepSeek |
| 36 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 2055ms | — (待核实) | — | — | 536 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 37 | [**聚合api**](https://www.aiapipk.com/site/aimodal.site/)<br/><sub>`aimodal.site`</sub> | 🟢 2080ms | — (待核实) | — | — | 282 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 38 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 2091ms | — (待核实) | — | **样本不足**<br/><sub>60.0% · TTFT 22921ms · 1346.7 tok/s</sub> | 232 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 39 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 2157ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 40 | [**XB 中转站**](https://www.aiapipk.com/site/xb-api.com/)<br/><sub>`xb-api.com`</sub> | 🟢 2246ms | — (待核实) | — | — | 271 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 41 | [**TommyAPI**](https://www.aiapipk.com/site/tommyapi.com/)<br/><sub>`tommyapi.com`</sub> | 🟢 1503ms | — (待核实) | — | — | 175 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 42 | [**code-cli**](https://www.aiapipk.com/site/code-cli.site/)<br/><sub>`code-cli.site`</sub> | 🟢 2208ms | — (待核实) | — | — | 196 | `newapi` · 编程专线 · 套餐/月卡 · Gemini |
| 43 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 2352ms | — (待核实) | — | — | 246 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 44 | [**deepkey**](https://www.aiapipk.com/site/deepkey.top/)<br/><sub>`deepkey.top`</sub> | 🟢 2383ms | — (待核实) | — | — | 490 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 45 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 2411ms | — (待核实) | — | **样本不足**<br/><sub>100.0% · TTFT 4271ms · 71.7 tok/s</sub> | 282 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 46 | [**A6API**](https://www.aiapipk.com/site/a6api.co/)<br/><sub>`a6api.co`</sub> | 🟢 1815ms | — (待核实) | — | — | 178 | `newapi` · 免费额度 · 国产模型 · Claude |
| 47 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 2508ms | — (待核实) | — | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 48 | [**9527code**](https://www.aiapipk.com/site/9527code.com/)<br/><sub>`9527code.com`</sub> | 🟢 2510ms | — (待核实) | — | — | 211 | `newapi` · Claude · OpenAI / GPT · DeepSeek |
| 49 | [**OAIRoute**](https://www.aiapipk.com/site/api.oairoute.com/)<br/><sub>`api.oairoute.com`</sub> | 🟢 2530ms | — (待核实) | — | — | 244 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**GPTNiuX**](https://www.aiapipk.com/site/api.gptniux.com/)<br/><sub>`api.gptniux.com`</sub> | 🟢 2619ms | — (待核实) | — | — | 342 | `newapi` · 国产模型 · OpenAI / GPT · 多模态 |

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
