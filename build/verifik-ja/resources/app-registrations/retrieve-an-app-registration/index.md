# アプリ登録の取得

> ID を指定して特定のアプリ登録を取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/retrieve-an-app-registration/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations/{id}`

ID を指定して、特定のアプリ登録の詳細情報を取得します。検証、プロジェクト、プロジェクトフローなどの関連オブジェクトを展開できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | アプリ登録の一意の識別子 |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | 関連オブジェクトを展開します。指定可能: project、projectFlow、emailValidation、phoneValidation、biometricValidation、documentValidation、informationValidation、person、face、documentFace、compareFaceVerification、cryptoValidation、formSubmittion、signature、accessControlLog |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "project",
    "projectFlow",
    "emailValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "507f1f77bcf86cd799439015",
      "type": "onboarding",
      "target": "personal"
    },
    "status": "ONGOING",
    "email": "user@example.com",
    "phone": "1234567890",
    "countryCode": "+1",
    "currentStep": "1",
    "language": "en",
    "emailValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "email": "user@example.com",
      "status": "validated"
    },
    "phoneValidation": {
      "_id": "674de8df21c72be3cc42b8a9",
      "phone": "1234567890",
      "status": "validated"
    },
    "biometricValidation": null,
    "documentValidation": null,
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a10",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "AppRegistration_not_found",
  "code": "NotFound"
}
```

### 顔比較スコアの見方（SmartEnroll）

id だけで FaceVerification を読み込む、公開の `GET /v2/face-verifications/:id`（または類似のもの）は**ありません**。ホスト型の顔比較の後、スコアは、アプリ登録の `compareFaceVerification` が参照する `FaceVerification` ドキュメントに保存されます。

```
GET https://api.verifik.co/v2/app-registrations/{id}?populates[]=compareFaceVerification
```

展開されたオブジェクトには、`result.score`、`result.passed`、`result.compare_min_score`、`comparedAt` などのフィールドが含まれます。FaceVerification レコードの TTL は本番環境で約 **90 日**です（開発環境ではより短い）。期限切れ後は、アプリ登録が残っていても、展開結果が空になることがあります。

### 注意事項

- **Populates**: `populates[]` クエリパラメータを使うと、関連オブジェクトをレスポンスに含められます。これにより、追加の API 呼び出しを減らせます。
- **続行 URL は含まれません**: このレスポンスには、ホスト型の再開用 `link` は含まれません。ユーザーが SmartEnroll を続行する必要がある場合は、[アプリ登録リンクの再送信](/verifik-ja/resources/app-registrations/resend-an-app-registration-link)を使用してください。
- **トークンによるアクセス**: アプリ登録トークンを使用する場合、`/me` エンドポイントを使うか ID を省略することで、自分の登録にアクセスできます。
- **ステータスの値**: ステータスは `STARTED`、`ONGOING`、`COMPLETED`、`COMPLETED_WITHOUT_KYC`、`FAILED`、`NEEDS_MANUAL_VERIFICATION`、`EXPIRED` のいずれかです。
- **関連オブジェクト**: 展開されたオブジェクトには、識別子の参照だけでなくすべての詳細が含まれます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/app-registrations/{id}
```

- パスパラメータ: `id`
- クエリパラメータ: `populates[]`
