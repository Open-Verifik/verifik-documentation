# アプリ登録の書類検証を作成

> アプリ登録に対する書類検証を作成し、本人確認書類を確認します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/document-validations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

有効な SmartEnroll アプリ登録セッションに、書類の表面・裏面の画像を送信します。OCR 抽出を実行し、プロジェクトで有効な場合はコロンビアの PDF417 バーコードを照合し、検証結果を登録者に紐づけます。

- アプリ登録の JWT が必要
- コロンビアのバーコードを自動処理 (プロジェクトフロー)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <app_registration_token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Base64 でエンコードした書類の表面画像。`image` または `backImage` のいずれかが必須です。 Example: `base64_encoded_document_image`. |
| `backImage` | `string` | Conditional | — | Base64 でエンコードした書類の裏面画像。`image` または `backImage` のいずれかが必須です。 Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `false` | 同じアプリ登録での以前の書類検証を上書きします。 Example: `true`. |
| `barcodeReadAttempts` | `integer` | No | — | プロジェクトでコロンビアのバーコード検証が有効な場合の、バーコード読み取りの再試行回数 (`1`–`20`、任意)。 |

`image` と `backImage` の少なくとも一方を指定してください。

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200 OK

書類検証が作成され、アプリ登録に紐づけられました。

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
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 409 Already Exists

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 422 Missing Image

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 404 Not Found

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING: アプリ登録トークンが必要です**
このエンドポイントは、[アプリ登録](/verifik-ja/resources/app-registrations/create-an-app-registration)の作成時に返された JWT `token` で認証する必要があります。

## コロンビアのセドゥラのバーコード {#colombian-cedula-barcode}

SmartEnroll の**プロジェクト** (またはプロジェクトフロー) で **`colombianBarcodeValidation`** が有効な場合、コロンビアの **CC** の撮影で **`backImage`** を送信すると、PDF417 バーコードを読み取り、OCR と登録情報の項目と照合します。結果は書類検証のペイロード (たとえば OCR 抽出内の **`barcodeValidation`**) に、[コロンビアのセドゥラのバーコード](/verifik-ja/identity-validation/colombia/colombian-cedula-barcode)と同じ判定 `confirmed`、`mismatch`、`unreadable` で表示されます。

このエンドポイントで別のフラグを渡す必要はありません。バーコードの処理を行うかどうかはプロジェクトの設定で決まります。ホスト型の登録以外で API を直接使う場合は、`POST /v2/co/cedula/barcode` を使うか、[Scan Agent](/verifik-ja/ocr-engines/scan-agent) で **`colombianBarcodeValidation`** を有効にしてください。

## 注意事項

- **画像が 1 枚以上必要**: `image` と `backImage` のいずれか、または両方を指定してください。
- **クレジットの消費**: SmartEnroll のプランからクレジットが自動的に差し引かれます。
- **force フラグ**: 同じアプリ登録の既存の書類検証を置き換えるには `force: true` を設定します。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <app_registration_token>`
- ボディパラメータ: `image` (条件付き)、`backImage` (条件付き)、`force` (boolean)、`barcodeReadAttempts` (1–20)。
