# Encrypt HumanID

> Create a HumanID (verifiable credential) by encrypting metadata and storing it in IPFS
> Canonical docs: https://docs.verifik.co/biometrics/humanID-encrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt`

Create a Zero-Knowledge HumanID verifiable credential by encrypting private metadata directly to the owner's face without storing any biometric template on disk. Optionally pins the encrypted proof to IPFS.

- Zero Biometric Template Storage
- Optional IPFS Pinning
- Powered by zelf.world ZK encryption

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | Public key-value map (string values only) stored alongside the HumanID. |
| `metadata` | `object` | Yes | — | Private key-value map (string values only) encrypted into the HumanID. |
| `faceBase64` | `string` | Yes | — | Base64-encoded facial image of the owner. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | Capture operating system (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | Unique alphanumeric identifier (no spaces or special characters). Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | Require a live face when decrypting this HumanID later. |
| `livenessDetectionPriorCreation` | `boolean` | No | — | Require a live face check during HumanID creation. |
| `tolerance` | `string` | No | `HARDENED` | Liveness anti-spoof strictness. Defaults to `HARDENED` when `requireLiveness` is `true`. Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | Optional password layer for additional security. Example: `StrongPass#2026`. |
| `referenceFaceBase64` | `string` | No | — | Optional reference face image. |
| `verifierKey` | `string` | No | — | Optional verifier key. |
| `storageProvider` | `string` | No | `ipfs` | Store in IPFS (`ipfs`) or return without Verifik persistence (`none`). Values: `ipfs`, `none`. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "requireLiveness": false,
  "tolerance": "HARDENED",
  "password": "StrongPass#2026",
  "os": "DESKTOP",
  "identifier": "usr88421",
  "publicData": {
    "role": "verified_member",
    "country": "CO",
    "kycTier": "level_2"
  },
  "metadata": {
    "documentNumber": "1020304050",
    "recoveryPhrase": "example-encrypted-payload"
  }
}
```

### Sample Responses

#### 200 OK

Encrypted HumanID token, IPFS pinning metadata, and credit usage record.

```json
{
  "data": {
    "humanID": "A39T6XGv2ld+/lwCeB11tcXKFUE2+4LkYwr2BfVwko8OvAqFCavD2S5o62IsxIH8...",
    "ipfs": {
      "url": "https://ipfs.verifik.co/ipfs/bafkreibu6ouy66tv7mmqbf4rxjd2tywdhfad2vri2sk562bltuz663imwu",
      "IpfsHash": "bafkreibu6ouy66tv7mmqbf4rxjd2tywdhfad2vri2sk562bltuz663imwu",
      "PinSize": 965,
      "pinned": true,
      "metadata": [
        "role",
        "country",
        "kycTier"
      ]
    }
  },
  "credits": {
    "amount": -0.84,
    "status": "approved",
    "product": "humanAuthn"
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

```json
{
  "message": "Access Forbidden",
  "code": "FORBIDDEN"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"faceBase64\" is required",
  "code": "MissingParameter"
}
```

## Notes

- HumanAuthn uses encryption from [zelf.world](https://zelf.world). The Verifik product field is `humanID`.
- The `humanID` token contains encrypted private `metadata` accessible only to the face owner.
- `identifier` must be alphanumeric only; `publicData` and `metadata` accept string key-value pairs only.
- Use `tolerance` (not `livenessLevel`, which is ignored by this proxy).

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/human-id/encrypt
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `publicData`, `metadata`, `faceBase64`, `os`, `identifier`, `requireLiveness`. Optional: `livenessDetectionPriorCreation`, `tolerance`, `password`, `referenceFaceBase64`, `verifierKey`, `storageProvider`.
