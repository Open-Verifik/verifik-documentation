# HumanID の復号

> 新しい顔画像と比較して HumanID を検証します
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/humanID-decrypt/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/decrypt`

生の生体テンプレートを保存も公開もせずに、ゼロ知識の HumanID 証明を新しいライブの顔キャプチャと照合し、非公開メタデータを復号します。

- ゼロ知識の生体検証
- 月間アクティブユーザー課金

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `faceBase64` | `string` | Yes | — | HumanID 所有者の Base64 エンコードされた顔画像。 Example: `<base64_image>`. |
| `os` | `string` | Yes | — | 撮影時の OS（`DESKTOP`、`ANDROID`、`IOS`）。 Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `humanID` | `string` | Yes | — | `POST /v2/human-id/encrypt` が返した暗号化済みの HumanID トークン。 Example: `A39T6XGv2ld+/lwCeB11tcXKFUE2+4Lk...`. |
| `password` | `string` | No | — | 暗号化時にパスワードを設定した場合は、そのパスワード。 Example: `StrongPass#2026`. |
| `verifierKey` | `string` | No | — | 検証者キー（任意）。 |

### Example Request Body

```json
{
  "faceBase64": "<base64_image>",
  "password": "StrongPass#2026",
  "os": "DESKTOP",
  "humanID": "A39T6XGv2ld+/lwCeB11tcXKFUE2+4LkYwr2BfVwko8OvAqFCavD2S5o62IsxIH8..."
}
```

### Sample Responses

#### 200 OK

検証済みの所有者と、復号された非公開メタデータ。

```json
{
  "data": {
    "identifier": "613375a1eab2fe08527f81e2_zk_usr88421_93558",
    "metadata": {
      "documentNumber": "1020304050",
      "recoveryPhrase": "example-encrypted-payload"
    },
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "faceCropBase64": "/9j/4AAQSkZJRgABAgAAAQABAAD...",
    "difficulty": "EASY"
  },
  "credits": null,
  "charged": false,
  "requiredLiveness": false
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
  "message": "\"humanID\" is required",
  "code": "MissingParameter"
}
```

## 注意事項

- `metadata` には、検証済みの顔の所有者のみがアクセスできる、復号された非公開フィールドが含まれます。
- `difficulty` は検証の難易度（`EASY`、`MEDIUM`、`HARD`）を示します。
- クレジットは個々の復号ごとではなく、アクティブユーザー単位で毎月課金されます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/human-id/decrypt
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `faceBase64`、`os`、`humanID`。任意: `password`、`verifierKey`。
