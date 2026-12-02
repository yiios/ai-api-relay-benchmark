import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  escapeMd,
  formatMultiplierNumber,
  formatOfficialMultiplier,
  renderReadmeEn,
  renderReadmeZh,
  safeSiteUrl,
  syncBenchmark,
  validateSnapshot,
} from '../scripts/update-readme.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXAMPLE_PATH = path.resolve(__dirname, '../data/snapshot.example.json');

test('validateSnapshot rejects malformed payloads and accepts valid v1.0 schema', async () => {
  assert.throws(() => validateSnapshot(null), /root must be a JSON object/);
  assert.throws(() => validateSnapshot({}), /updatedAt/);
  assert.throws(() => validateSnapshot({ updatedAt: '2026-12-02T00:00:00Z' }), /stats/);
  assert.throws(() => validateSnapshot({ updatedAt: '2026-12-02T00:00:00Z', stats: {} }), /topSites/);

  const example = JSON.parse(await fs.readFile(EXAMPLE_PATH, 'utf-8'));
  assert.equal(validateSnapshot(example).schemaVersion, '1.0');
});

test('formatOfficialMultiplier prioritizes officialMultiplierText/officialMultiplier and safely divides discountFold by 10 with <0.01x floor', () => {
  assert.equal(formatMultiplierNumber(0.004), '<0.01x');
  assert.equal(formatMultiplierNumber(0.01), '0.01x');
  assert.equal(formatMultiplierNumber(0), null);
  assert.equal(formatOfficialMultiplier({ officialMultiplierText: '0.25x', officialMultiplier: 0.25, discountFold: 2.5 }), '0.25x');
  assert.equal(formatOfficialMultiplier({ officialMultiplier: 0.42, discountFold: 4.2 }), '0.42x');
  assert.equal(formatOfficialMultiplier({ officialMultiplier: 0.005, discountFold: 0.05 }), '<0.01x');
  assert.equal(formatOfficialMultiplier({ discountFold: 2.5 }), '0.25x');
  assert.equal(formatOfficialMultiplier({ discountFold: 0.04 }), '<0.01x');
  assert.equal(formatOfficialMultiplier(null), null);
});

test('all backend FrontierFamilyKey, probe verdict (8), and pricing event (7) enums render cleanly without raw snake_case', async () => {
  const example = JSON.parse(await fs.readFile(EXAMPLE_PATH, 'utf-8'));

  const allVerdicts = [
    ['recommended', 'Recommended'],
    ['fluctuating', 'Fluctuating'],
    ['low_cache', 'Low Cache'],
    ['billing_warn', 'High Billing'],
    ['suspect_downgrade', 'Suspect Downgrade'],
    ['error', 'Service Error'],
    ['billing_fraud', 'Token Inflation'],
    ['pending', 'Pending Probe'],
  ];

  const allEvents = [
    ['group_ratio_up', 'Ratio Hike'],
    ['group_ratio_down', 'Ratio Cut'],
    ['model_added', 'Model Added'],
    ['model_removed', 'Model Removed'],
    ['cache_ratio_up', 'Cache Ratio Changed'],
    ['rmb_rate_up', 'FX Rate Hike'],
    ['rmb_rate_down', 'FX Rate Cut'],
  ];

  const payload = {
    ...example,
    topSites: [
      {
        ...example.topSites[0],
        rank: 1,
        domain: 'enum-a.example',
        name: 'Enum A',
        siteUrl: 'https://www.aiapipk.com/site/enum-a.example/',
        frontier: {
          primaryModel: 'gpt-5.4',
          discountFold: 0.05,
          officialMultiplier: 0.005,
          officialMultiplierText: '<0.01x',
          familyHighlights: [
            { family: 'gpt', modelLabel: 'gpt-5.4', officialMultiplier: 0.3, discountFold: 3.0 },
            { family: 'grok', modelLabel: 'grok-4', officialMultiplier: 0.4, discountFold: 4.0 },
            { family: 'zhipu', modelLabel: 'glm-5', officialMultiplier: 0.004, discountFold: 0.04 },
          ],
        },
        probe: { activeModels: 1, availability24h: 88.2, avgTtftMs: 910, avgTps: 40, bestVerdict: 'fluctuating', bestVerdictLabel: '偶发波动' },
      },
      {
        ...example.topSites[0],
        rank: 2,
        domain: 'enum-b.example',
        name: 'Enum B',
        siteUrl: 'https://www.aiapipk.com/site/enum-b.example/',
        frontier: {
          primaryModel: 'qwen4-max',
          discountFold: 1.5,
          officialMultiplier: 0.15,
          officialMultiplierText: '0.15x',
          familyHighlights: [
            { family: 'qwen', modelLabel: 'qwen4-max', officialMultiplier: 0.15, discountFold: 1.5 },
            { family: 'kimi', modelLabel: 'kimi-k2', officialMultiplier: 0.22, discountFold: 2.2 },
            { family: 'deepseek', modelLabel: 'deepseek-chat', officialMultiplier: 0.5, discountFold: 5.0 },
          ],
        },
        probe: { activeModels: 1, availability24h: 95, avgTtftMs: 600, avgTps: 50, bestVerdict: 'low_cache', bestVerdictLabel: '缓存偏低' },
      },
      ...allVerdicts
        .filter(([v]) => v !== 'fluctuating' && v !== 'low_cache')
        .map(([v], idx) => ({
          ...example.topSites[0],
          rank: idx + 3,
          domain: `enum-${v}.example`,
          name: `Enum ${v}`,
          siteUrl: `https://www.aiapipk.com/site/enum-${v}.example/`,
          probe: { activeModels: 1, availability24h: 90, avgTtftMs: 700, avgTps: 50, bestVerdict: v, bestVerdictLabel: '' },
        })),
    ],
    recentChanges: allEvents.map(([evType], idx) => ({
      id: idx + 1,
      detectedAt: '2026-12-01T12:00:00.000Z',
      domain: 'enum-a.example',
      siteUrl: 'https://www.aiapipk.com/site/enum-a.example/',
      groupName: 'default',
      modelName: 'claude-sonnet-4-6',
      eventType: evType,
      eventTypeLabel: '',
      oldValue: '1.0',
      newValue: '0.8',
      deltaPct: -20,
    })),
  };

  const zh = renderReadmeZh(payload);
  const en = renderReadmeEn(payload);

  // Family labels + <0.01x floor
  for (const out of [zh, en]) {
    assert.ok(out.includes('GPT 0.30x / Grok 0.40x / GLM <0.01x'));
    assert.ok(out.includes('Qwen 0.15x / Kimi 0.22x / DeepSeek 0.50x'));
    assert.equal(/\b(gpt|grok|zhipu|qwen|kimi)\s+\d/.test(out), false, 'raw lowercase family keys must not leak');
  }

  // All 8 verdicts mapped in English without raw snake_case
  for (const [raw, expectedEn] of allVerdicts) {
    assert.ok(en.includes(`**${expectedEn}**`), `missing English verdict ${expectedEn} for ${raw}`);
    assert.equal(en.includes(`**${raw}**`), false, `raw verdict ${raw} leaked into README_EN.md`);
  }

  // All 7 pricing event types mapped in English without raw snake_case
  for (const [raw, expectedEn] of allEvents) {
    assert.ok(en.includes(`| ${expectedEn} |`), `missing English event ${expectedEn} for ${raw}`);
    assert.equal(en.includes(`| ${raw} |`), false, `raw event ${raw} leaked into README_EN.md`);
  }
});

