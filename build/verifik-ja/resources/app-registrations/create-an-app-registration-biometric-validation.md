# アプリ登録の生体認証を作成

> 顔認証とライブネス検知を使って、アプリ登録用の生体認証を作成します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/create-an-app-registration-biometric-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/biometric-validations/app-registration`

生体認証（Biometric Validation）は、オンボーディング時に顔認証とライブネス検知でユーザーの本人確認を処理・検証する、Verifik システム内のインスタンスです。高度なセキュリティ技術でユーザー固有の生体特徴を確認し、本人であることを保証します…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | 生体認証とライブネス検知に使用する、Base64 エンコードされた顔画像。データ URI 形式で指定してください（例: data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...） |
| `os` | `string` | Yes | — | デバイスのオペレーティングシステム。有効な値: DESKTOP、IOS、ANDROID |
| `force` | `boolean` | No | `s` | 人物がすでに存在する場合でも強制的に作成する任意のフラグ。デフォルトは false です。true にすると、必要に応じて既存の人物レコードを上書きします |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "os": "DESKTOP"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "STARTED",
    "email": "user@example.com",
    "countryCode": "+1",
    "phone": "5551234567",
    "biometricValidation": "674de8df21c72be3cc42b8a8",
    "person": "674de8df21c72be3cc42b8a9",
    "informationValidation": "674de8df21c72be3cc42b8a10",
    "assignedCollection": "507f1f77bcf86cd799439016",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 409 (Person Already Set)

```json
{
  "code": "person_already_set",
  "message": "409:person_already_set"
}
```

#### 409 (Liveness Failed)

```json
{
  "code": "Conflict",
  "message": "liveness_failed@0.45",
  "failureKind": "score",
  "failureReason": "liveness_failed",
  "livenessScore": 0.45,
  "minimumScore": 0.65,
  "scoreBand": "far_miss",
  "attemptsUsed": 1,
  "attemptLimit": 3,
  "remainingAttempts": 2
}
```

#### 409 (Capture Quality Reject)

```json
{
  "code": "Conflict",
  "message": "liveness_quality@ERR_PAYLOAD_IS_TOO_LARGE",
  "failureKind": "quality",
  "failureReason": "image_too_large",
  "minimumScore": 0.65,
  "attemptsUsed": 0,
  "attemptLimit": 3,
  "remainingAttempts": 3
}
```

#### 404

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING**
`App Registration Biometric Validations` の作成時に使用する JWT トークンは、`App Registration` の作成時に発行されます。このリクエストの認証には、[アプリ登録](/verifik-ja/resources/app-registrations/create-an-app-registration)の作成時に返されたトークンを使用する必要があります。

### 注意事項

- **アプリ登録が必須**: このエンドポイントには、ステータスが "STARTED" または "ONGOING" の有効なアプリ登録セッションが必要です。
- **ライブネス検知**: 高度ななりすまし防止技術により、確認対象の本人がその場に実在することを保証します。
- **コレクション連携**: 生体データを保存するため、プロジェクトにコレクションが割り当てられている必要があります。
- **人物の作成**: 人物レコードが自動的に作成され、アプリ登録に紐づけられます。
- **クレジットの消費**: このエンドポイントは SmartEnroll プランから自動的にクレジットを消費します。
- **画像処理**: 顔画像は、生体照合とライブネス検知の両方のために処理されます。
- **force フラグ**: 必要に応じて force フラグを使い、既存の人物レコードを上書きします。
- **ライブネスの設定**: システムはプロジェクトフローのデフォルトのライブネス設定（最小スコア: 0.6、検索モード: ACCURATE、検索の最小スコア: 0.9）を使用します。プロジェクトフローの設定で変更できます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/biometric-validations/app-registration
```

- 本文パラメータ: `image`、`os`、`force`
