# Public REST API examples

All examples below work with no API key at 60 requests per minute per IP. For higher rate limits, add `-H "Authorization: Bearer $OMG_API_KEY"`.

Interactive playground: [`https://security.getomg.dev/docs/playground/`](https://security.getomg.dev/docs/playground/)
OpenAPI 3.1 schema: [`https://security.getomg.dev/api/v1/openapi.json`](https://security.getomg.dev/api/v1/openapi.json)

## 1. Check a package release for malware and CVEs

```bash
curl -fsS -G "https://security.getomg.dev/api/v1/packages/check" \
  --data-urlencode "ecosystem=npm" \
  --data-urlencode "name=lodash" \
  --data-urlencode "version=4.17.21"
```

Check a confirmed malware catch (`MAL-2026-22404`, flagged 1 second after publish):

```bash
curl -fsS -G "https://security.getomg.dev/api/v1/packages/check" \
  --data-urlencode "ecosystem=npm" \
  --data-urlencode "name=aster-img-config" \
  --data-urlencode "version=1.0.0"
```

## 2. Check for typosquatting and AI slopsquatting

```bash
curl -fsS -G "https://security.getomg.dev/api/v1/packages/typosquat" \
  --data-urlencode "ecosystem=pypi" \
  --data-urlencode "name=ya-dlsc0rd"
```

## 3. Look up a canonical CVE with KEV and EPSS

```bash
curl -fsS "https://security.getomg.dev/api/v1/cves/CVE-2024-3094"
```

## 4. Audit a manifest file (`package.json`, `requirements.txt`, `Cargo.toml`)

```bash
curl -fsS -X POST "https://security.getomg.dev/api/v1/manifest/audit?type=package.json" \
  -H "Content-Type: text/plain" \
  --data-binary @package.json
```

## 5. Audit a GitHub Actions workflow for supply-chain risk

```bash
curl -fsS -X POST "https://security.getomg.dev/api/v1/workflows/audit" \
  -H "Content-Type: application/json" \
  -d '{
    "files": [
      {
        "path": ".github/workflows/ci.yml",
        "content": "on: pull_request_target\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n"
      }
    ]
  }'
```

## 6. Node.js pre-install check

```js
const url = new URL('https://security.getomg.dev/api/v1/packages/check');
url.searchParams.set('ecosystem', 'npm');
url.searchParams.set('name', 'aster-img-config');
url.searchParams.set('version', '1.0.0');

const res = await fetch(url);
const report = await res.json();

if (report.malware || report.policy_evaluation?.decision === 'block') {
  console.error('Blocked:', report.policy_evaluation?.reason ?? report.why_flagged?.plain_english);
  process.exit(1);
}
console.log('Allowed:', report.name, report.version);
```

## 7. Python pre-install check

```python
import sys
import urllib.parse
import urllib.request
import json

params = urllib.parse.urlencode({
    "ecosystem": "pypi",
    "name": "swiftfetch",
    "version": "2.34.2",
})
with urllib.request.urlopen(f"https://security.getomg.dev/api/v1/packages/check?{params}", timeout=10) as resp:
    report = json.load(resp)

if report.get("malware") or report.get("policy_evaluation", {}).get("decision") == "block":
    print("Blocked:", report.get("policy_evaluation", {}).get("reason"))
    sys.exit(1)
print("Allowed:", report["name"], report["version"])
```
