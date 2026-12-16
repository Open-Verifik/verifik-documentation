# Encrypt HumanID QR Code

> Create a HumanID and encapsulate it in a QR code
> Canonical docs: https://docs.verifik.co/biometrics/humanID-encrypt-qr-code/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt-qr-code`

Create a Zero-Knowledge HumanID verifiable credential and return it encapsulated inside a scannable base64 PNG QR code (humanIDQR) for offline sharing, mobile wallets, and physical access cards.

- Returns Base64 PNG QR (humanIDQR)
- Zero Biometric Template Storage

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | Public string key-value map stored with the HumanID. |
| `metadata` | `object` | Yes | — | Private string key-value map encrypted into the HumanID. |
| `faceBase64` | `string` | Yes | — | Base64-encoded facial image. Example: `<base64_image>`. |
| `os` | `string` | Yes | — | Capture operating system (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | Unique alphanumeric identifier (no spaces or special characters). Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | Require a live face when decrypting later. |
| `livenessDetectionPriorCreation` | `boolean` | No | — | Require a live face during HumanID creation. |
| `tolerance` | `string` | No | `HARDENED` | Liveness anti-spoof strictness. Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | Optional password layer. |
| `storageProvider` | `string` | No | `ipfs` | Store in IPFS (`ipfs`), Verifik managed cloud storage (`cloud`), or return without Verifik persistence (`none`). Values: `ipfs`, `cloud`, `none`. |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "tolerance": "HARDENED",
  "os": "DESKTOP",
  "identifier": "usr88421",
  "publicData": {
    "role": "verified_member",
    "country": "CO"
  },
  "metadata": {
    "documentNumber": "1020304050"
  },
  "requireLiveness": false
}
```

### Sample Responses

#### 200 OK

Base64 PNG QR code data URI (humanIDQR) plus IPFS metadata.

```json
{
  "data": {
    "humanIDQR": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAI...",
    "ipfs": {
      "url": "https://ipfs.verifik.co/ipfs/bafkreih4rrrtpqszm66srlxnbesbwt2sxks2hpqaoovrmgz4vwsvtdtfta",
      "IpfsHash": "bafkreih4rrrtpqszm66srlxnbesbwt2sxks2hpqaoovrmgz4vwsvtdtfta",
      "PinSize": 14231,
      "pinned": true,
      "metadata": [
        "role",
        "country"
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

#### 409 MissingParameter

```json
{
  "message": "\"faceBase64\" is required",
  "code": "MissingParameter"
}
```

## Notes

- `humanIDQR` is a `data:image/png;base64,...` image ready to display directly in web/mobile UIs or save as a PNG file.
- Contains the exact same encrypted zero-knowledge payload as `POST /v2/human-id/encrypt`.

Plaintext Markdown Reference

### Endpoint

```
POST https://api.verifik.co/v2/human-id/encrypt-qr-code
```

- Headers: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Required body: `publicData`, `metadata`, `faceBase64`, `os`, `identifier`, `requireLiveness`.
