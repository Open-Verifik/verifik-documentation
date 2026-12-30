# メール検証を確認する

> 確認コードを入力してメール検証を確認します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/validate-an-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/{id}/validate`

このサービスは、入力された確認コードによってメール検証を確認します。システムは保存済みの確認コードと照合し、結果に応じて検証ステータスを更新します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 一意の ID を指定するパスパラメータ。 |

### Example Path Parameters

```json
{
  "id": "email_validation_123456789"
}
```

### Example Request Body

```json
{
  "verificationCode": "123456"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "email_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "validated",
    "email": "user@example.com",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "attempts": 1,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:32:00Z",
    "validatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid verification code",
  "code": "INVALID_CODE"
}
```

#### 409

```json
{
  "success": false,
  "error": "Verification code expired",
  "code": "CODE_EXPIRED"
}
```

#### 410

```json
{
  "success": false,
  "error": "Maximum attempts exceeded",
  "code": "MAX_ATTEMPTS_EXCEEDED"
}
```

#### `Content-Type`

**型:** String
**必須:** 必須
**値:** `application/json`

#### `Authorization`

**型:** String
**必須:** 必須
**値:** `Bearer {YOUR_ACCESS_TOKEN}`

### 特徴

- **コード検証**: メールで送信された 6 桁の OTP コードを検証
- **試行回数の制御**: 検証の試行回数と上限を追跡します
- **有効期限**: 期限切れのコードに対して適切なレスポンスを返します
- **ステータスの更新**: 検証に成功すると、検証ステータスを更新します
- **タイムスタンプ**: 検証が完了した日時を記録します
- **複数の言語**: JavaScript、Python、PHP、Swift に対応
- **エラー処理**: ケースごとの詳細なエラーレスポンス

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/email-validations/{id}/validate
```

- パスパラメータ: `id`
