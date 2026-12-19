# Threat model: Lunanele Google BI (`lunanele-google-business-intelligence`)

Date: 2026-12-19. Written from the code and the 2026-12-18 audit; live hosting was not inspected.

- **Assets:** Business and customer acquisition data in BigQuery.
- **Who could attack or misuse it:** Callers of the Cloud Run service.
- **Entry points:** FastAPI service on Cloud Run.
- **Trust boundaries:** Cloud Run IAM to the service; service to BigQuery.

| Category (STRIDE) | Threat | Control in the code (finding ID) |
|---|---|---|
| Information disclosure | Secrets in a public repo | Repo is public; secrets kept out of config/ and infrastructure/ (secrets sweep clean). |

Review this when a new entry point, integration or role is added. Open items are in
the group private security report.
