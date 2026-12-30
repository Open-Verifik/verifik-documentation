# HumanID の暗号化

> メタデータを暗号化して IPFS に保存し、HumanID（検証可能クレデンシャル）を作成します
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/humanID-encrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/encrypt`

生体テンプレートをディスクに保存せず、非公開メタデータを所有者の顔に直接結び付けて暗号化し、ゼロ知識の HumanID 検証可能クレデンシャルを作成します。暗号化された証明は、任意で IPFS にピン留めできます。

- 生体テンプレートの保存なし
- IPFS へのピン留め（任意）
- zelf.world の ZK 暗号化を採用

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `publicData` | `object` | Yes | — | HumanID とともに保存される公開キーバリューマップ（値は文字列のみ）。 |
| `metadata` | `object` | Yes | — | HumanID 内に暗号化される非公開キーバリューマップ（値は文字列のみ）。 |
| `faceBase64` | `string` | Yes | — | 所有者の Base64 エンコードされた顔画像。 Example: `<base64_image>`. |
| `os` | `string` | Yes | — | 撮影時の OS（`DESKTOP`、`ANDROID`、`IOS`）。 Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `identifier` | `string` | Yes | — | 一意の英数字識別子（スペースや特殊文字は不可）。 Example: `usr88421`. |
| `requireLiveness` | `boolean` | Yes | `false` | 後でこの HumanID を復号する際に、実在の顔を必須とします。 |
| `livenessDetectionPriorCreation` | `boolean` | No | — | HumanID の作成時に、実在の顔であることの確認を必須とします。 |
| `tolerance` | `string` | No | `HARDENED` | ライブネスのなりすまし対策の厳格さ。`requireLiveness` が `true` の場合、デフォルトは `HARDENED` です。 Values: `SOFT`, `REGULAR`, `HARDENED`, `REGULAR_HARD`, `REGULAR_SOFT`. |
| `password` | `string` | No | — | セキュリティを高めるための任意のパスワード層。 Example: `StrongPass#2026`. |
| `referenceFaceBase64` | `string` | No | — | 参照用の顔画像（任意）。 |
| `verifierKey` | `string` | No | — | 検証者キー（任意）。 |
| `storageProvider` | `string` | No | `ipfs` | IPFS に保存するか（`ipfs`）、Verifik に保存せずに返します（`none`）。 Values: `ipfs`, `none`. |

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

暗号化された HumanID トークン、IPFS のピン留めメタデータ、クレジット使用記録。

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

## 注意事項

- HumanAuthn は [zelf.world](https://zelf.world) の暗号化を使用しています。Verifik の製品フィールドは `humanID` です。
- `humanID` トークンには、顔の所有者のみがアクセスできる、暗号化された非公開の `metadata` が含まれます。
- `identifier` には英数字のみを使用できます。`publicData` と `metadata` で指定できるのは、文字列のキーと値のペアのみです。
- `tolerance` を使用してください（`livenessLevel` はこのプロキシでは無視されます）。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/human-id/encrypt
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `publicData`、`metadata`、`faceBase64`、`os`、`identifier`、`requireLiveness`。任意: `livenessDetectionPriorCreation`、`tolerance`、`password`、`referenceFaceBase64`、`verifierKey`、`storageProvider`。
