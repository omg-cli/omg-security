# Security policy

## Reporting a vulnerability in OMG Security

Do not open a public GitHub issue for security vulnerabilities in `security.getomg.dev`, the public API, the Remote MCP server, or account authentication.

Send private vulnerability reports to **security@getomg.dev** with:

- The affected endpoint or component.
- Steps to reproduce or a minimal proof of concept.
- Potential impact and any suggested remediation.

Our machine-readable disclosure policy is published at [`https://security.getomg.dev/.well-known/security.txt`](https://security.getomg.dev/.well-known/security.txt).

## Reporting malicious packages or false positives

- **Malicious packages or missed detections.** Open a [Malware or Missed Detection issue](https://github.com/omg-cli/omg-security/issues/new?template=malware-report.yml) with the ecosystem, package name, version, and archive SHA-256 if known.
- **False positives.** Open a [False Positive Report issue](https://github.com/omg-cli/omg-security/issues/new?template=false-positive.yml) so we can verify and clear the release promptly.

## Data handling

- The OMG Security firehose operates in zero-storage mode for scanned package archives. Archives are unpacked in memory, inspected deterministically, and discarded.
- Public verification keys (JWKS) for signed webhooks and evidence bundles are published at [`https://security.getomg.dev/.well-known/jwks.json`](https://security.getomg.dev/.well-known/jwks.json).
- Privacy policy: [`https://security.getomg.dev/privacy`](https://security.getomg.dev/privacy).
- Trust Center: [`https://security.getomg.dev/trust`](https://security.getomg.dev/trust).
