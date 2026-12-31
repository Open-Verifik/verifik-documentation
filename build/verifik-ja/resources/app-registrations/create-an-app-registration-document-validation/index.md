# アプリ登録の書類検証を作成

> アプリ登録に対する書類検証を作成し、本人確認書類を確認します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

書類検証（Document Validation）は、アプリ登録の過程で身分証明書を処理・検証する、Verifik システム内のインスタンスです。ユーザーの書類の真正性を確保し、さまざまな分析手法で安全な確認を行います。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | No | — | スキャンして分析する書類の、base64 エンコードされた画像。image または backImage のいずれかが必須です Example: `base64_encoded_document_image`. |
| `backImage` | `string` | No | — | スキャンして分析する書類裏面の、base64 エンコードされた画像。image または backImage のいずれかが必須です Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `s` | 以前の試行の値を上書きするには force を使用します。true にすると、アプリ登録に書類検証がすでに存在していても、新しい書類検証を作成できます。デフォルトは false です |

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentValidation": {
      "_id": "507f1f77bcf86cd799439011",
      "appRegistration": "507f1f77bcf86cd799439012",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439014",
      "projectFlow": "507f1f77bcf86cd799439015",
      "documentType": "Passport",
      "documentCategory": "ID",
      "status": "ASSESSING",
      "validationMethod": "OCR",
      "inputMethod": "FILE_UPLOAD",
      "imageValidated": false,
      "namesMatch": false,
      "fullNameMatchPercentage": 0,
      "firstNameMatchPercentage": 0,
      "lastNameMatchPercentage": 0,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 422

```json
{
  "code": "MissingParameter",
  "message": "missing image"
}
```

#### 422 (Missing Image or BackImage)

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 409 (Already Exists)

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 409 (Document Liveness Failed)

```json
{
  "code": "document_liveness_failed",
  "message": "409:document_liveness_failed",
  "data": {
    "documentLiveness": {
      "_id": "69001b0d3440483cbaae2d68",
      "isLive": false,
      "aggregatedScore": 0.142,
      "screenReplayScore": 0.142
    }
  }
}
```

> **WARNING**
`App Registration Document Validations` の作成時に使用する JWT トークンは、`App Registration` の作成時に発行されます。このリクエストの認証には、[アプリ登録](/verifik-ja/resources/app-registrations/create-an-app-registration)の作成時に返されたトークンを使用する必要があります。

### 注意事項

- **アプリ登録が必要**: このエンドポイントには有効なアプリ登録セッションが必要です。アプリ登録の作成時に返されたトークンを使用してください。
- **少なくとも 1 枚の画像が必須**: リクエストには `image` または `backImage`（あるいは両方）を含める必要があります。
- **書類の処理**: 書類は OCR（光学文字認識）で処理され、情報の抽出と検証が行われます。
- **ステータス値**: 書類検証のステータスは、`ASSESSING`、`VALIDATED`、`FAILED`、または検証プロセスに応じたその他の値になります。
- **クレジットの消費**: このエンドポイントは SmartEnroll プランから自動的にクレジットを消費します。
- **SmartEnroll ステップ 2 の書類ライブネス**: `projectFlow.documents.documentLiveness.enabled` が `true` の場合、Verifik は OCR と登録簿の照会の前に、提出された ID 画像に対して書類ライブネスを自動的に実行します。
  - なりすましを検知した場合（`isLive: false`）、Verifik は HTTP `409 document_liveness_failed` を返す**前に**、**`onboarding_document_liveness_failed`** Webhook（フォレンジック分析の概要付き）を送信します。
  - 合格の場合（`isLive: true`）、内容の入った **`documentLiveness`** の概要が `DocumentValidation` レコードに添付され、`onboarding_document_validation_created` Webhook に含まれます。
- **force フラグ**: 必要に応じて `force` パラメータを使い、既存の書類検証を上書きします。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- 本文パラメータ: `image`、`backImage`、`force`
