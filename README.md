# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）

[![Auto Sync](https://img.shields.io/badge/Synced-2027--01--01-2563eb.svg)](https://www.aiapipk.com/)
[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](https://creativecommons.org/licenses/by/4.0/)
[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](https://www.aiapipk.com/)

[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](https://www.aiapipk.com/) | [全量 400+ 目录](https://www.aiapipk.com/directory/) | [在线防降智/注入检测](https://www.aiapipk.com/detect/) | [全网价目异动雷达](https://www.aiapipk.com/changes/) | [RSS 订阅](https://www.aiapipk.com/feed.xml)

> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](https://www.aiapipk.com/)** 的公开脱敏快照（`/data/benchmark-summary.json`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 `discountFold / 10` 换算，`1.00x` = 官方原价）、主动探针可用性与近 7 天价目异动。
> **上次自动同步**：`2027-01-01 07:34 UTC` · **Schema**：`v1.0` · **零商业返佣，所有数据均可复核**。

---

## 全网监测概览

| 指标 | 数值 | 说明 |
| :--- | :---: | :--- |
| 追踪中转站总数 | **796** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](https://www.aiapipk.com/directory/)） |
| 当前在线 / 波动 / 离线 | **604** / 0 / 192 | 自动化连通性巡检实时结果 |
| 自动抓价 / 已知汇率站点 | **333** / 0 | 每 3 小时自动抓取公开模型广场与分组倍率 |
| 主动探针覆盖 | **68 站 / 147 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |
| 防换壳数字指纹库 | **58 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](https://www.aiapipk.com/detect/)） |
| 近 7 天确认异动 | **涨价 0 · 降价 0 · 上新 0 · 下架 0** | 覆盖 0 站 / 0 分组（[查看异动时间线](https://www.aiapipk.com/changes/)） |

---

## Top 50 在线与实测透明中转站榜单

> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](https://www.aiapipk.com/detect/)** 或开源零依赖 CLI [`llm-api-purity-check`](https://github.com/yiios/llm-api-purity-check) 在本机做 10 秒注入与真缓存体检。

| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |
| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |
| 1 | [**MNAPI**](https://www.aiapipk.com/site/mnapi.com/)<br/><sub>`mnapi.com`</sub> | 🟢 1309ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 2964ms · 247.5 tok/s</sub> | 217 | OpenAI / GPT · Gemini · Claude |
| 2 | [**水果 AI 中转站**](https://www.aiapipk.com/site/cscxigua.com/)<br/><sub>`cscxigua.com`</sub> | 🟢 1541ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 6233ms · 49.0 tok/s</sub> | 341 | Claude · OpenAI / GPT · Gemini |
| 3 | [**钱多多**](https://www.aiapipk.com/site/aigcbest.top/)<br/><sub>`aigcbest.top`</sub> | 🟢 1561ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3181ms · 56.5 tok/s</sub> | 979 | `newapi` · 支持发票 · Gemini · 国产模型 |
| 4 | [**创想ai**](https://www.aiapipk.com/site/vapi.chuangxiangai.asia/)<br/><sub>`vapi.chuangxiangai.asia`</sub> | 🟢 2286ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3274ms · 61.0 tok/s</sub> | 185 | `sub2api` · Claude · OpenAI / GPT · 国产模型 |
| 5 | [**Vector**](https://www.aiapipk.com/site/huablog.org/)<br/><sub>`huablog.org`</sub> | 🟢 1441ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4169ms · 70.6 tok/s</sub> | 111 | — |
| 6 | [**乐聊**](https://www.aiapipk.com/site/td.laughchat.cn/)<br/><sub>`td.laughchat.cn`</sub> | 🟢 5167ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 4144ms · 93.8 tok/s</sub> | 141 | `newapi` · 国产模型 · OpenAI / GPT · Claude |
| 7 | [**远桥云 API**](https://www.aiapipk.com/site/yuanqiaoyun.com/)<br/><sub>`yuanqiaoyun.com`</sub> | 🟢 1616ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 6561ms · 69.8 tok/s</sub> | 82 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 8 | [**Opens智算**](https://www.aiapipk.com/site/api.opens.chat/)<br/><sub>`api.opens.chat`</sub> | 🟢 1369ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3943ms · 70.7 tok/s</sub> | 54 | `sub2api` · OpenAI / GPT · DeepSeek · 国产模型 |
| 9 | [**百川汇智API**](https://www.aiapipk.com/site/rivernexus.vip/)<br/><sub>`rivernexus.vip`</sub> | 🟢 1984ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3037ms · 69.9 tok/s</sub> | 65 | 支持发票 |
| 10 | [**万模夜总汇（Token-Fox）**](https://www.aiapipk.com/site/sub-fox.aiw520.com/)<br/><sub>`sub-fox.aiw520.com`</sub> | 🟢 1292ms | — (待核实) | — | **近期抽测正常**<br/><sub>88.9% · TTFT 8649ms · 70.7 tok/s</sub> | 140 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 11 | [**VANKIT API**](https://www.aiapipk.com/site/sub.vankit.top/)<br/><sub>`sub.vankit.top`</sub> | 🟢 2361ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3126ms · 71.1 tok/s</sub> | 37 | `sub2api` · OpenAI / GPT · DeepSeek · Grok |
| 12 | [**七巧板**](https://www.aiapipk.com/site/qqbai.cc/)<br/><sub>`qqbai.cc`</sub> | 🟢 1416ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 6902ms · 70.3 tok/s</sub> | — | `custom` · Claude · OpenAI / GPT · DeepSeek |
| 13 | [**威科API**](https://www.aiapipk.com/site/line1.weidongtech.cn/)<br/><sub>`line1.weidongtech.cn`</sub> | 🟢 2299ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 5485ms · 109.6 tok/s</sub> | 15 | `newapi` · OpenAI / GPT · DeepSeek · 国产模型 |
| 14 | [**35-aigcbest**](https://www.aiapipk.com/site/35.aigcbest.top/)<br/><sub>`35.aigcbest.top`</sub> | 🟢 3215ms | — (待核实) | — | **近期抽测正常**<br/><sub>100.0% · TTFT 3181ms · 56.5 tok/s</sub> | — | `custom` · OpenAI / GPT |
| 15 | [**兔子姐姐**](https://www.aiapipk.com/site/sub2api.baitumax.com/)<br/><sub>`sub2api.baitumax.com`</sub> | 🟢 1526ms | — (待核实) | — | **近期抽测正常**<br/><sub>83.4% · TTFT 3419ms · 69.8 tok/s</sub> | — | `custom` |
| 16 | [**真API (ZhenAPI)**](https://www.aiapipk.com/site/zhenapi.ai/)<br/><sub>`zhenapi.ai`</sub> | 🟢 1278ms | — (待核实) | — | **近期抽测正常**<br/><sub>66.7% · TTFT 2729ms · 70.5 tok/s</sub> | 88 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 17 | [**星湾中转**](https://www.aiapipk.com/site/xingwan.store/)<br/><sub>`xingwan.store`</sub> | 🟢 1212ms | — (待核实) | — | **近期抽测正常**<br/><sub>66.7% · TTFT 3645ms · 70.3 tok/s</sub> | 45 | `newapi` · OpenAI / GPT · 按量计费 · DeepSeek |
| 18 | [**兔子**](https://www.aiapipk.com/site/api.tu-zi.com/)<br/><sub>`api.tu-zi.com`</sub> | 🟢 1163ms | — (待核实) | — | — | 526 | `newapi` · Claude · OpenAI / GPT · 国产模型 |
| 19 | [**哈基米**](https://www.aiapipk.com/site/api.gemai.cc/)<br/><sub>`api.gemai.cc`</sub> | 🟢 1201ms | — (待核实) | — | — | 289 | `newapi` · Claude · Gemini · OpenAI / GPT |
| 20 | [**yibuapi**](https://www.aiapipk.com/site/yibuapi.com/)<br/><sub>`yibuapi.com`</sub> | 🟢 1333ms | — (待核实) | — | — | 333 | `newapi` · 国产模型 · Gemini · OpenAI / GPT |
| 21 | [**KFCV50API**](https://www.aiapipk.com/site/kfcv50.link/)<br/><sub>`kfcv50.link`</sub> | 🟢 1352ms | — (待核实) | — | — | 1320 | `newapi` · OpenAI / GPT · DeepSeek · Claude |
| 22 | [**poloai**](https://www.aiapipk.com/site/poloai.top/)<br/><sub>`poloai.top`</sub> | 🟢 1359ms | — (待核实) | — | — | 336 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 23 | [**良心api**](https://www.aiapipk.com/site/liangxinapi.top/)<br/><sub>`liangxinapi.top`</sub> | 🟢 1385ms | — (待核实) | — | — | 401 | `newapi` · 国产模型 · Gemini · DeepSeek |
| 24 | [**Modelflare**](https://www.aiapipk.com/site/modelflare.dev/)<br/><sub>`modelflare.dev`</sub> | 🟢 1385ms | — (待核实) | — | — | 213 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 25 | [**zjuapi.com**](https://www.aiapipk.com/site/zjuapi.com/) | 🟢 1402ms | — (待核实) | — | — | 239 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 26 | [**心流api**](https://www.aiapipk.com/site/iliu.ai/)<br/><sub>`iliu.ai`</sub> | 🟢 1410ms | — (待核实) | — | — | 536 | `newapi` · OpenAI / GPT · 编程专线 · 多模态 |
| 27 | [**码愿 WishToApp**](https://www.aiapipk.com/site/sub2api.wishtoapp.com/)<br/><sub>`sub2api.wishtoapp.com`</sub> | 🟢 1432ms | — (待核实) | — | — | 294 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 28 | [**APIJD**](https://www.aiapipk.com/site/ai.njdcn.com/)<br/><sub>`ai.njdcn.com`</sub> | 🟢 1454ms | — (待核实) | — | — | 224 | `newapi` · 多模态 · Claude · DeepSeek |
| 29 | [**Helstare（舵星）**](https://www.aiapipk.com/site/api.star-mc.top/)<br/><sub>`api.star-mc.top`</sub> | 🟢 1485ms | — (待核实) | — | — | 485 | `newapi` · Claude · OpenAI / GPT · 免费额度 |
| 30 | [**钠API**](https://www.aiapipk.com/site/naapi.cc/)<br/><sub>`naapi.cc`</sub> | 🟢 1487ms | — (待核实) | — | — | 530 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 31 | [**可乐AI**](https://www.aiapipk.com/site/code28.ccwu.cc/)<br/><sub>`code28.ccwu.cc`</sub> | 🟢 1503ms | — (待核实) | — | — | 230 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 32 | [**AnyAIGC AI**](https://www.aiapipk.com/site/anyaigc.ai/)<br/><sub>`anyaigc.ai`</sub> | 🟢 1518ms | — (待核实) | — | **抽测有异常**<br/><sub>33.3% · TTFT 54314ms · 11214.9 tok/s</sub> | 282 | `newapi` · 多模态 · 按量计费 · OpenAI / GPT |
| 33 | [**酷爱api**](https://www.aiapipk.com/site/api.kuai.host/)<br/><sub>`api.kuai.host`</sub> | 🟢 1543ms | — (待核实) | — | — | 282 | `newapi` · OpenAI / GPT · Claude · 国产模型 |
| 34 | [**XB 中转站**](https://www.aiapipk.com/site/xb-api.com/)<br/><sub>`xb-api.com`</sub> | 🟢 1590ms | — (待核实) | — | — | 271 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 35 | [**墨云API**](https://www.aiapipk.com/site/myapi-ai.com/)<br/><sub>`myapi-ai.com`</sub> | 🟢 1618ms | — (待核实) | — | **签名校验异常**<br/><sub>73.3% · TTFT 10569ms · 63.7 tok/s</sub> | 230 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 36 | [**Burncloud**](https://www.aiapipk.com/site/ai.burncloud.com/)<br/><sub>`ai.burncloud.com`</sub> | 🟢 1630ms | — (待核实) | — | — | 370 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 37 | [**AIGC Token**](https://www.aiapipk.com/site/aigc-token.com/)<br/><sub>`aigc-token.com`</sub> | 🟢 1645ms | — (待核实) | — | — | 326 | `newapi` · OpenAI / GPT · 支持发票 · 国产模型 |
| 38 | [**Nebula API**](https://www.aiapipk.com/site/api.xinyun66.cc/)<br/><sub>`api.xinyun66.cc`</sub> | 🟢 1652ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · 多模态 |
| 39 | [**GPTNB**](https://www.aiapipk.com/site/api.gptnb.ai/)<br/><sub>`api.gptnb.ai`</sub> | 🟢 1720ms | — (待核实) | — | — | 450 | `newapi` · DeepSeek · Claude · 多模态 |
| 40 | [**321AI**](https://www.aiapipk.com/site/321ai.cc/)<br/><sub>`321ai.cc`</sub> | 🟢 1643ms | — (待核实) | — | — | 196 | `newapi` · 免费额度 · Gemini · OpenAI / GPT |
| 41 | [**超稳API / Stable API**](https://www.aiapipk.com/site/apiniuma.com/)<br/><sub>`apiniuma.com`</sub> | 🟢 1861ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 42 | [**旺旺中转站**](https://www.aiapipk.com/site/api.bbww.top/)<br/><sub>`api.bbww.top`</sub> | 🟢 1938ms | — (待核实) | — | — | 246 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 43 | [**SuperAI**](https://www.aiapipk.com/site/superai.sbs/)<br/><sub>`superai.sbs`</sub> | 🟢 1971ms | — (待核实) | — | — | 275 | `sub2api` · Claude · OpenAI / GPT · Gemini |
| 44 | [**RunAPI**](https://www.aiapipk.com/site/runapi.co/)<br/><sub>`runapi.co`</sub> | 🟢 1306ms | — (待核实) | — | — | 176 | `newapi` · OpenAI / GPT · 国产模型 · Claude |
| 45 | [**kksj**](https://www.aiapipk.com/site/cnapi.kksj.org/)<br/><sub>`cnapi.kksj.org`</sub> | 🟢 2037ms | — (待核实) | — | — | 274 | `newapi` · OpenAI / GPT · Claude · Gemini |
| 46 | [**GPTNiuX**](https://www.aiapipk.com/site/api.gptniux.com/)<br/><sub>`api.gptniux.com`</sub> | 🟢 2046ms | — (待核实) | — | — | 342 | `newapi` · OpenAI / GPT · DeepSeek · Gemini |
| 47 | [**ZEN-AI**](https://www.aiapipk.com/site/zen-ai.top/)<br/><sub>`zen-ai.top`</sub> | 🟢 2134ms | — (待核实) | — | — | 345 | `newapi` · OpenAI / GPT · Claude · DeepSeek |
| 48 | [**A6API**](https://www.aiapipk.com/site/a6api.co/)<br/><sub>`a6api.co`</sub> | 🟢 1486ms | — (待核实) | — | — | 178 | `newapi` · 免费额度 · 国产模型 · Claude |
| 49 | [**LinoRoute**](https://www.aiapipk.com/site/linoroute.com/)<br/><sub>`linoroute.com`</sub> | 🟢 2217ms | — (待核实) | — | — | 282 | `newapi` · Claude · OpenAI / GPT · Gemini |
| 50 | [**chatfire**](https://www.aiapipk.com/site/api.chatfire.cn/)<br/><sub>`api.chatfire.cn`</sub> | 🟢 2240ms | — (待核实) | — | **服务异常**<br/><sub>33.4% · TTFT 1779ms · 108.4 tok/s</sub> | 784 | `newapi` · OpenAI / GPT · Claude · 多模态 |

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
