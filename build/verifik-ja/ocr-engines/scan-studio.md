# Scan Studio

> Scan Studio は、最先端の光学文字認識（OCR）技術により、スキャンした書類から重要な情報をスムーズかつ効率的に抽出するソリューションです。高度な OCR 技術で多種多様なスキャン書類のデータを正確に抽出・解釈し、対応するラベル付きの構造化 OCR テキストとして返すため、連携や活用が容易です。
> Canonical docs: https://docs.verifik.co/verifik-ja/ocr-engines/scan-studio/

> **WARNING: 非推奨 — Scan Agent へ移行してください**
**Scan Studio は非推奨となり、[Scan Agent](/verifik-ja/ocr-engines/scan-agent)（`POST /v2/ocr/scan-agent`）に置き換えられました。** 新規の連携では **Scan Agent** を使用してください。世界各国の書類に対するより高い精度、MRZ とコロンビアの PDF417 バーコードのネイティブなクロスチェック、SmartScan と書類ライブネスとのスムーズな連携を利用できます。

### Endpoint

**POST** `https://api.verifik.co/v3/ocr/scan-studio`

旧 Scan Studio の OCR エンドポイントです。新規の連携ではすべて Scan Agent（POST /v2/ocr/scan-agent）を使用してください。

- 非推奨 — Scan Agent をご利用ください
- 正規化フィールドと信頼度スコア
- v2 は非推奨（2026 年 11 月 25 日に削除）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64 エンコードされた画像、または書類画像がホストされている HTTPS URL。 Example: `/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=`. |
| `documentType` | `string` | Yes | — | The document type to extract structured OCR fields from. Supported values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. Values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. |

### Example Request Body

```json
{
  "image": "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
  "documentType": "CCVE"
}
```

### Sample Responses

#### 200 OK (v3)

