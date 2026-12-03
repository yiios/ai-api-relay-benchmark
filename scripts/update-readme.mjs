#!/usr/bin/env node
/**
 * Zero-dependency Node 18+ updater for AIAPIPK daily benchmark repository.
 *
 * Fetches `https://www.aiapipk.com/data/benchmark-summary.json` (or reads a local
 * JSON snapshot via `--input <file>`), validates the schema, saves `data/snapshot.json`,
 * and renders:
 *   - `README.md`    (Chinese primary leaderboard + 7-day price/model changes)
 *   - `README_EN.md` (English summary + top leaderboard)
 *
 * Usage:
 *   node scripts/update-readme.mjs
 *   node scripts/update-readme.mjs --url https://www.aiapipk.com/data/benchmark-summary.json
 *   node scripts/update-readme.mjs --input data/snapshot.example.json
 *   node scripts/update-readme.mjs --input data/snapshot.example.json --out-dir /tmp/preview
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEFAULT_BENCHMARK_URL = 'https://www.aiapipk.com/data/benchmark-summary.json';
const SITE_ORIGIN = 'https://www.aiapipk.com';
const CLI_REPO_URL = 'https://github.com/yiios/llm-api-purity-check';

const RATE_TIER_EN = {
  L1_curated: 'Verified',
  L2_submitted: 'Submitted',
  L3_description: 'Disclosed',
  L3_status_api: 'Auto-parsed',
  L4_unverified: 'Unverified',
};

const VERDICT_EN = {
  recommended: 'Recommended',
  fluctuating: 'Fluctuating',
  low_cache: 'Low Cache',
  billing_warn: 'High Billing',
  suspect_downgrade: 'Suspect Downgrade',
  error: 'Service Error',
  billing_fraud: 'Token Inflation',
  pending: 'Pending Probe',
};

const VERDICT_ZH = {
  recommended: '推荐可用',
  fluctuating: '偶发波动',
  low_cache: '缓存偏低',
  billing_warn: '计费偏高',
  suspect_downgrade: '疑似降智',
  error: '服务异常',
  billing_fraud: '检出虚报Token',
  pending: '首轮待测',
};

const EVENT_TYPE_EN = {
  group_ratio_up: 'Ratio Hike',
  group_ratio_down: 'Ratio Cut',
  model_added: 'Model Added',
  model_removed: 'Model Removed',
  cache_ratio_up: 'Cache Ratio Changed',
  rmb_rate_up: 'FX Rate Hike',
  rmb_rate_down: 'FX Rate Cut',
};

const EVENT_TYPE_ZH = {
  group_ratio_up: '倍率上调',
  group_ratio_down: '倍率下调',
  model_added: '新模型上架',
  model_removed: '模型下架',
  cache_ratio_up: '缓存倍率变动',
  rmb_rate_up: '汇率上调',
  rmb_rate_down: '汇率下调',
};

const FAMILY_LABEL = {
  claude: 'Claude',
  gpt: 'GPT',
  openai: 'OpenAI',
  gemini: 'Gemini',
  deepseek: 'DeepSeek',
  grok: 'Grok',
  zhipu: 'GLM',
  qwen: 'Qwen',
  kimi: 'Kimi',
};

export function escapeMd(value) {
  return String(value ?? '')
    .replace(/\r?\n+/g, ' ')
    .replace(/\|/g, '\\|')
    .replace(/\[/g, '\\[')
    .replace(/\]/g, '\\]')
    .trim();
}

export function safeSiteUrl(siteUrl, domain) {
  const raw = String(siteUrl || '').trim();
  if (/^https:\/\/www\.aiapipk\.com\/site\/[a-zA-Z0-9._%-]+\/?$/.test(raw)) {
    return raw.endsWith('/') ? raw : `${raw}/`;
  }
  const cleanDomain = String(domain || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9.-]/g, '');
  if (!cleanDomain) return `${SITE_ORIGIN}/directory/`;
  return `${SITE_ORIGIN}/site/${encodeURIComponent(cleanDomain)}/`;
}

export function safeOriginUrl(url, fallbackPath) {
  const raw = String(url || '').trim();
  if (/^https:\/\/www\.aiapipk\.com\//.test(raw)) return raw;
  return `${SITE_ORIGIN}${fallbackPath}`;
}

export function formatMultiplierNumber(mult) {
  if (typeof mult !== 'number' || !Number.isFinite(mult) || mult <= 0) return null;
  return mult < 0.01 ? '<0.01x' : `${mult.toFixed(2)}x`;
}

export function formatOfficialMultiplier(frontier) {
  if (!frontier || typeof frontier !== 'object') return null;
  if (typeof frontier.officialMultiplierText === 'string' && frontier.officialMultiplierText.trim()) {
    return frontier.officialMultiplierText.trim();
  }
  const fromMult = formatMultiplierNumber(frontier.officialMultiplier);
  if (fromMult) return fromMult;
  if (typeof frontier.discountFold === 'number' && Number.isFinite(frontier.discountFold) && frontier.discountFold > 0) {
    return formatMultiplierNumber(frontier.discountFold / 10);
  }
  return null;
}

export function formatDateUtc(iso, includeTime = true) {
  const d = new Date(iso || '');
  if (Number.isNaN(d.getTime())) return String(iso || '-');
  const s = d.toISOString();
  return includeTime ? `${s.slice(0, 16).replace('T', ' ')} UTC` : s.slice(0, 10);
}

export function validateSnapshot(data) {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid benchmark-summary.json: root must be a JSON object');
  }
  if (!data.updatedAt || typeof data.updatedAt !== 'string') {
    throw new Error('Invalid benchmark-summary.json: missing string field "updatedAt"');
  }
  if (!data.stats || typeof data.stats !== 'object') {
    throw new Error('Invalid benchmark-summary.json: missing object field "stats"');
  }
  if (!Array.isArray(data.topSites)) {
    throw new Error('Invalid benchmark-summary.json: "topSites" must be an array');
  }
  if (data.recentChanges != null && !Array.isArray(data.recentChanges)) {
    throw new Error('Invalid benchmark-summary.json: "recentChanges" must be an array');
  }
  return data;
}

function formatStatusCell(site, lang) {
  const latency = typeof site.latencyMs === 'number' && Number.isFinite(site.latencyMs) ? `${Math.round(site.latencyMs)}ms` : '-';
  if (site.status === 'online') return `🟢 ${latency}`;
  if (site.status === 'degraded') return lang === 'zh' ? `🟡 波动 (${latency})` : `🟡 Degraded (${latency})`;
  if (site.status === 'offline') return lang === 'zh' ? '🔴 离线' : '🔴 Offline';
  return `⚪ ${escapeMd(site.status || '-')}`;
}

function formatRateCell(site, lang) {
  const rate =
    typeof site.rmbPerUsd === 'number' && Number.isFinite(site.rmbPerUsd)
      ? `¥${site.rmbPerUsd % 1 === 0 ? site.rmbPerUsd.toFixed(1) : site.rmbPerUsd.toFixed(2)}/$`
      : '—';
  const tier =
    lang === 'zh'
      ? site.rateTierLabel || ''
      : RATE_TIER_EN[site.rateTier] || site.rateTier || '';
  if (rate === '—' && !tier) return '—';
  return tier ? `${rate} (${escapeMd(tier)})` : rate;
}

function formatFrontierCell(site) {
  const mult = formatOfficialMultiplier(site.frontier);
  if (!mult) return '—';
  const primary = site.frontier?.primaryModel ? ` \`${escapeMd(site.frontier.primaryModel)}\`` : '';
  const highlights = Array.isArray(site.frontier?.familyHighlights)
    ? site.frontier.familyHighlights
        .map((h) => {
          if (!h) return null;
          const m =
            formatMultiplierNumber(h.officialMultiplier) ||
            (typeof h.discountFold === 'number' && Number.isFinite(h.discountFold) && h.discountFold > 0
              ? formatMultiplierNumber(h.discountFold / 10)
              : null);
          if (!m) return null;
          const fam = FAMILY_LABEL[h.family] || h.family || '';
          return `${escapeMd(fam)} ${m}`;
        })
        .filter(Boolean)
        .slice(0, 3)
        .join(' / ')
    : '';
  return highlights ? `**${escapeMd(mult)}**${primary}<br/><sub>${highlights}</sub>` : `**${escapeMd(mult)}**${primary}`;
}

function formatProbeCell(site, lang) {
  const p = site.probe;
  if (!p || typeof p !== 'object') {
    if (site.keyVerified) return lang === 'zh' ? '🔑 已验 Key' : '🔑 Key Verified';
    return '—';
  }
  const label =
    lang === 'zh'
      ? p.bestVerdictLabel || VERDICT_ZH[p.bestVerdict] || p.bestVerdict || '已探针'
      : VERDICT_EN[p.bestVerdict] || p.bestVerdict || 'Probed';
  const parts = [`**${escapeMd(label)}**`];
  const metrics = [];
  if (typeof p.availability24h === 'number') metrics.push(`${p.availability24h.toFixed(1)}%`);
  if (typeof p.avgTtftMs === 'number') metrics.push(`TTFT ${Math.round(p.avgTtftMs)}ms`);
  if (typeof p.avgTps === 'number') metrics.push(`${p.avgTps.toFixed(1)} tok/s`);
  if (metrics.length) parts.push(`<br/><sub>${escapeMd(metrics.join(' · '))}</sub>`);
  return parts.join('');
}

function formatDeltaCell(ev) {
  const oldVal = ev.oldValue != null && ev.oldValue !== '' ? `\`${escapeMd(ev.oldValue)}\`` : '—';
  const newVal = ev.newValue != null && ev.newValue !== '' ? `\`${escapeMd(ev.newValue)}\`` : '—';
  const pct =
    typeof ev.deltaPct === 'number' && Number.isFinite(ev.deltaPct)
      ? ` (${ev.deltaPct > 0 ? '+' : ''}${Math.round(ev.deltaPct)}%)`
      : '';
  return `${oldVal} → ${newVal}${pct}`;
}

function formatTagsAndPanel(site) {
  const items = [];
  if (site.panelType) items.push(`\`${escapeMd(site.panelType)}\``);
  if (Array.isArray(site.tags)) {
    for (const t of site.tags.slice(0, 3)) {
      if (t) items.push(escapeMd(t));
    }
  }
  return items.length ? items.join(' · ') : '—';
}

export function renderReadmeZh(snapshot) {
  const s = snapshot.stats || {};
  const pc = s.pricingChanges7d || {};
  const src = snapshot.source || {};
  const lic = snapshot.license || {};

  const homeUrl = safeOriginUrl(src.url, '/');
  const directoryUrl = safeOriginUrl(src.directoryUrl, '/directory/');
  const detectUrl = safeOriginUrl(src.detectUrl, '/detect/');
  const changesUrl = safeOriginUrl(src.changesUrl, '/changes/');
  const feedUrl = safeOriginUrl(src.feedUrl, '/feed.xml');
  const aboutUrl = safeOriginUrl(src.methodologyUrl, '/about/');
  const syncDate = formatDateUtc(snapshot.updatedAt, false);
  const syncTime = formatDateUtc(snapshot.updatedAt, true);
  const badgeDate = encodeURIComponent(syncDate.replace(/-/g, '--'));

  const topSites = Array.isArray(snapshot.topSites) ? snapshot.topSites : [];
  const recentChanges = Array.isArray(snapshot.recentChanges) ? snapshot.recentChanges.slice(0, 20) : [];

  const lines = [
    '# AI API 中转站实时监控榜单与开放数据集（AIAPIPK Benchmark）',
    '',
    `[![Auto Sync](https://img.shields.io/badge/Synced-${badgeDate}-2563eb.svg)](${homeUrl})`,
    `[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](${lic.url || 'https://creativecommons.org/licenses/by/4.0/'})`,
    '[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)',
    `[![Live Radar](https://img.shields.io/badge/Live%20Arena-aiapipk.com-7c3aed.svg)](${homeUrl})`,
    '',
    `[English Summary (README_EN.md)](./README_EN.md) | [在线实时竞技场](${homeUrl}) | [全量 400+ 目录](${directoryUrl}) | [在线防降智/注入检测](${detectUrl}) | [全网价目异动雷达](${changesUrl}) | [RSS 订阅](${feedUrl})`,
    '',
    `> 本仓库通过 GitHub Actions **每日自动同步**来自 **[AIAPIPK 中转站竞技场](${homeUrl})** 的公开脱敏快照（\`/data/benchmark-summary.json\`），追踪全网 Claude / OpenAI GPT / Gemini / DeepSeek 第三方 API 中转站的连通性、真实官价倍率（按 \`discountFold / 10\` 换算，\`1.00x\` = 官方原价）、主动探针可用性与近 7 天价目异动。`,
    `> **上次自动同步**：\`${syncTime}\` · **Schema**：\`v${escapeMd(snapshot.schemaVersion || '1.0')}\` · **零商业返佣，所有数据均可复核**。`,
    '',
    '---',
    '',
    '## 全网监测概览',
    '',
    '| 指标 | 数值 | 说明 |',
    '| :--- | :---: | :--- |',
    `| 追踪中转站总数 | **${s.totalProviders ?? 0}** | 覆盖 New-API / Sub2API / 聚合路由等面板（[查看全量目录](${directoryUrl})） |`,
    `| 当前在线 / 波动 / 离线 | **${s.onlineProviders ?? 0}** / ${s.degradedProviders ?? 0} / ${s.offlineProviders ?? 0} | 自动化连通性巡检实时结果 |`,
    `| 自动抓价 / 已知汇率站点 | **${s.withAutoPricing ?? 0}** / ${s.withKnownRate ?? 0} | 每 3 小时自动抓取公开模型广场与分组倍率 |`,
    `| 主动探针覆盖 | **${s.activeProbeSites ?? 0} 站 / ${s.activeProbeTargets ?? 0} 模型** | 持续实测 TTFT、TPS、真缓存与防注入判定 |`,
    `| 防换壳数字指纹库 | **${s.fingerprintBankModels ?? 38} 款模型** | 覆盖 GPT / Claude / DeepSeek / Gemini / Qwen / Kimi / GLM（[在线验真](${detectUrl})） |`,
    `| 近 7 天确认异动 | **涨价 ${pc.hikes7d ?? 0} · 降价 ${pc.drops7d ?? 0} · 上新 ${pc.additions7d ?? 0} · 下架 ${pc.removals7d ?? 0}** | 覆盖 ${pc.trackedSites ?? 0} 站 / ${pc.trackedGroups ?? 0} 分组（[查看异动时间线](${changesUrl})） |`,
    '',
    '---',
    '',
    `## Top ${topSites.length} 在线与实测透明中转站榜单`,
    '',
    `> 点击站名可直达该站在 AIAPIPK 的完整档案页（含历史失联记录、公开分组倍率与探针详情）。若你正在使用任意中转站，建议先用 **[AIAPIPK 在线检测](${detectUrl})** 或开源零依赖 CLI [\`llm-api-purity-check\`](${CLI_REPO_URL}) 在本机做 10 秒注入与真缓存体检。`,
    '',
    '| # | 站点档案 | 在线延迟 | 充值汇率 | 前沿真实官价倍率 | 主动探针表现 | 自动抓价模型 | 面板与标签 |',
    '| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |',
  ];

  if (topSites.length === 0) {
    lines.push('| — | 暂无快照数据，请运行 `npm run sync` 拉取最新公开数据 | — | — | — | — | — | — |');
  } else {
    for (let i = 0; i < topSites.length; i += 1) {
      const site = topSites[i];
      const rank = site.rank ?? i + 1;
      const url = safeSiteUrl(site.siteUrl, site.domain);
      const displayName = escapeMd(site.name || site.domain);
      const domainSub = site.domain && site.name && site.name.toLowerCase() !== site.domain.toLowerCase()
        ? `<br/><sub>\`${escapeMd(site.domain)}\`</sub>`
        : '';
      const modelCount = site.hasAutoPricing && typeof site.autoModelCount === 'number'
        ? `${site.autoModelCount}`
        : '—';

      lines.push(
        `| ${rank} | [**${displayName}**](${url})${domainSub} | ${formatStatusCell(site, 'zh')} | ${formatRateCell(site, 'zh')} | ${formatFrontierCell(site)} | ${formatProbeCell(site, 'zh')} | ${modelCount} | ${formatTagsAndPanel(site)} |`
      );
    }
  }

  lines.push(
    '',
    `> 想按 Claude / OpenAI / Gemini / DeepSeek 细分筛选或对比更多站点？前往 **[AIAPIPK 全量目录](${directoryUrl})** · [Claude 专区](${SITE_ORIGIN}/tag/claude/) · [OpenAI 专区](${SITE_ORIGIN}/tag/openai/) · [Gemini 专区](${SITE_ORIGIN}/tag/gemini/) · [DeepSeek 专区](${SITE_ORIGIN}/tag/deepseek/)。`,
    '',
    '---',
    '',
    '## 近 7 天确认调价与模型异动摘要',
    '',
    `完整历史时间线见 **[AIAPIPK 价目异动雷达](${changesUrl})**，支持通过 **[RSS Feed](${feedUrl})** 实时订阅。`,
    '',
    '| 时间 (UTC) | 站点 | 分组 / 模型 | 异动类型 | 变更详情 |',
    '| :---: | :--- | :--- | :---: | :--- |'
  );

  if (recentChanges.length === 0) {
    lines.push('| — | 近期暂无确认异动记录 | — | — | — |');
  } else {
    for (const ev of recentChanges) {
      const url = safeSiteUrl(ev.siteUrl, ev.domain);
      const target = [ev.groupName, ev.modelName].filter(Boolean).map((x) => `\`${escapeMd(x)}\``).join(' / ') || '—';
      const label = escapeMd(ev.eventTypeLabel || EVENT_TYPE_ZH[ev.eventType] || ev.eventType || '-');
      lines.push(
        `| ${formatDateUtc(ev.detectedAt, true)} | [${escapeMd(ev.domain)}](${url}) | ${target} | ${label} | ${formatDeltaCell(ev)} |`
      );
    }
  }

  lines.push(
    '',
    '---',
    '',
    '## 防降智 / 防注入 / 假缓存自检工具',
    '',
    '低价汇率不等于低成本——在重度 Coding Agent（Claude Code / Codex / Cursor）场景下，若中转站 **Prompt Caching 命中率为 0%** 或暗中注入系统提示词，真实账单会被放大 5–10 倍：',
    '',
    `- **零安装在线验真**：前往 **[AIAPIPK 在线检测工具](${detectUrl})**（内存直测零落盘，支持 10 秒 A/B/C 单字注入探针、38 模型 1–355 数字指纹、Thinking 签名加密往返、双轮真缓存实测与 SVG 实画降智对比）。`,
    `- **100% 本机零传 Key CLI**：使用开源零依赖命令行工具 [\`llm-api-purity-check\`](${CLI_REPO_URL})，支持 \`--markdown\` 一键导出脱敏体检卡片：`,
    '',
    '```bash',
    'LLM_API_KEY="sk-your-temp-test-key" npx llm-api-purity-check \\',
    '  --base-url https://api.example.com \\',
    '  --model claude-sonnet-4-5 \\',
    '  --checks inject,stream,cache \\',
    '  --markdown',
    '```',
    '',
    '---',
    '',
    '## 开放数据消费（免鉴权 JSON & RSS）',
    '',
    '欢迎开源客户端、导航站、浏览器插件与评测脚本直接消费上游免鉴权静态接口（开启 CORS）：',
    '',
    '- **JSON 汇总快照**：`https://www.aiapipk.com/data/benchmark-summary.json`（本地同步副本见 [`data/snapshot.json`](./data/snapshot.json)）',
    `- **RSS 2.0 异动订阅**：\`${feedUrl}\``,
    `- **测评方法论说明**：[${aboutUrl}](${aboutUrl})`,
    '',
    '本地手动同步命令（仅需 Node.js >= 18，零第三方依赖）：',
    '',
    '```bash',
    'node scripts/update-readme.mjs',
    '```',
    '',
    '---',
    '',
    '## 开源协议与署名要求',
    '',
    '- **脚本与工作流代码**：[MIT License](./LICENSE)',
    `- **数据集与榜单内容**：[${lic.spdx || 'CC-BY-4.0'}](${lic.url || 'https://creativecommons.org/licenses/by/4.0/'})（详见 [NOTICE](./NOTICE)） — ${escapeMd(lic.attributionZh || '数据来源：AIAPIPK 中转站竞技场（https://www.aiapipk.com/），采用 CC-BY-4.0 协议开放。')}`,
    '- **免责声明**：本榜单仅反映自动化抓取与探针在采样时刻的客观观测指标，不构成任何充值或商业背书建议。请务必使用小额测试 Key 自行复核。',
    ''
  );

  return lines.join('\n');
}

export function renderReadmeEn(snapshot) {
  const s = snapshot.stats || {};
  const pc = s.pricingChanges7d || {};
  const src = snapshot.source || {};
  const lic = snapshot.license || {};

  const homeUrl = safeOriginUrl(src.url, '/');
  const directoryUrl = safeOriginUrl(src.directoryUrl, '/directory/');
  const detectUrl = safeOriginUrl(src.detectUrl, '/detect/');
  const changesUrl = safeOriginUrl(src.changesUrl, '/changes/');
  const feedUrl = safeOriginUrl(src.feedUrl, '/feed.xml');
  const aboutUrl = safeOriginUrl(src.methodologyUrl, '/about/');
  const syncDate = formatDateUtc(snapshot.updatedAt, false);
  const syncTime = formatDateUtc(snapshot.updatedAt, true);
  const badgeDate = encodeURIComponent(syncDate.replace(/-/g, '--'));

  const topSites = Array.isArray(snapshot.topSites) ? snapshot.topSites.slice(0, 30) : [];
  const recentChanges = Array.isArray(snapshot.recentChanges) ? snapshot.recentChanges.slice(0, 12) : [];

  const lines = [
    '# AI API Relay Benchmark & Open Dataset (Daily Auto-Sync)',
    '',
    `[![Auto Sync](https://img.shields.io/badge/Synced-${badgeDate}-2563eb.svg)](${homeUrl})`,
    `[![Data License: CC BY 4.0](https://img.shields.io/badge/Data-CC%20BY%204.0-16a34a.svg)](${lic.url || 'https://creativecommons.org/licenses/by/4.0/'})`,
    '[![Code License: MIT](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)',
    '',
    `[中文完整主榜 (README.md)](./README.md) | [Live Arena](${homeUrl}) | [400+ Provider Directory](${directoryUrl}) | [Online Purity & Injection Verifier](${detectUrl}) | [Price Change Radar](${changesUrl}) | [RSS Feed](${feedUrl})`,
    '',
    `> Daily automated snapshot of third-party LLM API relays (Claude, OpenAI GPT, Gemini, DeepSeek) synced from **[AIAPIPK LLM API Relay Benchmark](${homeUrl})** (\`/data/benchmark-summary.json\`). Tracks liveness, real official-price multipliers (\`1.00x\` = official list price), active probe availability/TTFT/TPS, and confirmed 7-day pricing & model changes.`,
    `> **Last synced**: \`${syncTime}\` · **Schema**: \`v${escapeMd(snapshot.schemaVersion || '1.0')}\` · **Zero affiliate kickbacks**.`,
    '',
    '## Network Snapshot',
    '',
    `- **Tracked Providers**: **${s.totalProviders ?? 0}** (${s.onlineProviders ?? 0} online · ${s.degradedProviders ?? 0} degraded · ${s.offlineProviders ?? 0} offline)`,
    `- **Auto-Pricing Coverage**: **${s.withAutoPricing ?? 0}** providers crawled every 3 hours (${s.withKnownRate ?? 0} with known recharge rate)`,
    `- **Active Probes**: **${s.activeProbeSites ?? 0}** providers / **${s.activeProbeTargets ?? 0}** active model probes`,
    `- **Anti-Spoofing Bank**: **${s.fingerprintBankModels ?? 38}** reference models across 7 families ([online verifier](${detectUrl}))`,
    `- **7-Day Confirmed Changes**: ${pc.hikes7d ?? 0} hikes · ${pc.drops7d ?? 0} cuts · ${pc.additions7d ?? 0} new models · ${pc.removals7d ?? 0} removals ([full timeline](${changesUrl}))`,
    '',
    `## Top ${topSites.length} Active & Transparent Relay Providers`,
    '',
    '> See [`README.md`](./README.md) for the complete Top 50 Chinese leaderboard, or click any provider name to view its full historical uptime, pricing tiers, and probe logs on AIAPIPK.',
    '',
    '| # | Provider Archive | Status / Latency | Recharge Rate | Official Multiplier | Active Probe | Auto Models | Panel & Tags |',
    '| :---: | :--- | :---: | :---: | :--- | :--- | :---: | :--- |',
  ];

  if (topSites.length === 0) {
    lines.push('| — | No snapshot data yet. Run `npm run sync` to fetch the latest open dataset. | — | — | — | — | — | — |');
  } else {
    for (let i = 0; i < topSites.length; i += 1) {
      const site = topSites[i];
      const rank = site.rank ?? i + 1;
      const url = safeSiteUrl(site.siteUrl, site.domain);
      const displayName = escapeMd(site.name || site.domain);
      const modelCount = site.hasAutoPricing && typeof site.autoModelCount === 'number' ? `${site.autoModelCount}` : '—';
      lines.push(
        `| ${rank} | [**${displayName}**](${url}) | ${formatStatusCell(site, 'en')} | ${formatRateCell(site, 'en')} | ${formatFrontierCell(site)} | ${formatProbeCell(site, 'en')} | ${modelCount} | ${formatTagsAndPanel(site)} |`
      );
    }
  }

  lines.push(
    '',
    '## Recent Confirmed Price & Model Changes',
    '',
    '| Time (UTC) | Provider | Group / Model | Event | Delta |',
    '| :---: | :--- | :--- | :---: | :--- |'
  );

  if (recentChanges.length === 0) {
    lines.push('| — | No recent confirmed changes in this snapshot | — | — | — |');
  } else {
    for (const ev of recentChanges) {
      const url = safeSiteUrl(ev.siteUrl, ev.domain);
      const target = [ev.groupName, ev.modelName].filter(Boolean).map((x) => `\`${escapeMd(x)}\``).join(' / ') || '—';
      const label = escapeMd(EVENT_TYPE_EN[ev.eventType] || ev.eventType || '-');
      lines.push(
        `| ${formatDateUtc(ev.detectedAt, true)} | [${escapeMd(ev.domain)}](${url}) | ${target} | ${label} | ${formatDeltaCell(ev)} |`
      );
    }
  }

  lines.push(
    '',
    '## Verify Any Relay Locally (Zero API Key Upload)',
    '',
    `Run the open-source, zero-dependency CLI [\`llm-api-purity-check\`](${CLI_REPO_URL}) locally to audit prompt injection, broken Prompt Caching, model swapping (38-model 1–355 fingerprinting), forged Anthropic thinking signatures, and fake streaming — or use the web verifier at **[aiapipk.com/detect/](${detectUrl})**:`,
    '',
    '```bash',
    'LLM_API_KEY="sk-your-temp-test-key" npx llm-api-purity-check \\',
    '  --base-url https://api.example.com \\',
    '  --model claude-sonnet-4-5 \\',
    '  --checks inject,stream,cache \\',
    '  --markdown',
    '```',
    '',
    '## Open Data Endpoints & License',
    '',
    '- **CORS JSON Snapshot**: `https://www.aiapipk.com/data/benchmark-summary.json` (synced copy in [`data/snapshot.json`](./data/snapshot.json))',
    `- **RSS 2.0 Feed**: \`${feedUrl}\``,
    `- **Methodology**: [${aboutUrl}](${aboutUrl})`,
    '- **Code**: [MIT License](./LICENSE)',
    `- **Dataset**: [${lic.spdx || 'CC-BY-4.0'}](${lic.url || 'https://creativecommons.org/licenses/by/4.0/'}) (see [NOTICE](./NOTICE)) — ${escapeMd(lic.attribution || 'Data by AIAPIPK (https://www.aiapipk.com/), licensed under CC BY 4.0.')}`,
    ''
  );

  return lines.join('\n');
}

export async function fetchRemoteSnapshot(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20_000);
  try {
    const res = await fetch(url, {
      headers: {
        accept: 'application/json',
        'user-agent': 'ai-api-relay-benchmark-sync/1.0 (+https://www.aiapipk.com/)',
      },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${url}`);
    }
    const json = await res.json();
    return validateSnapshot(json);
  } finally {
    clearTimeout(timer);
  }
}

export async function syncBenchmark({ url = DEFAULT_BENCHMARK_URL, inputPath = '', outDir }) {
  const snapshot = inputPath
    ? validateSnapshot(JSON.parse(await fs.readFile(inputPath, 'utf-8')))
    : await fetchRemoteSnapshot(url);

  const resolvedOutDir = path.resolve(outDir);
  const dataDir = path.join(resolvedOutDir, 'data');
  await fs.mkdir(dataDir, { recursive: true });

  const snapshotOutPath = path.join(dataDir, 'snapshot.json');
  const readmeZhPath = path.join(resolvedOutDir, 'README.md');
  const readmeEnPath = path.join(resolvedOutDir, 'README_EN.md');

  const readmeZh = renderReadmeZh(snapshot);
  const readmeEn = renderReadmeEn(snapshot);
  const snapshotJson = `${JSON.stringify(snapshot, null, 2)}\n`;

  await Promise.all([
    fs.writeFile(snapshotOutPath, snapshotJson, 'utf-8'),
    fs.writeFile(readmeZhPath, readmeZh, 'utf-8'),
    fs.writeFile(readmeEnPath, readmeEn, 'utf-8'),
  ]);

  return {
    snapshotOutPath,
    readmeZhPath,
    readmeEnPath,
    topSitesCount: snapshot.topSites.length,
    recentChangesCount: Array.isArray(snapshot.recentChanges) ? snapshot.recentChanges.length : 0,
    updatedAt: snapshot.updatedAt,
  };
}

function parseArgs(argv) {
  const opts = {
    url: process.env.BENCHMARK_URL || DEFAULT_BENCHMARK_URL,
    input: '',
    outDir: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'),
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--url') opts.url = argv[++i] || opts.url;
    else if (arg === '--input') opts.input = argv[++i] || '';
    else if (arg === '--out-dir') opts.outDir = argv[++i] || opts.outDir;
    else if (arg === '-h' || arg === '--help') {
      console.log(
        'Usage: node scripts/update-readme.mjs [--url <url> | --input <file>] [--out-dir <dir>]'
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
  return opts;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const opts = parseArgs(process.argv.slice(2));
  syncBenchmark({ url: opts.url, inputPath: opts.input, outDir: opts.outDir })
    .then((res) => {
      console.log(
        `Synced snapshot (${res.updatedAt}): ${res.topSitesCount} top sites, ${res.recentChangesCount} recent changes.`
      );
      console.log(`  - ${res.snapshotOutPath}`);
      console.log(`  - ${res.readmeZhPath}`);
      console.log(`  - ${res.readmeEnPath}`);
    })
    .catch((err) => {
      console.error(`Sync failed: ${err.message}`);
      process.exit(1);
    });
}
