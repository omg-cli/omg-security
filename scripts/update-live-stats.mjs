#!/usr/bin/env node
/**
 * Refreshes live public telemetry and OSV/GHSA-confirmed catches in README.md
 * and docs/benchmarks.md from public OMG Security JSON endpoints.
 *
 * Zero secrets required. Strictly filters to third-party confirmed advisories
 * (`status === 'confirmed'` with a non-empty `advisory_id`) and escapes all
 * untrusted package/version strings before rendering Markdown tables.
 */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIVE_URL = 'https://security.getomg.dev/api/v1/firehose/live';
const METRICS_URL = 'https://security.getomg.dev/api/v1/metrics';

const METRICS_START = '<!-- OMG-LIVE-METRICS:START -->';
const METRICS_END = '<!-- OMG-LIVE-METRICS:END -->';
const CONFIRMED_START = '<!-- OMG-LATEST-CONFIRMED:START -->';
const CONFIRMED_END = '<!-- OMG-LATEST-CONFIRMED:END -->';

const SAFE_ADVISORY_RE = /^(?:MAL|GHSA|CVE|PYSEC|RUSTSEC|GO)-[A-Za-z0-9._-]+$/u;
const NUMERIC_TWEET_RE = /^\d{10,25}$/u;

export function formatInt(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return '0';
  return Math.round(num).toLocaleString('en-US');
}

export function formatMs(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return 'n/a';
  if (num >= 1000) return `${(num / 1000).toFixed(2)} s`;
  if (num < 10) return `${num.toFixed(2)} ms`;
  return `${num.toFixed(1)} ms`;
}

export function formatSeconds(value) {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return 'n/a';
  if (num < 60) return `${num.toFixed(1)} s`;
  const mins = Math.floor(num / 60);
  const secs = Math.round(num % 60);
  return `${mins}m ${secs}s`;
}

export function formatUtcTimestamp(raw) {
  if (!raw || typeof raw !== 'string') return 'unknown';
  const normalized = raw.includes('T') ? raw : raw.replace(' ', 'T').replace(/\+00$/, 'Z');
  const ms = Date.parse(normalized);
  if (!Number.isFinite(ms)) return 'unknown';
  return new Date(ms).toISOString().replace('T', ' ').slice(0, 16) + ' UTC';
}

/**
 * Strips control characters, newlines, Markdown table pipes, backticks, and
 * HTML brackets so hostile package names or versions cannot inject Markdown.
 */
