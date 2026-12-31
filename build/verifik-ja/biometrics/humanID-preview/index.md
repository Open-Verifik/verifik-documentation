# HumanID のプレビュー

> 生体検証を行わずに HumanID のメタデータと設定を確認します
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/humanID-preview/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/preview`

生体検証やクレジットの消費なしで、HumanID トークンの publicData、passwordLayer、requireLiveness の設定を確認します。

- 無料で確認（0 クレジット）
- 生体検証は行われません

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `humanID` | `string` | Yes | — | 確認する暗号化済みの HumanID トークン。 Example: `AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFF...`. |
| `os` | `string` | No | — | OS のヒント（任意、`DESKTOP`、`ANDROID`、`IOS`）。 Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `verifierKey` | `string` | No | — | 追加検証用の任意の検証者キー。 |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "humanID": "AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFFheQfYTmKQCUAJ99y4MWI..."
}
```

### Sample Responses

#### 200 OK

HumanID の公開メタデータとセキュリティ設定。

```json
{
  "data": {
    "passwordLayer": "WithPassword",
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "requireLiveness": true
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
  "message": "\"humanID\" is required",
  "code": "MissingParameter"
}
```

## 注意事項

- `passwordLayer` は、パスワードが必要かどうかを示します（`WithPassword` または `WithoutPassword`）。
- 非公開の `metadata` は暗号化されたままで、`preview` で返されることはありません。
- プレビューの呼び出しにはクレジットはかかりません。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/human-id/preview
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須の本文: `humanID`。任意: `os`、`verifierKey`。
