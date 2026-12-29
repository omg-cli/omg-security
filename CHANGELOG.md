# Changelog

Public product milestones for [OMG Security](https://security.getomg.dev).

## 2026-12-29

- **Precision and recall upgrades across all 52 ecosystems.** Shipped capability profiling, version-to-version capability baselines, AST sink hashing, proof-carrying Tier-1 verification certificates, and isolated sandbox detonation telemetry upgrades.
- **Live Firehose public feed.** Pre-advisory Tier-1 catches now appear immediately on [`https://security.getomg.dev/firehose`](https://security.getomg.dev/firehose) alongside OSV and GHSA confirmation badges.
- **Remote MCP v2.0.0.** Added `audit_workflows` and `install_guard`, bringing the Streamable HTTP endpoint at `https://security.getomg.dev/mcp` to 14 tools (13 free at 60 req/min with no API key).
- **2.45M+ archives scanned.** Reached 2,458,815 scanned archives across all 52 ecosystems with a 42.1 ms median static scan time and 10.3 s median real-time publish-to-scan latency.

## 2026-12-28

- **Expanded real-time Linux and source distro coverage.** Added direct real-time ingestion across Alpine, Arch, AUR, Debian, Ubuntu, Fedora, FreeBSD, Gentoo, Void, Nixpkgs, and Homebrew.
- **API resilience hardening.** Added automatic upstream retry, 2 MiB payload support, stale-on-error cache fallback, and `GET /mcp` JSON discovery.

## 2026-12-26

- **Public Remote MCP launch.** Released zero-signup Streamable HTTP MCP access for Claude Code, Cursor, Codex, and VS Code at `https://security.getomg.dev/mcp`.
- **Flat team pricing.** Published flat `$19/mo` Pro and `$69/mo` Team (`$0/seat`, unlimited developers) plans alongside Enterprise SSO, SCIM 2.0, RBAC, and SIEM export.
