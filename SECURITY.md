# Security

## Reporting a vulnerability
Please report vulnerabilities privately through GitHub: open the **Security** tab of this repository and choose **Report a vulnerability**. Do not open a public issue or pull request about it.

Include what is affected, how to reproduce it, and the impact you expect. The Lunanele Holdings team will acknowledge the report and track the fix privately.

## Practices
- Secrets live only in the hosting platform's secret store, never in this repository.
- Every pull request and every push to `main` is scanned for committed secrets (see `.github/workflows`).
- Dependabot keeps dependencies and GitHub Actions current; Actions are pinned to exact commits.
