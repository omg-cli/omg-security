# Remote MCP setup guide

OMG Security exposes a Streamable HTTP Model Context Protocol server at:

```text
https://security.getomg.dev/mcp
```

- **Protocol version.** `2025-11-25` (also accepts `2025-06-18`, `2025-03-26`, and `2024-11-05`).
- **Free tier.** 13 of 14 tools work with no signup and no API key at 60 requests per minute per IP.
- **Paid tiers.** Pass `Authorization: Bearer YOUR_OMG_API_KEY` or `X-OMG-API-Key: YOUR_OMG_API_KEY` to unlock higher rate limits (300 to 2,400+ req/min), org policies, automated Fix-PRs, and signed compliance evidence bundles.

## Verify connectivity

```bash
curl -fsS -H "Accept: application/json" "https://security.getomg.dev/mcp"
```

Expected response:

```json
{
  "name": "omg-security",
  "version": "2.0.0",
  "transport": "streamable-http",
  "endpoint": "https://security.getomg.dev/mcp",
  "protocol_version": "2025-11-25",
  "supported_protocol_versions": ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"],
  "tools_count": 14
}
```

## Claude Code

No API key (free tier):

```bash
claude mcp add --transport http omg-security https://security.getomg.dev/mcp
```

With a commercial API key:

```bash
claude mcp add --transport http omg-security https://security.getomg.dev/mcp \
  --header "Authorization: Bearer $OMG_API_KEY"
```

## Cursor

Add to `.cursor/mcp.json` (project) or `~/.cursor/mcp.json` (global):

```json
{
  "mcpServers": {
    "omg-security": {
      "url": "https://security.getomg.dev/mcp"
    }
  }
}
```

With a commercial API key:

```json
{
  "mcpServers": {
    "omg-security": {
      "url": "https://security.getomg.dev/mcp",
      "headers": {
        "Authorization": "Bearer ${env:OMG_API_KEY}"
      }
    }
  }
}
```

## OpenAI Codex CLI

Add to `~/.codex/config.toml`:

```toml
[mcp_servers.omg_security]
url = "https://security.getomg.dev/mcp"
```

With an API key environment variable:

```toml
[mcp_servers.omg_security]
url = "https://security.getomg.dev/mcp"
bearer_token_env_var = "OMG_API_KEY"
```

## VS Code and GitHub Copilot

Add to `.vscode/mcp.json`:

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

## Windsurf

Add to `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "omg-security": {
      "serverUrl": "https://security.getomg.dev/mcp"
    }
  }
}
```

## Recommended agent rule

Add this short instruction to `CLAUDE.md`, `AGENTS.md`, or `.cursorrules` so your coding agent checks packages automatically before installing:

```markdown
Before running npm install, pnpm add, pip install, uv add, cargo add, or go get,
call the omg-security `install_guard` MCP tool with the target ecosystem, package name,
and version. Abort the install if the decision is `block`.
```

## Example prompts to test after setup

- "Use `install_guard` to check `npm` package `aster-img-config` version `1.0.0` before installing."
- "Use `audit_manifest` on my `package.json` and list any reachable CVEs or malware advisories."
- "Use `audit_workflows` on `.github/workflows/ci.yml` to check for unpinned actions or script injection."
- "Use `lookup_cve` on `CVE-2024-3094` and report CISA KEV and EPSS status."
