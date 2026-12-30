# 生体認証検証を取得する

> 一意の識別子を使って特定の生体認証検証レコードを取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/retrieve-a-biometric-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/biometric-validations/{id}`

一意の ObjectId で特定の生体認証検証レコードを取得します。ライブネススコア、検証結果、および任意で展開した関連データが含まれます。

- 無料の読み取り呼び出し（0 クレジット）
- populates[] に対応

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 取得する生体認証検証の一意の ObjectId。 Example: `biometric_validation_123456789`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | レスポンスで展開する関連エンティティ。 Values: `client`, `project`, `projectFlow`, `appRegistration`. |
| `where_status` | `string` | No | — | ステータスのフィルター（任意）。 Values: `new`, `sent`, `validated`, `failed`, `expired`. |
| `where_type` | `string` | No | — | 検証の種類のフィルター（任意）。 Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |

### Example Path Parameters

```json
{
  "id": "biometric_validation_123456789"
}
```

### Example Query

```json
{
  "populates[]": [
    "client",
    "project",
    "projectFlow"
  ]
}
```

### Sample Responses

#### 200 OK

展開された関連データとライブネススコアを含む生体認証検証レコード。

```json
{
  "success": true,
  "data": {
    "_id": "biometric_validation_123456789",
    "client": {
      "_id": "client_123456789",
      "name": "Example Client",
      "email": "client@example.com"
    },
    "project": {
      "_id": "project_123456789",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "flow_123456789",
      "name": "Example Flow",
      "type": "onboarding"
    },
    "livenessSession": "liveness_123456789",
    "appRegistration": "reg_123456789",
    "status": "validated",
    "identifier": "user@example.com",
    "type": "validation",
    "biometricData": {
      "quality": "good",
      "livenessScore": 0.95
    },
    "verificationResults": {
      "livenessDetection": "passed",
      "identityMatch": "passed",
      "qualityScore": 0.95,
      "antiSpoofing": "passed"
    },
    "riskScore": 0.05,
    "createdAt": "2026-12-09T10:30:00Z",
    "updatedAt": "2026-12-09T10:32:00Z"
  }
}
```

#### 404 Not Found

生体認証検証レコードが見つかりません。

```json
{
  "success": false,
  "error": "Biometric validation not found",
  "code": "BIOMETRIC_VALIDATION_NOT_FOUND"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/biometric-validations/{id}
```

- ヘッダー: `Accept: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（必須）。クエリパラメータ: `populates[]`、`where_status`、`where_type`。
