# Benchmarks and verification methodology

Every performance metric published by OMG Security is backed by live production telemetry or third-party advisory timestamps. Nothing is synthetic or cherry-picked from offline toy corpora.

## Live rolling telemetry

<!-- OMG-LIVE-METRICS:START -->
Live production telemetry refreshed automatically every 6 hours (last synced **2027-01-02 13:40 UTC**). Verify live numbers at [`/api/v1/firehose/live`](https://security.getomg.dev/api/v1/firehose/live) and [`/api/v1/metrics`](https://security.getomg.dev/api/v1/metrics).

| Metric | Live measured value | Source and scope |
| --- | --- | --- |
| Package archives scanned | **4,173,661** (0 in last 60m) | 63 active package ecosystems |
| Median publish-to-scan latency | **13.5 s** (20.8 s realtime, 4.0 s batched) | Zero-storage Rust AST, taint, and YARA-X firehose |
| Average archive scan latency | **118.7 ms** | Full archive unpack, AST/taint, and binary inspection |
| Confirmed Tier-1 malware catches | **277 releases** (7 in last 24h) | Pre-advisory catches plus OSV and GHSA confirmations |
| Median CVE publication-to-intake | **2.25 s** (2.41 s p50 to confirmed index) | 194 of 262 CVEs in 24h indexed under 60 s |
| Indexed advisory corpus | **437,785 CVEs / 782,021 package advisories** | Includes 1,927 CISA KEVs and 297,982 malware advisories |
<!-- OMG-LIVE-METRICS:END -->

## Latest OSV and GHSA confirmed catches

<!-- OMG-LATEST-CONFIRMED:START -->
| Package | Ecosystem | Scan time | Detected (UTC) | Third-party advisory | Public receipt |
| --- | --- | --- | --- | --- | --- |
| `jeobts@0.0.7` | npm | `1.26 s` | 2027-01-02 02:46 UTC | [GHSA-h7fr-6pxx-9gw4](https://osv.dev/vulnerability/GHSA-h7fr-6pxx-9gw4) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=jeobts&version=0.0.7) |
| `amazon-payment-services@0.0.2` | npm | `7.19 ms` | 2027-01-01 23:12 UTC | [MAL-2027-12](https://osv.dev/vulnerability/MAL-2027-12) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=amazon-payment-services&version=0.0.2) |
| `cryptonia@0.0.1` | pypi | `629.2 ms` | 2027-01-01 16:42 UTC | [MAL-2027-8](https://osv.dev/vulnerability/MAL-2027-8) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=pypi&name=cryptonia&version=0.0.1) |
| `voidx-helper@1.0.0` | pypi | `5.71 ms` | 2027-01-01 16:08 UTC | [MAL-2027-9](https://osv.dev/vulnerability/MAL-2027-9) | [Timestamped X post](https://x.com/PyRo1121/status/2139031036336173180) |
| `kryptonia@0.1.0` | npm | `72.3 ms` | 2027-01-01 14:22 UTC | [MAL-2027-7](https://osv.dev/vulnerability/MAL-2027-7) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=kryptonia&version=0.1.0) |
| `mayx-blog@0.0.0-gab12cbe` | npm | `192.0 ms` | 2027-01-01 13:47 UTC | [GHSA-gmwr-j73c-6xw3](https://osv.dev/vulnerability/GHSA-gmwr-j73c-6xw3) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=mayx-blog&version=0.0.0-gab12cbe) |
| `cryptonia@0.1.0` | npm | `154.3 ms` | 2027-01-01 13:17 UTC | [MAL-2027-6](https://osv.dev/vulnerability/MAL-2027-6) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=cryptonia&version=0.1.0) |
| `nb-micromamba-kernels@99.0.0` | pypi | `5.40 ms` | 2027-01-01 02:23 UTC | [MAL-2027-3](https://osv.dev/vulnerability/MAL-2027-3) | [Timestamped X post](https://x.com/PyRo1121/status/2138823391469793680) |
| `vite-plugin-asset-stamp@1.0.1` (2 versions) | npm | `6.70 ms` | 2026-12-31 22:18 UTC | [MAL-2027-2](https://osv.dev/vulnerability/MAL-2027-2) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=vite-plugin-asset-stamp&version=1.0.1) |
| `chatly-sdk@3.1.0` | npm | `372.3 ms` | 2026-12-31 17:02 UTC | [GHSA-2jcw-6jv3-39qf](https://osv.dev/vulnerability/GHSA-2jcw-6jv3-39qf) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=chatly-sdk&version=3.1.0) |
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
