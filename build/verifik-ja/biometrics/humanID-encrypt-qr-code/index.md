# HumanID QR コードの暗号化

> HumanID を作成し、QR コードに格納します
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/humanID-encrypt-qr-code/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt-qr-code`

ゼロ知識の HumanID 検証可能クレデンシャルを作成し、スキャン可能な base64 PNG の QR コード（humanIDQR）に格納して返します。オフラインでの共有、モバイルウォレット、物理的な入館カードに利用できます。

- Base64 PNG の QR（humanIDQR）を返す
- 生体テンプレートの保存なし

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | HumanID とともに保存される、公開の文字列キーバリューマップ。 |
| `metadata` | `object` | Yes | — | HumanID 内に暗号化される、非公開の文字列キーバリューマップ。 |
| `faceBase64` | `string` | Yes | — | Base64 でエンコードした顔画像。 Example: `<base64_image>`. |
| `os` | `string` | Yes | — | 撮影時の OS（`DESKTOP`、`ANDROID`、`IOS`）。 Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | 一意の英数字識別子（スペースや特殊文字は不可）。 Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | 後で復号する際に、実在の顔を必須とします。 |
| `livenessDetectionPriorCreation` | `boolean` | No | — | HumanID の作成時に、実在の顔を必須とします。 |
| `tolerance` | `string` | No | `HARDENED` | ライブネスのなりすまし対策の厳格さ。 Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | パスワード保護（任意）。 |
| `storageProvider` | `string` | No | `ipfs` | IPFS（`ipfs`）、Verifik が管理するクラウドストレージ（`cloud`）に保存するか、Verifik に保存せずに返します（`none`）。 Values: `ipfs`, `cloud`, `none`. |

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

Base64 PNG の QR コードのデータ URI（humanIDQR）と IPFS メタデータ。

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

## 注意事項

- `humanIDQR` は `data:image/png;base64,...` 形式の画像で、Web／モバイル UI にそのまま表示したり、PNG ファイルとして保存したりできます。
- `POST /v2/human-id/encrypt` とまったく同じ、暗号化されたゼロ知識ペイロードが含まれます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/human-id/encrypt-qr-code
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `publicData`、`metadata`、`faceBase64`、`os`、`identifier`、`requireLiveness`。
