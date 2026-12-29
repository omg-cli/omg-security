# OMG Security

[![Website](https://img.shields.io/badge/web-security.getomg.dev-0f172a?style=flat-square)](https://security.getomg.dev)
[![Live Firehose](https://img.shields.io/badge/firehose-52_ecosystems-16a34a?style=flat-square)](https://security.getomg.dev/firehose)
[![Remote MCP](https://img.shields.io/badge/MCP-14_tools_(13_free)-2563eb?style=flat-square)](https://security.getomg.dev/mcp-security)
[![System Status](https://img.shields.io/badge/status-live_SLA-0284c7?style=flat-square)](https://security.getomg.dev/status)
[![OpenAPI](https://img.shields.io/badge/API-OpenAPI_3.1-475569?style=flat-square)](https://security.getomg.dev/api/v1/openapi.json)

Pre-CVE supply-chain malware detection across 52 package ecosystems, sub-second CVE and OSV intelligence, and a free 14-tool Remote MCP server for AI coding agents.

> **About this repository.** This is the public documentation, proof ledger, MCP quickstart, and community issue tracker for [OMG Security](https://security.getomg.dev). The detection engine, rulesets, and cloud infrastructure stay private to protect evasion defenses. You can report false positives, submit suspicious packages, or request ecosystems through [GitHub Issues](https://github.com/omg-cli/omg-security/issues).

---

## Measured production speed

<!-- OMG-LIVE-METRICS:START -->
Live production telemetry refreshed automatically every 6 hours (last synced **2026-12-29 17:49 UTC**). Verify live numbers at [`/api/v1/firehose/live`](https://security.getomg.dev/api/v1/firehose/live) and [`/api/v1/metrics`](https://security.getomg.dev/api/v1/metrics).

| Metric | Live measured value | Source and scope |
| --- | --- | --- |
| Package archives scanned | **2,463,574** (19,162 in last 60m) | 52 active package ecosystems |
| Median publish-to-scan latency | **20.3 s** (1m 13s realtime, 8.0 s batched) | Zero-storage Rust AST, taint, and YARA-X firehose |
| Average archive scan latency | **504.3 ms** | Full archive unpack, AST/taint, and binary inspection |
| Confirmed Tier-1 malware catches | **155 releases** (29 in last 24h) | Pre-advisory catches plus OSV and GHSA confirmations |
| Median CVE publication-to-intake | **573.0 ms** (686.5 ms p50 to confirmed index) | 711 of 793 CVEs in 24h indexed under 60 s |
| Indexed advisory corpus | **436,175 CVEs / 778,246 package advisories** | Includes 1,912 CISA KEVs and 297,788 malware advisories |
<!-- OMG-LIVE-METRICS:END -->

---

## Latest third-party confirmed detections

Automatically synced every 6 hours with releases confirmed by OSV or GHSA advisories. Live pre-advisory catches appear seconds after publish on [`https://security.getomg.dev/firehose`](https://security.getomg.dev/firehose).

<!-- OMG-LATEST-CONFIRMED:START -->
| Package | Ecosystem | Scan time | Detected (UTC) | Third-party advisory | Public receipt |
| --- | --- | --- | --- | --- | --- |
| `@emilgroup/discount-sdk@1.14.1-beta.31` | npm | `77.4 ms` | 2026-12-29 17:05 UTC | [MAL-2026-2074](https://osv.dev/vulnerability/MAL-2026-2074) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=%40emilgroup%2Fdiscount-sdk&version=1.14.1-beta.31) |
| `cintaa-baileys@3.5.2` (14 versions) | npm | `243.4 ms` | 2026-12-29 15:05 UTC | [GHSA-5rjp-5vfc-x5cx](https://osv.dev/vulnerability/GHSA-5rjp-5vfc-x5cx) | [Timestamped X post](https://x.com/PyRo1121/status/2137416117937471792) |
| `supunfernando-bail@0.0.31` (7 versions) | npm | `15.56 s` | 2026-12-29 03:47 UTC | [MAL-2026-22364](https://osv.dev/vulnerability/MAL-2026-22364) | [Timestamped X post](https://x.com/PyRo1121/status/2136970546642358358) |
| `ebay-order-management-python-sdk@0.0.2` (2 versions) | pypi | `18.7 ms` | 2026-12-28 18:46 UTC | [MAL-2026-22410](https://osv.dev/vulnerability/MAL-2026-22410) | [Timestamped X post](https://x.com/PyRo1121/status/2137905725334860023) |
| `aster-img@1.4.9` (8 versions) | npm | `308.9 ms` | 2026-12-28 18:09 UTC | [MAL-2026-22402](https://osv.dev/vulnerability/MAL-2026-22402) | [Timestamped X post](https://x.com/PyRo1121/status/2137611342823448723) |
| `aster-img-bin@1.4.8` (2 versions) | npm | `4.34 ms` | 2026-12-28 18:08 UTC | [MAL-2026-22403](https://osv.dev/vulnerability/MAL-2026-22403) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=aster-img-bin&version=1.4.8) |
| `aster-img-config@1.0.1` (2 versions) | npm | `1.20 ms` | 2026-12-28 17:52 UTC | [MAL-2026-22404](https://osv.dev/vulnerability/MAL-2026-22404) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=aster-img-config&version=1.0.1) |
| `ya-dlsc0rd@0.1.0` | pypi | `37.3 ms` | 2026-12-28 11:20 UTC | [MAL-2026-22382](https://osv.dev/vulnerability/MAL-2026-22382) | [Timestamped X post](https://x.com/PyRo1121/status/2137509419575312861) |
| `@xsat34/baileys@7.0.2` | npm | `1.83 s` | 2026-12-28 10:53 UTC | [MAL-2026-22384](https://osv.dev/vulnerability/MAL-2026-22384) | [Timestamped X post](https://x.com/PyRo1121/status/2137504174543610169) |
| `@xsat34/libsignal@2.0.1` | npm | `104.4 ms` | 2026-12-28 10:50 UTC | [GHSA-j7h4-rfc4-gp6p](https://osv.dev/vulnerability/GHSA-j7h4-rfc4-gp6p) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=%40xsat34%2Flibsignal&version=2.0.1) |
<!-- OMG-LATEST-CONFIRMED:END -->

---

## Proof of concept and verified speed receipts

Every package below was scanned and flagged by the OMG Security firehose seconds after publication and hours before public OSV or GHSA advisories existed. Every row links to the third-party OSV advisory and, where tweeted live, the timestamped public X post.

| Package | Ecosystem | Publish to scan | Scan time | Lead time ahead of OSV | Third-party confirmation | Public receipt |
| --- | --- | --- | --- | --- | --- | --- |
| `aster-img-config@1.0.0` | npm | **1 s** | `0.76 ms` | ~2h 56m | [MAL-2026-22404](https://osv.dev/vulnerability/MAL-2026-22404) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=npm&name=aster-img-config&version=1.0.0) |
| `hbhelper@0.2.0` | PyPI | **2 s** | `203.4 ms` | Pre-advisory | [MAL-2026-22389](https://osv.dev/vulnerability/MAL-2026-22389) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=pypi&name=hbhelper&version=0.2.0) |
| `apmixbot@1.0.1` | npm | **3 s** | `6.9 ms` | **15h 48m ahead** | [MAL-2026-22386](https://osv.dev/vulnerability/MAL-2026-22386) | [Timestamped X post](https://x.com/PyRo1121/status/2137359430828085466) |
| `@apmixbot/dsh-api-gateway@0.2.1-rc.2` | npm | **11 s** | `7.8 ms` | **15h 47m ahead** | [MAL-2026-22383](https://osv.dev/vulnerability/MAL-2026-22383) | [Timestamped X post](https://x.com/PyRo1121/status/2137378030070751467) |
| `cintaa-baileys@1.0.7` | npm | **7 s** | `3.3 s` | **12h 03m ahead** | [MAL-2026-22387](https://osv.dev/vulnerability/MAL-2026-22387) | [Timestamped X post](https://x.com/PyRo1121/status/2137416117937471792) |
| `@xsat34/baileys@7.0.2` | npm | **6 s** | `1.8 s` | **6h 20m ahead** | [MAL-2026-22384](https://osv.dev/vulnerability/MAL-2026-22384) | [Timestamped X post](https://x.com/PyRo1121/status/2137504174543610169) |
| `ya-dlsc0rd@0.1.0` | PyPI | **5 s** | `41.4 ms` | **5h 19m ahead** | [MAL-2026-22382](https://osv.dev/vulnerability/MAL-2026-22382) | [Timestamped X post](https://x.com/PyRo1121/status/2137509419575312861) |
| `newrelic_nsq_plugin@9.9.11` | RubyGems | **4 s** | `5.1 ms` | **4h 20m ahead** | [MAL-2026-22314](https://osv.dev/vulnerability/MAL-2026-22314) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=rubygems&name=newrelic_nsq_plugin&version=9.9.11) |
| `swiftfetch@2.34.2` | PyPI | **4 s** | `25.5 ms` | **4h 01m ahead** | [MAL-2026-22355](https://osv.dev/vulnerability/MAL-2026-22355) | [Timestamped X post](https://x.com/PyRo1121/status/2136472256641405169) |
| `centaur-sdk@0.0.1` | PyPI | **4 s** | `1.9 ms` | Pre-advisory | [MAL-2026-22354](https://osv.dev/vulnerability/MAL-2026-22354) | [Live API check](https://security.getomg.dev/api/v1/packages/check?ecosystem=pypi&name=centaur-sdk&version=0.0.1) |

See the full live stream at [`https://security.getomg.dev/firehose`](https://security.getomg.dev/firehose) and the complete reproducible methodology in [`docs/benchmarks.md`](docs/benchmarks.md).

---

## Try it in 5 seconds (no API key required)

Run any of these commands directly from your terminal. Public lookups are free at 60 requests per minute with no signup.

### 1. Check a confirmed malicious npm release

```bash
curl -fsS -G "https://security.getomg.dev/api/v1/packages/check" \
  --data-urlencode "ecosystem=npm" \
  --data-urlencode "name=aster-img-config" \
  --data-urlencode "version=1.0.0"
```

Abbreviated live response:

```json
{
  "schema_version": 1,
  "ecosystem": "npm",
  "name": "aster-img-config",
  "version": "1.0.0",
  "malware": true,
  "malware_classification": "known_malware",
  "policy_evaluation": {
    "preset": "balanced",
    "decision": "block",
    "reason": "Confirmed known malware in advisory feed."
  },
  "firehose_malware": {
    "confirmed": true,
    "tier1": true,
    "verdict": "malicious",
    "osv_advisory_id": "MAL-2026-22404",
    "scanned_at": "2026-12-28 16:33:50.134+00"
  },
  "fix_guidance": {
    "action": "remove",
    "command": "npm uninstall aster-img-config"
  }
}
```

### 2. Inspect the Remote MCP server card

```bash
curl -fsS -H "Accept: application/json" "https://security.getomg.dev/mcp"
```

```json
{
  "name": "omg-security",
  "version": "2.0.0",
  "transport": "streamable-http",
  "endpoint": "https://security.getomg.dev/mcp",
  "protocol_version": "2025-11-25",
  "tools_count": 14
}
```

### 3. Inspect live CVE and OSV indexing speed

```bash
curl -fsS "https://security.getomg.dev/api/v1/metrics"
```

More REST examples in curl, Node.js, and Python are in [`docs/api-examples.md`](docs/api-examples.md).

---

## Remote MCP quickstart for AI coding agents

AI coding agents run `npm install`, `pip install`, and `cargo add` autonomously. Pointing your agent at `https://security.getomg.dev/mcp` lets it vet every package before installing it. **13 of 14 tools are free forever at 60 req/min with no signup and no API key.**

### Claude Code

```bash
claude mcp add --transport http omg-security https://security.getomg.dev/mcp
```

### Cursor (`.cursor/mcp.json`)

```json
{
  "mcpServers": {
    "omg-security": {
      "url": "https://security.getomg.dev/mcp"
    }
  }
}
```

### OpenAI Codex CLI (`~/.codex/config.toml`)

```toml
[mcp_servers.omg_security]
url = "https://security.getomg.dev/mcp"
```

### VS Code / GitHub Copilot (`.vscode/mcp.json`)

```json
{
  "servers": {
    "omg-security": {
      "type": "http",
      "url": "https://security.getomg.dev/mcp"
    }
  }
}
```

Full setup instructions for Windsurf, Zed, authenticated API-key headers, and GitHub Actions CI are in [`docs/mcp-setup.md`](docs/mcp-setup.md).

### All 14 MCP tools

| Tool | What it does | Free tier (60 req/min, no key) |
| --- | --- | --- |
| `install_guard` | Pre-install gate combining malware, CVE, KEV, typosquat, and policy checks | Included |
| `check_package` | Package malware, advisory, cooldown, and release-timeline lookup | Included |
| `check_typosquat` | Typosquat, confusable-character, and AI hallucination (slopsquat) checks | Included |
| `lookup_cve` | Canonical CVE record with CVSS, CISA KEV, EPSS, and EUVD enrichment | Included |
| `package_health` | Maintainer, release cadence, provenance, and hygiene grade | Included |
| `search_security_intel` | Cross-feed search over CVEs, OSV advisories, and live catches | Included |
| `audit_manifest` | Lockfile and manifest audit (`package.json`, `requirements.txt`, `Cargo.toml`, `go.mod`, more) | Included |
| `audit_sbom` | CycloneDX and SPDX SBOM vulnerability and malware audit | Included |
| `audit_code` | Deterministic source-code and secret scanning | Included |
| `audit_workflows` | GitHub Actions workflow supply-chain and script-injection audit | Included |
| `analyze_reachability` | 7-language call-graph reachability for vulnerable dependency symbols | Included |
| `evaluate_policy` | Deterministic allow, warn, or block policy evaluation | Included |
| `remediate_package` | Safe-version upgrade plan (read-only free; automated Fix-PR requires API key) | Plan included; Fix-PR paid |
| `export_signed_evidence` | Signed Ed25519 compliance and audit evidence bundles | API key required |

---

## How it works

```mermaid
flowchart LR
    R["52 Package Registries and CVE/OSV Feeds"] --> F["Zero-Storage Firehose (Rust AST, Taint, YARA-X)"]
    F --> B["Capability Profiling and Version Diff"]
    B --> V["Proof-Carrying Verification and Isolated Detonation"]
    V --> I["Canonical Threat Index (CVEs, KEV, EPSS, OSV, Tier-1 Catches)"]
    I --> A["Public REST API (/api/v1/*)"]
    I --> M["Remote MCP Server (/mcp)"]
    I --> W["Signed Webhooks and Live Firehose UI"]
```

- **Zero-storage scanning.** Package archives are unpacked in memory, analyzed with deterministic Rust AST, taint, symbolic format, and YARA-X checks, and discarded immediately after scanning.
- **Proof-carrying Tier-1 alerts.** Pre-advisory Tier-1 malware catches require corroborated technical evidence (such as source-to-sink exfiltration, symbolic RCE payloads, install-hook droppers, or isolated sandbox detonation) before publishing.
- **No per-seat pricing.** Every developer and coding agent on your team can share one flat plan.

---

## All 52 monitored ecosystems

| Category | Ecosystems |
| --- | --- |
| JavaScript and TypeScript | `npm`, `jsr` |
| Python and ML hubs | `pypi`, `conda`, `huggingface` |
| Systems and native | `cargo`, `go`, `conan`, `vcpkg`, `swiftpm`, `cocoapods`, `opam` |
| Enterprise VM and web | `maven`, `nuget`, `packagist`, `rubygems`, `hex`, `pub`, `clojars`, `cpan`, `luarocks`, `cran`, `julia`, `hackage`, `wordpress` |
| IDE, browser, and agent plugins | `vscode`, `openvsx`, `jetbrains`, `amo`, `mcp` |
| Linux and BSD packages | `alpine`, `arch`, `aur`, `debian`, `ubuntu`, `fedora`, `homebrew`, `nixpkgs`, `freebsd`, `gentoo`, `void` |
| Windows packages | `winget`, `chocolatey`, `scoop`, `psgallery` |
| IaC, CI/CD, and containers | `githubactions`, `terraform`, `artifacthub`, `dockerhub`, `ansible`, `puppet`, `chef` |

---

## Pricing

| Plan | Price | Rate limit | API keys | Package watchlists | Signed webhooks |
| --- | --- | --- | --- | --- | --- |
| **Public** | **$0** | 60 req/min | None needed | None | None |
| **Pro** | **$19 / mo** | 300 req/min | 5 | 200 | 16 |
| **Team** | **$69 / mo** (`$0/seat`) | 1,200 req/min | 25 | 1,000 | 64 |
| **Enterprise** | **Custom** (`$0/seat`) | 2,400+ req/min | 100+ | 10,000+ | 256+ |

Enterprise adds SAML 2.0 and OIDC SSO, SCIM 2.0 provisioning, 5-role RBAC, IP CIDR allowlisting, SIEM audit export, policy waivers, and a 99.9% uptime SLA target. Full details are at [`https://security.getomg.dev/pricing`](https://security.getomg.dev/pricing).

---

## Links and community

- Live Firehose: [`https://security.getomg.dev/firehose`](https://security.getomg.dev/firehose)
- Verified Detections and Proof Ledger: [`https://security.getomg.dev/detections`](https://security.getomg.dev/detections) and [`https://security.getomg.dev/proof`](https://security.getomg.dev/proof)
- API Playground and OpenAPI Spec: [`https://security.getomg.dev/docs/playground/`](https://security.getomg.dev/docs/playground/)
- System Status and SLA: [`https://security.getomg.dev/status`](https://security.getomg.dev/status)
- Trust Center: [`https://security.getomg.dev/trust`](https://security.getomg.dev/trust)
- OMG CLI: [`https://github.com/omg-cli/omg`](https://github.com/omg-cli/omg)
- False positive reports and malware submissions: [Open an issue](https://github.com/omg-cli/omg-security/issues/new/choose)
- Security disclosures: See [`SECURITY.md`](SECURITY.md) or email `security@getomg.dev`