正規化された値、境界ポリゴン、フィールドごとの信頼度を含む、構造化された v3 OCR 抽出。

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "country": "Venezuela",
    "documentCategory": "ID",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "firstNameMatchPercentage": 0,
    "fullNameMatchPercentage": 0,
    "gender": "Male",
    "imageValidated": false,
    "infoValidationSupported": true,
    "inputMethod": "NOT_SET",
    "lastNameMatchPercentage": 0,
    "namesMatch": false,
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "fields": [
          {
            "id": "0",
            "type": "civilStatus",
            "mentionText": "SOLTERO",
            "confidence": 0.999997,
            "textAnchor": {
              "textSegments": [
                {
                  "startIndex": "167",
                  "endIndex": "174"
                }
              ]
            },
            "pageAnchor": {
              "pageRefs": [
                {
                  "boundingPoly": {
                    "normalizedVertices": [
                      {
                        "x": 0.45555556,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.603211
                      },
                      {
                        "x": 0.45555556,
                        "y": 0.603211
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            "id": "1",
            "type": "dateOfBirth",
            "mentionText": "15/02/1986",
            "confidence": 0.9999982,
            "normalizedValue": {
              "text": "1986-02-15",
              "dateValue": {
                "year": 1986,
                "month": 2,
                "day": 15
              }
            }
          },
          {
            "id": "2",
            "type": "documentNumber",
            "mentionText": "18.016.774",
            "confidence": 0.99998796
          },
          {
            "id": "5",
            "type": "firstName",
            "mentionText": "JOSE DEL CARMEN",
            "confidence": 0.999974
          },
          {
            "id": "8",
            "type": "lastName",
            "mentionText": "TOVAR RATTIA",
            "confidence": 0.99997365
          },
          {
            "id": "9",
            "type": "nationality",
            "mentionText": "VENEZOLANO",
            "confidence": 0.9999981
          }
        ]
      },
      "documentType": "CCVE",
      "civilStatus": "SOLTERO",
      "gender": "Male",
      "dateOfBirth": "15/02/1986",
      "age": 39,
      "documentNumber": "18.016.774",
      "expeditionDate": "22/02/2023",
      "expireDate": "02/2033",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA",
      "issuingOffice": "117",
      "lastName": "TOVAR RATTIA",
      "nationality": "VENEZOLANO",
      "country": "Venezuela",
      "category": "ID"
    },
    "requiresBackSide": false,
    "scoreValidated": false,
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "url": "https://cdn.verifik.co/ocr/68f18d25aafc7dbd2a0bd416/1761260917592-png",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab57f46bb6a2e90510c8b",
    "updatedAt": "2025-10-23T23:08:47.863Z",
    "createdAt": "2025-10-23T23:08:47.863Z",
    "__v": 0
  },
  "signature": {
    "dateTime": "October 23, 2025 11:08 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GR48F"
}
```

#### 400 Invalid Request

リクエストペイロードの形式が不正、または画像を読み取れません。

```json
{
  "error": "Invalid request"
}
```

#### 409 Invalid Document Type

documentType がないか、対応する enum の一覧に含まれていません。

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,RUT,PA,ENSAPA,DNI,CCVE,RIFVE,TLCC]"
}
```

> **WARNING: 非推奨のお知らせ**
**Scan Studio API のバージョン 2 は非推奨で、2026 年 11 月 25 日に削除されます。** 継続的なサポートと強化された機能を利用するには、新しい v3 エンドポイント（`POST https://api.verifik.co/v3/ocr/scan-studio`）へ移行してください。

## v2 と v3 の主な違い

| 機能 | バージョン 2 | バージョン 3 |
|---------|-----------|-----------|
| **フィールド構造** | フィールドは `kind`、`value`、`content`、`confidence` を持つ `fields` オブジェクトに整理 | フィールドは `type`、`mentionText`、`confidence`、`textAnchor`、`pageAnchor` を持つ配列に整理 |
| **境界領域** | 絶対ピクセル値の `polygon` 座標を使用 | 相対座標（0～1）の `normalizedVertices` を使用 |
| **信頼度スコア** | フィールドごとに 1 つの信頼度 | より精度の高い信頼度スコア |
| **追加フィールド** | 書類の基本フィールド | `country`、`documentCategory`、`nationality` などの追加フィールド |
| **正規化された値** | 抽出された生テキストのみ | 日付などの構造化データ用に `normalizedValue` を含む |
| **レスポンスの構造** | `age`、`gender` フィールドを含む | `age`、`gender` フィールドに加え、`country`、`documentCategory` も含む |
| **フィールドの識別** | フィールド名をキーとして使用 | フィールドを識別しやすくする `id` と `type` を使用 |

### 移行のメリット

- **精度の向上**: OCR 精度と信頼度スコアを改善
- **構造の改善**: 正規化された座標による、より整理されたフィールドデータ
- **追加データ**: より包括的な書類情報の抽出
- **将来性**: v3 は積極的に開発・サポート中

### 機能

- **事前学習済みモデル**: Verifik が開発した事前学習済みモデルにより優れた性能を発揮
- **高精度**: フィールドごとの信頼度スコア付きで、優れたデータ抽出精度を実現
- **構造化データ**: 境界領域と信頼度を含む、整理されたフィールドデータを返します
- **多様な書類の種類**: 政府発行のさまざまな ID や書類に対応
- **検証プロセス**: 抽出されたすべての情報に対して厳格な検証と確認を行います
- `cropFace` パラメータは、書類の内容に焦点を当てることで精度の向上に役立ちます。

### ID の例

- [コロンビアの身分証](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690232072151-image.jpeg)
- [メキシコの INE](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690301869522-image.png)

---

## バージョン 2（非推奨）

> **DANGER: 非推奨**
**このバージョンは非推奨で、2026 年 11 月 25 日に削除されます。** 継続的なサポートを受けるには v3 へ移行してください。

旧バージョン 2 のエンドポイントリファレンスを表示（POST /v2/ocr/scan-studio）

**エンドポイント:** `POST https://api.verifik.co/v2/ocr/scan-studio`

旧 v2 エンドポイントは、同じ `image` と `documentType`（`CC`、`RUT`、`PA`、`ENSAPA`、`DNI`、`CCVE`、`RIFVE`、`TLCC`）パラメータを受け付け、フィールド名をキーとする `OCRExtraction.details.fields` と、`https://api.verifik.co/v3/ocr/scan-studio` を示す `deprecation` 通知オブジェクトを返します。

#### Node.js (v2)

```javascript
const response = await fetch("https://api.verifik.co/v2/ocr/scan-studio", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
  body: JSON.stringify({
    image: "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
    documentType: "CC",
  }),
});
console.log(await response.json());
```

#### 200 Response (v2)

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentCategory": "Unknown",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "gender": "Male",
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "docType": "VE",
        "confidence": 0.987,
        "fields": {
          "documentNumber": { "kind": "string", "value": "18.016.774", "confidence": 0.941 },
          "lastName": { "kind": "string", "value": "TOVAR RATTIA", "confidence": 0.92 },
          "firstName": { "kind": "string", "value": "JOSE DEL CARMEN", "confidence": 0.915 }
        }
      },
      "documentNumber": "18.016.774",
      "lastName": "TOVAR RATTIA",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA"
    },
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab14516e502ba73138dd9"
  },
  "signature": {
    "dateTime": "October 23, 2025 10:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5G4EJ",
  "deprecation": {
    "message": "This endpoint is deprecated. Please use the new endpoint instead.",
    "code": "DEPRECATED",
    "details": {
      "documentation": "https://docs.verifik.co/ocr-engines/scan-studio",
      "endpoint": "https://api.verifik.co/v2/ocr/scan-studio",
      "replacement": "https://api.verifik.co/v3/ocr/scan-studio"
    }
  }
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v3/ocr/scan-studio
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 本文の必須パラメータ: `image`（Base64 文字列または HTTPS URL）、`documentType`（`CC`、`RUT`、`PA`、`ENSAPA`、`DNI`、`CCVE`、`RIFVE`、`TLCC`）。
