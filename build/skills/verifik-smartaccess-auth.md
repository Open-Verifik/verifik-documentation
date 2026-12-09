---
name: verifik-smartaccess-auth
description: Implement passwordless login (OTP, Passkeys, Magic Links, TOTP MFA), OIDC/JWKS, and action-bound fail-closed AAL2 Step-Up Authentication.
docs: https://docs.verifik.co/smartaccess.md
---

# Verifik SmartAccess & Step-Up Authentication Skill

Use this skill when adding passwordless authentication, OIDC SSO, or cryptographic Step-Up Auth for high-risk actions (wire transfers, payouts, bank edits, role escalations).

## Action-Bound Step-Up Endpoints (`https://api.verifik.co`)

| Operation | Method & Path | Auth | Purpose |
| :--- | :--- | :--- | :--- |
| Create Challenge | `POST /v3/auth/step-up` | Operator JWT | Binds challenge to SHA-256 `actionHash` of `{ actionType, actionMetadata }`. Returns `challengeId` and hosted `challengeUrl`. |
| Check Status | `GET /v3/auth/step-up/{id}` | Operator JWT | Returns `pending`, `completed`, `expired`, or `failed`. |
| Verify Proof (Server) | `POST /v3/auth/step-up/verify` | Operator JWT | Verifies `proofToken`, `expectedActionType`, `expectedActionMetadata`, and `expectedSub`. Fails closed with `403` (`step_up_action_hash_mismatch`) on any tampering. |
| Offline JWKS | `GET /.well-known/jwks.json` | Public | Rotating ES256 public keys for offline verification of `typ: "verifik.step_up+jwt"` tokens (5m TTL). |

## Communication OTP Endpoints

- `POST /v2/communication/email` — `{ project, validationMethod: "verificationCode"|"manual", email, type }`
- `POST /v2/communication/sms` — `{ phone, countryCode, language }`
- `POST /v2/communication/whatsapp` — `{ phone, countryCode, whatsappTemplate }`

## Security Rules

1. Always verify `expectedActionType` and `expectedActionMetadata` (exact amount, currency, beneficiary) before executing a gated transaction.
2. When verifying JWTs offline, pin `algorithms: ["ES256"]`, `issuer: "https://api.verifik.co"`, `audience: projectId`, and `payload.typ === "verifik.step_up+jwt"`.

## Reference Docs (Markdown Mirrors)

- SmartAccess Projects Console: `https://ai.verifik.co/smart-access/projects`
- SmartAccess Overview: `https://docs.verifik.co/smartaccess.md`
- Step-Up Authentication API: `https://docs.verifik.co/access/step-up-authentication.md`
- OIDC & JWKS: `https://docs.verifik.co/access/oidc-and-jwks.md`
- Passkeys, Magic Links & MFA: `https://docs.verifik.co/access/passkeys-magic-links-mfa.md`