export function sanitizeCellText(raw, maxLen = 96) {
  const cleaned = String(raw ?? '')
    .replace(/[\r\n\t]+/gu, ' ')
    .replace(/[`|<>\\[\]]/gu, '')
    .replace(/[^\x20-\x7E]/gu, '')
    .trim();
  if (cleaned.length <= maxLen) return cleaned;
  return `${cleaned.slice(0, maxLen - 3)}...`;
}

export function renderLiveMetricsBlock(live, metrics) {
  const totals = live?.totals ?? {};
  const inventory = metrics?.inventory ?? {};
  const delivery = metrics?.delivery ?? {};
  const asOf = formatUtcTimestamp(live?.as_of ?? metrics?.as_of ?? new Date().toISOString());

  const totalScanned = formatInt(totals.total_scanned);
  const ecosystems = formatInt(totals.ecosystems_active ?? 52);
  const last60m = formatInt(totals.last_60m);
  const tier1Total = formatInt(totals.tier1_total);
  const tier124h = formatInt(totals.tier1_24h);
  const avgScanMs = formatMs(totals.avg_scan_ms);
  const p50PubScan = formatSeconds(totals.p50_publish_to_scan_s);
  const p50Realtime = formatSeconds(totals.p50_realtime_publish_to_scan_s);
  const p50Batched = formatSeconds(totals.p50_batched_publish_to_scan_s);

  const p50Intake = formatMs(delivery?.publication_to_intake?.p50_ms);
  const p50Index = formatMs(delivery?.publication_to_confirmed_index?.p50_ms);
  const cves24h = formatInt(inventory.cves_published_24h);
  const under60s = formatInt(delivery?.publication_to_index_write?.under_60s);

  const cveRecords = formatInt(inventory.cve_records);
  const kevCount = formatInt(inventory.known_exploited_cves);
  const pkgAdvisories = formatInt(inventory.package_advisory_ids);
  const malAdvisories = formatInt(inventory.malware_advisory_ids);

  return [
    `Live production telemetry refreshed automatically every 6 hours (last synced **${asOf}**). Verify live numbers at [\`/api/v1/firehose/live\`](https://security.getomg.dev/api/v1/firehose/live) and [\`/api/v1/metrics\`](https://security.getomg.dev/api/v1/metrics).`,
    '',
    '| Metric | Live measured value | Source and scope |',
    '| --- | --- | --- |',
    `| Package archives scanned | **${totalScanned}** (${last60m} in last 60m) | ${ecosystems} active package ecosystems |`,
    `| Median publish-to-scan latency | **${p50PubScan}** (${p50Realtime} realtime, ${p50Batched} batched) | Zero-storage Rust AST, taint, and YARA-X firehose |`,
    `| Average archive scan latency | **${avgScanMs}** | Full archive unpack, AST/taint, and binary inspection |`,
    `| Confirmed Tier-1 malware catches | **${tier1Total} releases** (${tier124h} in last 24h) | Pre-advisory catches plus OSV and GHSA confirmations |`,
    `| Median CVE publication-to-intake | **${p50Intake}** (${p50Index} p50 to confirmed index) | ${under60s} of ${cves24h} CVEs in 24h indexed under 60 s |`,
    `| Indexed advisory corpus | **${cveRecords} CVEs / ${pkgAdvisories} package advisories** | Includes ${kevCount} CISA KEVs and ${malAdvisories} malware advisories |`,
  ].join('\n');
}

export function renderLatestConfirmedBlock(live, maxRows = 10) {
  const catches = Array.isArray(live?.confirmed_catches) ? live.confirmed_catches : [];
  const confirmed = [];
  const seen = new Set();

  for (const item of catches) {
    if (!item || item.status !== 'confirmed') continue;
    const rawAdv = String(item.advisory_id ?? '').split('@')[0].trim();
    if (!SAFE_ADVISORY_RE.test(rawAdv)) continue;
    const eco = sanitizeCellText(item.ecosystem, 24).toLowerCase();
    const name = sanitizeCellText(item.name, 72);
    const version = sanitizeCellText(item.version, 40);
    if (!eco || !name || !version) continue;
    const dedupeKey = `${eco}:${name.toLowerCase()}:${rawAdv}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    confirmed.push({
      eco,
      name,
      version,
      advisoryId: rawAdv,
      versionCount: Number(item.version_count) > 1 ? Math.trunc(Number(item.version_count)) : 1,
      scanMs: formatMs(item.scan_ms),
      scannedAt: formatUtcTimestamp(item.scanned_at),
      tweetId: typeof item.tweet_id === 'string' && NUMERIC_TWEET_RE.test(item.tweet_id.trim())
        ? item.tweet_id.trim()
        : null,
    });
    if (confirmed.length >= maxRows) break;
  }

  if (confirmed.length === 0) {
    return 'No third-party confirmed detections returned in the latest public window. View live catches at [`https://security.getomg.dev/firehose`](https://security.getomg.dev/firehose).';
  }

  const lines = [
    '| Package | Ecosystem | Scan time | Detected (UTC) | Third-party advisory | Public receipt |',
    '| --- | --- | --- | --- | --- | --- |',
  ];

  for (const row of confirmed) {
    const pkgDisplay = row.versionCount > 1
      ? `\`${row.name}@${row.version}\` (${row.versionCount} versions)`
      : `\`${row.name}@${row.version}\``;
    const osvUrl = `https://osv.dev/vulnerability/${encodeURIComponent(row.advisoryId)}`;
    const checkUrl = `https://security.getomg.dev/api/v1/packages/check?ecosystem=${encodeURIComponent(row.eco)}&name=${encodeURIComponent(row.name)}&version=${encodeURIComponent(row.version)}`;
    const receipt = row.tweetId
      ? `[Timestamped X post](https://x.com/PyRo1121/status/${row.tweetId})`
      : `[Live API check](${checkUrl})`;
    lines.push(
      `| ${pkgDisplay} | ${row.eco} | \`${row.scanMs}\` | ${row.scannedAt} | [${row.advisoryId}](${osvUrl}) | ${receipt} |`,
    );
  }

  return lines.join('\n');
}

export function replaceMarkedSection(content, startMarker, endMarker, replacement) {
  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error(`Missing or malformed markers: ${startMarker} .. ${endMarker}`);
  }
  const before = content.slice(0, startIdx + startMarker.length);
  const after = content.slice(endIdx);
  return `${before}\n${replacement}\n${after}`;
}

async function fetchJsonWithTimeout(url, timeoutMs = 15_000) {
  const res = await fetch(url, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'omg-security-public-stats-bot/1.0',
    },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return res.json();
}

export function runSelfTest() {
  assert.equal(sanitizeCellText('pkg|evil`\n<script>'), 'pkgevil script');
  const sampleLive = {
    as_of: '2026-12-29T18:00:00.000Z',
    totals: {
      total_scanned: 2500000,
      ecosystems_active: 52,
      last_60m: 20000,
      tier1_total: 160,
      tier1_24h: 30,
      avg_scan_ms: 350.5,
      p50_publish_to_scan_s: 24.5,
      p50_realtime_publish_to_scan_s: 18.2,
      p50_batched_publish_to_scan_s: 9.1,
    },
    confirmed_catches: [
      {
        ecosystem: 'npm',
        name: 'unconfirmed-pre-osv',
        version: '1.0.0',
        status: 'tier1_pre_advisory',
        advisory_id: null,
        scan_ms: 12,
        scanned_at: '2026-12-29 17:55:00+00',
      },
      {
        ecosystem: 'npm',
        name: 'evil-confirmed|pipe`',
        version: '2.0.0',
        status: 'confirmed',
        advisory_id: 'MAL-2026-99999',
        version_count: 3,
        tweet_id: '2137416117937471792',
        scan_ms: 42.3,
        scanned_at: '2026-12-29 17:50:00+00',
      },
    ],
  };
  const sampleMetrics = {
    as_of: '2026-12-29T18:00:00.000Z',
    inventory: {
      cve_records: 436173,
      cves_published_24h: 792,
      known_exploited_cves: 1912,
      package_advisory_ids: 778245,
      malware_advisory_ids: 297788,
    },
    delivery: {
      publication_to_intake: { p50_ms: 579 },
      publication_to_confirmed_index: { p50_ms: 688 },
      publication_to_index_write: { under_60s: 710 },
    },
  };

  const metricsMd = renderLiveMetricsBlock(sampleLive, sampleMetrics);
  assert.ok(metricsMd.includes('2,500,000'));
  assert.ok(metricsMd.includes('436,173 CVEs'));

  const confirmedMd = renderLatestConfirmedBlock(sampleLive);
  assert.ok(!confirmedMd.includes('unconfirmed-pre-osv'), 'Pre-advisory rows must never be committed');
  assert.ok(confirmedMd.includes('evil-confirmedpipe@2.0.0'));
  assert.ok(confirmedMd.includes('MAL-2026-99999'));
  assert.ok(confirmedMd.includes('https://x.com/PyRo1121/status/2137416117937471792'));

  const doc = `top\n${METRICS_START}\nold\n${METRICS_END}\nmid\n${CONFIRMED_START}\nold2\n${CONFIRMED_END}\nend`;
  const updated = replaceMarkedSection(
    replaceMarkedSection(doc, METRICS_START, METRICS_END, metricsMd),
    CONFIRMED_START,
    CONFIRMED_END,
    confirmedMd,
  );
  assert.ok(updated.includes('2,500,000'));
  assert.ok(updated.includes('MAL-2026-99999'));
  return { ok: true };
}

async function main() {
  const args = new Set(process.argv.slice(2));
  if (args.has('--self-test')) {
    console.log(JSON.stringify(runSelfTest()));
    return;
  }

  const dryRun = args.has('--dry-run');
  const [live, metrics] = await Promise.all([
    fetchJsonWithTimeout(LIVE_URL),
    fetchJsonWithTimeout(METRICS_URL),
  ]);

  if (!live?.totals?.total_scanned || !metrics?.inventory?.cve_records) {
    throw new Error('Public API payload missing expected totals or inventory fields');
  }

  const metricsBlock = renderLiveMetricsBlock(live, metrics);
  const confirmedBlock = renderLatestConfirmedBlock(live, 10);

  const targets = [
    path.join(ROOT_DIR, 'README.md'),
    path.join(ROOT_DIR, 'docs', 'benchmarks.md'),
  ];

  const changedFiles = [];
  for (const filePath of targets) {
    const original = await fs.readFile(filePath, 'utf8');
    let next = replaceMarkedSection(original, METRICS_START, METRICS_END, metricsBlock);
    next = replaceMarkedSection(next, CONFIRMED_START, CONFIRMED_END, confirmedBlock);
    if (next !== original) {
      changedFiles.push(path.relative(ROOT_DIR, filePath));
      if (!dryRun) {
        await fs.writeFile(filePath, next, 'utf8');
      }
    }
  }

  console.log(JSON.stringify({
    ok: true,
    dry_run: dryRun,
    total_scanned: live.totals.total_scanned,
    tier1_total: live.totals.tier1_total,
    changed_files: changedFiles,
  }));
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  main().catch(err => {
    console.error(err instanceof Error ? err.message : String(err));
    process.exitCode = 1;
  });
}
