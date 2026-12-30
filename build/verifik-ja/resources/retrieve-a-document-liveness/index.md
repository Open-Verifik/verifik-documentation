# 書類ライブネス検証を取得する

> 保存されている書類ライブネス検証を ID で 1 件取得します。範囲はテナント内に限定され、画像は有効期限付きの署名付き URL で提供されます。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/retrieve-a-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness/{id}`

認証済みクライアント（または有効なオンボーディングの AppRegistration）が所有する、保存済みの書類ライブネス検証を 1 件取得します。saveImage: true で作成され、データ保持ポリシーに基づいて保持されている場合、imageUrl は自動的に有効期限付きの署名付き URL として返されます。

- 無料の読み取り呼び出し（0 クレジット）
- テナント単位の分離

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 書類ライブネスレコードの 24 文字の 16 進数 MongoDB ObjectId。形式が正しくない ID の場合は `400:invalid_id` が返されます。 Example: `69001b0d3440483cbaae2d68`. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `string[]` | No | — | 展開する関連オブジェクト（任意。`client`、`appRegistration`）。 Values: `client`, `appRegistration`. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

保存済みの書類ライブネス検証。画像が保持されている場合は署名付きの imageUrl が含まれます。

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "imageUrl": "https://storage.verifik.co/document-liveness/69001b0d3440483cbaae2d68.jpg?X-Amz-Signature=...",
    "validateScreenReplay": true,
    "validatePrintedCopy": true,
    "validatePortraitSubstitution": true,
    "validateDigitalManipulation": true,
    "screenReplayProbability": 0.9412,
    "printedCopyProbability": 0.7764,
    "portraitSubstitutionProbability": 0.9688,
    "digitalManipulationProbability": 0.9521,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "aggregateWarnings": [],
    "decisionConfidence": {
      "screenReplay": 0.9412,
      "printedCopy": 0.8841,
      "portraitSubstitution": 0.9688,
      "digitalManipulation": 0.9521,
      "overall": 0.8841
    },
    "forensicAnalysis": null,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 Invalid ID

ObjectId パラメータの形式が不正です。

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 404 Not Found

レコードが見つからないか、別のテナントに属しています。

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **INFO: テナントの分離**
リクエストの範囲は、認証済みクライアント（またはフローの `appRegistration`）に厳密に限定されます。別のテナントに属するレコード ID を照会すると `404 Not Found` が返されます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/document-liveness/{id}
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- パスパラメータ: `id`（24 文字の 16 進数 ObjectId、必須）
- クエリパラメータ: `populates[]`（`client`、`appRegistration`）
