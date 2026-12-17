# Security Policy

## Reporting a vulnerability

Please do not publish exploitable vulnerability details in a
public issue.

Contact the repository maintainer through the contact method
listed on the GitHub profile or repository.

Include:

- Affected component
- Impact
- Reproduction steps
- Suggested mitigation, if known

## Security considerations

- Do not commit API keys, passwords or tokens.
- Do not commit private user conversations or memory files.
- Do not expose the local inference server to untrusted networks.
- Browser localStorage is not encrypted.
- Validate file content and size before processing.
- Review CORS and Android network security configuration.

No security response-time guarantee is currently specified.
