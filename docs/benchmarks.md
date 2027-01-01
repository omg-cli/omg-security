# Benchmarks and verification methodology

Every performance metric published by OMG Security is backed by live production telemetry or third-party advisory timestamps. Nothing is synthetic or cherry-picked from offline toy corpora.

## Live rolling telemetry

<!-- OMG-LIVE-METRICS:START -->
Live production telemetry refreshed automatically every 6 hours (last synced **2027-01-01 06:50 UTC**). Verify live numbers at [`/api/v1/firehose/live`](https://security.getomg.dev/api/v1/firehose/live) and [`/api/v1/metrics`](https://security.getomg.dev/api/v1/metrics).

| Metric | Live measured value | Source and scope |
| --- | --- | --- |
| Package archives scanned | **3,739,866** (25,876 in last 60m) | 63 active package ecosystems |
| Median publish-to-scan latency | **22.3 s** (21.7 s realtime, 17.5 s batched) | Zero-storage Rust AST, taint, and YARA-X firehose |
| Average archive scan latency | **103.6 ms** | Full archive unpack, AST/taint, and binary inspection |
| Confirmed Tier-1 malware catches | **266 releases** (8 in last 24h) | Pre-advisory catches plus OSV and GHSA confirmations |
| Median CVE publication-to-intake | **2.85 s** (3.04 s p50 to confirmed index) | 392 of 484 CVEs in 24h indexed under 60 s |
| Indexed advisory corpus | **437,484 CVEs / 781,567 package advisories** | Includes 1,924 CISA KEVs and 297,960 malware advisories |
<!-- OMG-LIVE-METRICS:END -->

## Latest OSV and GHSA confirmed catches

<!-- OMG-LATEST-CONFIRMED:START -->
| Package | Ecosystem | Scan time | Detected (UTC) | Third-party advisory | Public receipt |
| --- | --- | --- | --- | --- | --- |
| `@teamx32/baileys@1.3.3` (2 versions) | npm | `428.4 ms` | 2027-01-01 05:45 UTC | [MAL-2026-22531](https://osv.dev/vulnerability/MAL-2026-22531) | [Timestamped X post](https://x.com/PyRo1121/status/2138882441897001263) |
| `nb-micromamba-kernels@99.0.0` | pypi | `5.40 ms` | 2027-01-01 02:23 UTC | [MAL-2027-3](https://osv.dev/vulnerability/MAL-2027-3) | [Timestamped X post](https://x.com/PyRo1121/status/2138823391469793680) |
| `vite-plugin-asset-stamp@1.0.1` (2 versions) | npm | `6.70 ms` | 2026-12-31 22:18 UTC | [MAL-2027-2](https://osv.dev/vulnerability/MAL-2027-2) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=vite-plugin-asset-stamp&version=1.0.1) |
| `chatly-sdk@3.1.0` | npm | `372.3 ms` | 2026-12-31 17:02 UTC | [GHSA-2jcw-6jv3-39qf](https://osv.dev/vulnerability/GHSA-2jcw-6jv3-39qf) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=chatly-sdk&version=3.1.0) |
| `@rosyn/whats@0.1.12` (2 versions) | npm | `178.3 ms` | 2026-12-31 11:06 UTC | [MAL-2026-22481](https://osv.dev/vulnerability/MAL-2026-22481) | [Timestamped X post](https://x.com/PyRo1121/status/2138454531877081554) |
| `ankitx-helper@1.0.1` (2 versions) | pypi | `7.09 ms` | 2026-12-31 10:52 UTC | [MAL-2026-22537](https://osv.dev/vulnerability/MAL-2026-22537) | [Timestamped X post](https://x.com/PyRo1121/status/2138586816420921382) |
| `@pasqua-dev/baileys@2.1.3` (2 versions) | npm | `82.1 ms` | 2026-12-31 09:02 UTC | [MAL-2026-22456](https://osv.dev/vulnerability/MAL-2026-22456) | [Timestamped X post](https://x.com/PyRo1121/status/2137998576957456744) |
<!-- OMG-LATEST-CONFIRMED:END -->

## Launch benchmark snapshot (2026-12-29 17:37 UTC)

### 1. Firehose throughput and static scan latency

Measured across the production zero-storage firehose from `2026-12-23T22:35:41Z` to `2026-12-29T17:35:39Z` (~5.8 days):

- **Total archives scanned.** 2,458,815 package releases across all 52 ecosystems.
- **Median static archive scan (`p50`).** 42.1 ms per archive.
- **95th percentile archive scan (`p95`).** 2,249.8 ms (includes large binary wheels, browser extensions, and OS packages up to 16 MiB).
- **Median real-time publish-to-scan latency (`p50`).** 10.3 seconds across real-time registries (`npm`, `pypi`, `cargo`, `rubygems`, `nuget`, `packagist`, `hex`).

### 2. CVE and OSV advisory indexing speed

Measured from live [`https://security.getomg.dev/api/v1/metrics`](https://security.getomg.dev/api/v1/metrics) over a 24-hour rolling window (512 initial CVE publications sampled, 792 total CVEs published):

- **Publication to intake (`p50`).** 579 ms.
- **Intake to confirmed index (`p50`).** 92 ms.
- **Publication to confirmed index (`p50`).** 688 ms.
- **Indexed under 60 seconds.** 710 of 792 CVEs (89.6%).
- **Live advisory inventory.** 436,173 CVE records, 1,912 CISA KEVs, 871,996 active OSV advisories, and 296,751 active OSV malware advisories.

### 3. Reproducible pre-advisory malware catch receipts

Each catch below has a verifiable SHA-256 prefix, third-party OSV advisory ID, publish-to-scan latency, and lead time ahead of OSV feed publication:

| Package | Ecosystem | Archive SHA-256 prefix | Publish to scan | Scan ms | First flagged (UTC) | OSV advisory | Lead time ahead of OSV |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `aster-img-config@1.0.0` | npm | `18887551adf8a22d` | 1 s | 0.76 ms | `2026-12-28 16:33:50Z` | [MAL-2026-22404](https://osv.dev/vulnerability/MAL-2026-22404) | ~2h 56m |
| `hbhelper@0.2.0` | PyPI | `53690af0aada56da` | 2 s | 203.4 ms | `2026-12-27 08:08:40Z` | [MAL-2026-22389](https://osv.dev/vulnerability/MAL-2026-22389) | Pre-advisory |
| `apmixbot@1.0.1` | npm | `275808aa205748e0` | 3 s | 6.9 ms | `2026-12-28 01:25:22Z` | [MAL-2026-22386](https://osv.dev/vulnerability/MAL-2026-22386) | 15h 48m |
| `@apmixbot/dsh-api-gateway@0.2.1-rc.2` | npm | `82f295cc4dae8cea` | 11 s | 7.8 ms | `2026-12-28 01:26:07Z` | [MAL-2026-22383](https://osv.dev/vulnerability/MAL-2026-22383) | 15h 47m |
| `cintaa-baileys@1.0.7` | npm | `d02bcc49522eba86` | 7 s | 3,269.7 ms | `2026-12-28 05:10:29Z` | [MAL-2026-22387](https://osv.dev/vulnerability/MAL-2026-22387) | 12h 03m |
| `@xsat34/baileys@7.0.2` | npm | `51421c2969654048` | 6 s | 1,830.6 ms | `2026-12-28 10:53:17Z` | [MAL-2026-22384](https://osv.dev/vulnerability/MAL-2026-22384) | 6h 20m |
| `ya-dlsc0rd@0.1.0` | PyPI | `f7af42d073064924` | 5 s | 41.4 ms | `2026-12-28 11:20:59Z` | [MAL-2026-22382](https://osv.dev/vulnerability/MAL-2026-22382) | 5h 19m |
| `newrelic_nsq_plugin@9.9.11` | RubyGems | `9d7a2bdc91c404bf` | 4 s | 5.1 ms | `2026-12-24 10:24:15Z` | [MAL-2026-22314](https://osv.dev/vulnerability/MAL-2026-22314) | 4h 20m |
| `swiftfetch@2.34.2` | PyPI | `134771977407cde4` | 4 s | 25.5 ms | `2026-12-25 10:38:52Z` | [MAL-2026-22355](https://osv.dev/vulnerability/MAL-2026-22355) | 4h 01m |

## Verify these numbers yourself

1. Query live delivery and inventory metrics:

```bash
curl -fsS "https://security.getomg.dev/api/v1/metrics" | jq '{inventory, delivery: {p50_intake_ms: .delivery.publication_to_intake.p50_ms, p50_index_ms: .delivery.publication_to_confirmed_index.p50_ms}}'
```

2. Inspect the live Proof Ledger and Firehose:
   - [`https://security.getomg.dev/proof`](https://security.getomg.dev/proof)
   - [`https://security.getomg.dev/detections`](https://security.getomg.dev/detections)
   - [`https://security.getomg.dev/firehose`](https://security.getomg.dev/firehose)
   - [`https://security.getomg.dev/sources#delivery`](https://security.getomg.dev/sources#delivery)
