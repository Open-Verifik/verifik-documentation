---
name: verifik-biometrics-liveness
description: Implement iBeta Level 2 passive face liveness, 1:1 face comparison, combined compare-with-liveness, 1:N face search, and ZK HumanAuthn proofs.
docs: https://docs.verifik.co/biometrics/liveness.md
---

# Verifik Biometrics & Face Recognition Skill

Use this skill when verifying live human presence, matching selfies against ID document portraits, deduplicating users with 1:N search, or issuing privacy-preserving ZK proofs.

## Primary Endpoints (`https://api.verifik.co`)

| Capability | Endpoint | Key Body Fields |
| :--- | :--- | :--- |
| Passive Face Liveness (iBeta Level 2) | `POST /v2/face-recognition/liveness` | `image` (base64 or `https://`), `os` (`DESKTOP` \| `IOS` \| `ANDROID`), `liveness_min_score` (e.g. `0.65`) |
| 1:1 Face Compare | `POST /v2/face-recognition/compare` | `probe` (`string[]`), `gallery` (`string[]`), `search_mode` (`FAST` \| `ACCURATE`), `compare_min_score` (e.g. `0.85`) |
| Combined Compare + Liveness | `POST /v2/face-recognition/compare-with-liveness` | `probe` (`string`), `gallery` (`string[]`), `search_mode`, `liveness_min_score`, `compare_min_score` |
| 1:N Face Search | `POST /v2/face-recognition/search` | `images` (`string[]`), `collection_id`, `min_score`, `search_mode`, `max_results` |
| Create Collection | `POST /v2/face-recognition/collections` | `name`, `description` |
| Create Person | `POST /v2/face-recognition/persons` | `name`, `images`, `collection_id` |
| Delete Person (Destructive) | `DELETE /v2/face-recognition/persons/{id}` | Requires `confirm: true` in MCP and explicit user confirmation |

## Best Practices

1. Prefer `POST /v2/face-recognition/compare-with-liveness` in KYC flows so selfie liveness and ID portrait matching happen atomically in one call.
2. Image URLs must be `https://` (no `http://` or private/localhost IPs). Prefer Base64 from your backend if images live in private buckets.
3. Never log Base64 face images or biometric templates.
4. For privacy-preserving proof-of-humanity without storing biometrics, inspect ZK **HumanAuthn**: `https://docs.verifik.co/biometrics/humanauthn.md`.

## Reference Docs (Markdown Mirrors)

- Face Liveness: `https://docs.verifik.co/biometrics/liveness.md`
- 1:1 Compare: `https://docs.verifik.co/biometrics/compare.md`
- Compare with Liveness: `https://docs.verifik.co/biometrics/compare-with-liveness.md`
- 1:N Search: `https://docs.verifik.co/biometrics/search.md`
