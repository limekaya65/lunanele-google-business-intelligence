# Security audit report: Lunanele Google BI (`lunanele-google-business-intelligence`)

Date: 2026-12-18. Auditor: Claude (AI), working for Lunanele Holdings under the group security mandate in `CLAUDE.md`.

**Gate status: AWAITING INFRASTRUCTURE VERIFICATION**

## Scope and method
- Stack: Python FastAPI on Cloud Run, BigQuery.
- Code audited at the default branch; fixes stacked on: main.
- Static analysis: semgrep (community rules, run offline), bandit (Python), gitleaks (full history), npm audit or pip-audit where a manifest exists, shellcheck. Manual review of authentication, authorisation, tenancy and company scoping, input handling, business-logic abuse (maker-checker, duplicates, state machines), secrets and CI.
- Testing was local and synthetic only. No production system, live Cloudflare, Vercel, GitHub or third-party service was tested or changed.
- Not done, so not claimed: DAST against a deployed instance, infrastructure configuration review, penetration testing by a second party.

## Baseline scanner output (before fixes)
- semgrep_findings: 7
- bandit_findings: {'LOW': 2, 'MEDIUM': 1}
- gitleaks_hits: 0

Scanner hits were triaged by hand. Hits that were test fixtures, documented examples or rules that do not apply to this code are not listed as findings. Secret-scanner hits were all test fixtures or placeholders; no real credential was found, and none is reproduced here.

## Verified findings
Only fixed findings are listed. This repository is public, so open (unfixed) findings and residual risks are not published here. They are recorded in the group's private security report.

| ID | Severity | Finding | Location | Status | Evidence |
|---|---|---|---|---|---|

## Verification
- Tests after fixes: not re-run (no code change).
- No code was changed in this repo, so no rescan was needed.

## Residual risk
This repository is public, so open (unfixed) findings and residual risks are not published here. They are recorded in the group's private security report.

## Mandate documents not produced
A threat model is in `THREAT_MODEL.md` (added 2026-12-19, with a second-pass review of the fixes). A DAST report, infrastructure verification and an independent human review are not produced in this pass, because they need a deployed test environment, access to live settings or a second reviewer. They are the remaining gates before SECURITY GATE PASSED.