test('safeSiteUrl sanitizes non-aiapipk URLs and escapeMd protects Markdown tables', () => {
  assert.equal(safeSiteUrl('https://www.aiapipk.com/site/example.com/', 'example.com'), 'https://www.aiapipk.com/site/example.com/');
  assert.equal(safeSiteUrl('javascript:alert(1)', 'relay.test'), 'https://www.aiapipk.com/site/relay.test/');
  assert.equal(escapeMd('Bad | [Name]\nLine2'), 'Bad \\| \\[Name\\] Line2');
});

test('renderReadmeZh and renderReadmeEn render full tables, canonical links, and handle null probe/frontier safely', async () => {
  const example = JSON.parse(await fs.readFile(EXAMPLE_PATH, 'utf-8'));
  const zh = renderReadmeZh(example);
  const en = renderReadmeEn(example);

  // Chinese README assertions
  assert.ok(zh.includes('AIAPIPK 中转站竞技场'));
  assert.ok(zh.includes('https://www.aiapipk.com/site/sample-alpha-relay.example/'));
  assert.ok(zh.includes('**0.25x** `claude-sonnet-4-6`'));
  assert.ok(zh.includes('推荐可用'));
  assert.ok(zh.includes('TTFT 760ms · 71.4 tok/s'));
  assert.ok(zh.includes('倍率下调'));
  assert.ok(zh.includes('`1.0` → `0.8` (-20%)'));
  assert.ok(zh.includes('https://www.aiapipk.com/detect/'));
  assert.ok(zh.includes('https://www.aiapipk.com/directory/'));
  assert.ok(zh.includes('https://www.aiapipk.com/changes/'));
  assert.ok(zh.includes('https://www.aiapipk.com/feed.xml'));
  assert.ok(zh.includes('CC-BY-4.0'));
  assert.equal(zh.includes('?q='), false);

  // English README assertions
  assert.ok(en.includes('AI API Relay Benchmark & Open Dataset'));
  assert.ok(en.includes('https://www.aiapipk.com/site/sample-alpha-relay.example/'));
  assert.ok(en.includes('**Recommended**'));
  assert.ok(en.includes('Ratio Cut'));
  assert.ok(en.includes('Model Added'));
  assert.ok(en.includes('llm-api-purity-check'));
});

test('syncBenchmark fetches from HTTP endpoint and writes snapshot.json, README.md, and README_EN.md', async () => {
  const exampleRaw = await fs.readFile(EXAMPLE_PATH, 'utf-8');
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'aiapipk-bench-'));

  const server = http.createServer((req, res) => {
    if (req.url === '/data/benchmark-summary.json') {
      res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
      res.end(exampleRaw);
      return;
    }
    res.writeHead(404);
    res.end('not found');
  });

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const result = await syncBenchmark({
      url: `http://127.0.0.1:${port}/data/benchmark-summary.json`,
      outDir: tmpDir,
    });
    assert.equal(result.topSitesCount, 3);
    assert.equal(result.recentChangesCount, 2);

    const savedSnap = JSON.parse(await fs.readFile(result.snapshotOutPath, 'utf-8'));
    assert.equal(savedSnap.stats.totalProviders, 412);

    const zh = await fs.readFile(result.readmeZhPath, 'utf-8');
    const en = await fs.readFile(result.readmeEnPath, 'utf-8');
    assert.ok(zh.includes('Sample Alpha Relay'));
    assert.ok(en.includes('Sample Beta Sub2API'));
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await fs.rm(tmpDir, { recursive: true, force: true });
  }
});
