---
name: verifik-kyb-business
description: Verify businesses, tax IDs (NIT, RFC, CNPJ, RUC, RUT, VAT, LEI), legal representatives, and beneficial owners across LATAM, US, UK, and EU with Verifik KYB APIs.
docs: https://docs.verifik.co/business-validation/kyb-business-verification-guide.md
---

# Verifik KYB & Business Verification Skill

Use this skill when verifying legal entities, company registration status, tax registries, legal representatives, and corporate sanctions/AML screening.

## Flagship KYB Endpoints (`https://api.verifik.co`)

| Country / Scope | Endpoint | Required Params | Highlights |
| :--- | :--- | :--- | :--- |
| Colombia (RUES Complete v3) | `GET /v3/co/rues-complete` | `documentType` (`NIT`|`CC`), `documentNumber` | Official Confecámaras RUES v3 registry, legal reps, CIIU activities, renewal status |
| Colombia (RUES Basic v3) | `GET /v3/co/rues` | `documentType`, `documentNumber` | Lightweight RUES v3 lookup |
| Mexico (SAT / Companies) | `GET /v2/mx/company` | `documentType`, `documentNumber` | Mexican corporate / RFC registry check |
| Brazil (CNPJ) | `GET /v2/br/company` | `documentType` (`CNPJ`), `documentNumber` | Receita Federal CNPJ lookup, QSA partners, status |
| Peru (SUNAT v3) | `GET /v3/pe/company` | `documentType` (`RUC`), `documentNumber` | SUNAT RUC status, address, tax condition |
| Chile (SII) | `GET /v2/cl/company` | `documentType` (`RUT`), `documentNumber` | Chilean company tax registry |
| Global Sanctions (OFAC) | `GET /v2/ofac` | `query` | Screen entity names and beneficial owners against OFAC SDN |

## Recommended KYB Pipeline

1. **Discover exact schema first** via MCP (`verifik_list_catalog` with `baseCategory: "business"`, then `verifik_get_feature`) or read the country's `.md` mirror.
2. **Validate the legal entity** (e.g., `GET /v3/co/rues-complete` or `GET /v2/br/company`) and confirm active status.
3. **Screen entity + legal representatives** against sanctions/PEP (`GET /v2/ofac`, country PEP endpoints).
4. **Automate multi-step due diligence**: Use `POST /v2/smart-reports/run` to chain company registry + legal rep ID + AML into a scored PDF dossier.
5. **Slow registries**: For bulk vendor onboarding, send to `https://async.verifik.co/...?type=queue` or `POST /v2/smart-batches`.

## Reference Docs (Markdown Mirrors)

- KYB Guide: `https://docs.verifik.co/business-validation/kyb-business-verification-guide.md`
- Colombia RUES Complete v3: `https://docs.verifik.co/business-validation/rues-complete-v3.md`
- Endpoint Index: `https://docs.verifik.co/llms-api.txt`
