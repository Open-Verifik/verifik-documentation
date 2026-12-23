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
| Create Self-Service Challenge | `POST /v3/auth/step-up/self` | End-user JWT | Creates a self-service Step-Up challenge (`account.sessions.revoke_all`, `account.passkey.register`, `account.passkey.delete`). |
| Check Status | `GET /v3/auth/step-up/{id}` | Operator JWT | Returns `pending`, `completed`, `expired`, or `failed` plus `sandbox: true | false`. |
| Verify Proof (Server) | `POST /v3/auth/step-up/verify` | Operator JWT | Verifies `proofToken`, `expectedActionType`, `expectedActionMetadata`, `expectedSub`, and `sandbox`. Fails closed with `403` (`step_up_action_hash_mismatch`) on any tampering. |
| Offline JWKS | `GET /.well-known/jwks.json` | Public | Rotating ES256 public keys for offline verification of `typ: "verifik.step_up+jwt"` tokens (5m TTL). |

## Communication OTP Endpoints

- `POST /v2/communication/email` — `{ project, validationMethod: "verificationCode"|"manual", email, type }`
- `POST /v2/communication/sms` — `{ phone, countryCode, language }`
- `POST /v2/communication/whatsapp` — `{ phone, countryCode, whatsappTemplate }`

## Security Rules

1. Always verify `expectedActionType` and `expectedActionMetadata` (exact amount, currency, beneficiary) before executing a gated transaction.
2. When verifying JWTs offline, pin `algorithms: ["ES256"]`, `issuer: "https://api.verifik.co"`, `audience: projectId`, `payload.typ === "verifik.step_up+jwt"`, and reject `payload.sandbox === true` (`allowSandbox: false` default in `@verifik/access` and `@verifik/access-nextjs`).
3. For self-service account mutations (`403 step_up_required` with `action_type`), call `POST /v3/auth/step-up/self` (`createSelfChallenge`) and pass `stepUpProof` / `x-step-up-proof`, binding the single-use proof across `register/options` + `register/verify`.
4. For `human_id` Step-Up, send only a live selfie (`image`): it opens the HumanID stored for the signed-in person, and a HumanID sent by the caller is not used (`400 missing_human_id_proof` when none is stored); for `kyc`, KYC must be completed within 15 minutes and is single-use (`410 kyc_proof_expired`, `409 step_up_proof_replayed`).

## Reference Docs (Markdown Mirrors)

- SmartAccess Projects Console: `https://ai.verifik.co/smart-access/projects`
- SmartAccess Overview: `https://docs.verifik.co/smartaccess.md`
- Console Setup Wizard & Playground: `https://docs.verifik.co/access/console-setup-and-playground.md`
- SmartAccess SDKs Index: `https://docs.verifik.co/access/sdks.md`
  - Core (`@verifik/access`): `https://docs.verifik.co/access/sdks/core.md`
  - React (`@verifik/access-react`): `https://docs.verifik.co/access/sdks/react.md`
  - Next.js (`@verifik/access-nextjs`): `https://docs.verifik.co/access/sdks/nextjs.md`
  - Angular (`@verifik/access-angular`): `https://docs.verifik.co/access/sdks/angular.md`
- Step-Up Authentication API: `https://docs.verifik.co/access/step-up-authentication.md`
- Step-Up Verification Methods (5 factors: `passkey`, `totp`, `face_liveness`, `human_id`, `kyc`): `https://docs.verifik.co/access/step-up-methods.md`
- OIDC & JWKS: `https://docs.verifik.co/access/oidc-and-jwks.md`
- Passkeys, Magic Links & TOTP MFA: `https://docs.verifik.co/access/passkeys-magic-links-mfa.md`
- Hosted `/account/security` Portal & Self-Service APIs: `https://docs.verifik.co/access/security-portal.md`
- Auth Users, Sessions & Signed Webhooks: `https://docs.verifik.co/access/users-sessions-webhooks.md`
