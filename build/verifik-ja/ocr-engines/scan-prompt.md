# Scan Prompt

> 法的書類向けのプロンプトベースのテキスト抽出 OCR API
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-prompt/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt`

身分証明書と法的書類向けの、プロンプト駆動の AI OCR 抽出。書類の種類を自動検出し、システムまたはカスタムのプロンプトテンプレートを適用します。裏面の撮影に対応し、コロンビアの CC と DRCC の不一致も分類します。

- カスタムプロンプトテンプレート
- 書類の自動分類

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64 エンコードされた書類の表面画像（データ URI または生の Base64）、または HTTPS URL。 Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | 両面の身分証明書用の、任意の裏面画像。 |
| `documentType` | `string` | No | — | AI が推測せずに検証・抽出できるよう、書類の種類（例: `CC`、`DRCC`、`DNI`）を指定します。 |
| `template` | `string` | No | — | `POST /v2/ocr/scan-prompt/template` で作成した Scan Prompt テンプレートの ObjectId（16 進数 24 桁、任意）。 |
| `cropFace` | `boolean` | No | `false` | 書類から顔写真を切り出すには `true` を渡します。 |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "cropFace": true,
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 OK

抽出された構造化フィールドと検証メタデータ。

```json
{
  "id": "xjicp",
  "data": {
    "__v": 0,
    "_id": "64d3ed6aed1c7d7ea391e617",
    "url": "https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1691610471704-image.jpeg",
    "type": "ocr",
    "client": "64404b1f9856cc8cebd762e7",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "deleted": false,
    "createdAt": "2023-08-09T19:47:54.214Z",
    "updatedAt": "2023-08-09T19:47:54.214Z",
    "requires2FA": false,
    "documentType": "CUSTOM",
    "OCRExtraction": {
      "fullName": "Juan Miguel Rodríguez López",
      "lastName": "Rodríguez López",
      "firstName": "Juan Miguel",
      "documentNumber": "01101101 01100001"
    },
    "documentNumber": "01101101 01100001",
    "imageValidated": false,
    "validationMethod": "SCAN_GPT"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 9, 2023 7:47 PM"
  }
}
```

#### 404 Not Found

書類を抽出できませんでした。

```json
{
  "message": "Document not found",
  "code": "DOCUMENT_NOT_FOUND"
}
```

#### 409 MissingParameter

必須の image パラメータがありません。

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

## 機能

1. **AI による書類種類の抽出**: 法的書類の種類を自動的に識別します。
2. **正確なデータ抽出**: 独自技術により、必要な情報を高精度で抽出します。
3. **柔軟なプロンプトテンプレート**: 設計済みのシステムプロンプトにより、すぐに効率的な抽出を始められます。カスタムテンプレートを作成して、ロジックの調整、抽出フィールドの変更、データ項目の追加・削除による改善も可能です。

## 書類の一致

`documentType` が `CC`（コロンビアの cédula）または `DRCC`（コロンビアの運転免許証）の場合、`OCRExtraction` に `documentClassification` が含まれます。

```json
"documentClassification": {
  "requestedDocumentType": "CC",
  "detectedDocumentType": "DRCC",
  "detectedDocumentName": "Licencia de Conducción",
  "isMatch": false,
  "confidence": 1,
  "reason": "El documento es una licencia de conducción del Ministerio de Transporte."
}
```

- `detectedDocumentType` is `CC`, `DRCC`, or `UNKNOWN`.
- `isMatch` は、写真が指定した書類である場合にのみ true になります。
- 運転免許証を `CC` として送信した場合も HTTP 200 が返され、`documentType` は `CC` のままです。`isMatch` は false になります。アプリ側でその写真を拒否してください。
- 逆に、cédula を `DRCC` として送信した場合も同様です。
- パスポート、車両カード（`TLCC`）、または分類を実行できなかった場合は `UNKNOWN` となり、`isMatch` は false です。

同じスキャンを、[Smart-Agent の SmartScan](https://ai.verifik.co/smart-enroll/smart-scan) から SmartCheck に引き継げます。写真を読み取り、OCR で抽出した番号を使って、コロンビアの cédula 照会など、その書類の種類に設定されたチェックを実行できます。

## 注意事項

- `image` パラメータには、Base64 エンコードされた画像または直接の URL を使用します。
- `cropFace` パラメータは、書類の内容に焦点を当てることで精度の向上に役立ちます。
- 書類の種類がわかっている場合は、`documentType` を指定するとより良い結果が得られます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/ocr/scan-prompt
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 本文の必須項目: `image`。任意: `backImage`、`documentType`、`template`、`cropFace`。
