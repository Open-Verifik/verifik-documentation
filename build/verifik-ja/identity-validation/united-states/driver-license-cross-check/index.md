# 米国 — 運転免許証バーコードの照合確認

> デコードした AAMVA PDF417 バーコードデータを、カード表面の OCR またはユーザーが申告した本人情報と照合し、米国運転免許証の真正性を確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity-validation/united-states/driver-license-cross-check/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/cross-check`

ユーザーが入力した、または表面の OCR で得た本人情報フィールドを、裏面の AAMVA バーコードの暗号化・構造化されたペイロードと照合します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `licenseNumber` | `string` | Yes | — | カード表面に印字された免許証番号または書類番号（例: D1234567）。 |
| `firstName` | `string` | Yes | — | 対象者の名（例: JOHN）。 |
| `lastName` | `string` | Yes | — | 対象者の姓（例: DOE）。 |
| `backImage` | `string` | Conditional | — | 裏面バーコードの Base64 エンコード画像、または公開 HTTPS URL。rawBarcode を省略する場合は必須です。 Example: `https://cdn.example.com/id-back-california.jpg`. |
| `rawBarcode` | `string` | Conditional | — | 生の ANSI/AAMVA PDF417 バーコードのテキストペイロード。backImage を省略する場合は必須です。 |
| `dateOfBirth` | `string` | No | — | YYYY-MM-DD 形式の生年月日（例: 1990-01-15）。 |
| `state` | `string` | No | — | 想定される米国の州の 2 文字の略号（例: CA）。 |

### Example Request Body

```json
{
  "licenseNumber": "D1234567",
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "state": "CA",
  "backImage": "https://cdn.example.com/id-back-california.jpg"
}
```

### Sample Responses

#### 200 (Verified Match / Confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "isAuthentic": true,
    "matchScore": 1,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 1,
      "lastName": 1,
      "dateOfBirth": 1,
      "state": 1
    },
    "discrepancies": [],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JOHN",
      "lastName": "DOE",
      "dateOfBirth": "1990-01-15",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
    }
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Discrepancy / Tampering Suspected)

```json
{
  "data": {
    "verdict": "discrepancy",
    "isAuthentic": false,
    "matchScore": 0.65,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 0.3,
      "lastName": 1,
      "dateOfBirth": 0,
      "state": 1
    },
    "discrepancies": [
      {
        "field": "dateOfBirth",
        "expected": "1990-01-15",
        "barcodeValue": "1985-06-20",
        "message": "Date of birth in barcode does not match input value."
      },
      {
        "field": "firstName",
        "expected": "JOHN",
        "barcodeValue": "JONATHAN",
        "message": "First name variation exceeds similarity threshold."
      }
    ],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JONATHAN",
      "lastName": "DOE",
      "dateOfBirth": "1985-06-20",
      "expirationDate": "2028-01-15",
      "isExpired": false,
      "isRealIdCompliant": true
    }
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "licenseNumber, firstName, lastName, and either backImage or rawBarcode are required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "An error occurred while cross-referencing document fields. Please retry."
}
```

**米国運転免許証クロスチェック API** は、身分証明書の表面のデータと裏面にエンコードされた AAMVA PDF417 2D バーコードを数学的に照合し、物理書類の偽造や合成 ID の作成に対抗します。

ID 詐欺では、表面の文字や写真だけを改変して裏面のバーコードには手を付けない、あるいは一致しないバーコードを偽造するという手口が多く見られます。このサービスは、免許証番号、氏名、生年月日、発行管轄、有効期限をサブフィールド単位で照合し、決定論的なフィールド一致スコア、不一致アラート、総合的な真正性の判定を返します。

---

## API リファレンス

### 注意事項

- **不正・改ざん対策:** 攻撃者は、裏面の複雑な 2D バーコードを再エンコードせずに、画像編集ソフトでカード表面の情報（氏名や、年齢制限を回避するための生年など）だけを改変することがよくあります。クロスチェックは、こうした表面のみの改変を 100% 検出します。
- **判定の分類:** `verdict` プロパティは、すべての重要フィールドが高信頼度のしきい値を満たすと `"confirmed"`、1 つ以上の主要フィールドが異なると `"discrepancy"`、裏面バーコードのペイロードが不正な形式または読み取り不可の場合は `"invalid_barcode"` になります。
- **決定論的なフィールドスコア:** `fieldScores` は、比較した各識別子について `0.0`（完全な不一致）から `1.0`（正規化後の完全一致）までの詳細な信頼度を返します。

---

## サンドボックスでのテスト

サンドボックスモードで次のテスト用パラメータを使うと、本番クレジットを消費せずに各レスポンスを再現できます。

| シナリオ | 渡すパラメータ | 想定される HTTP ステータスと結果 |
| :--- | :--- | :--- |
| **真正な一致を確認** | `licenseNumber: "D1234567"`, `firstName: "JOHN"`, `lastName: "DOE"`, `dateOfBirth: "1990-01-15"`, `state: "CA"` | `200 OK` — `verdict: "confirmed"`, `isAuthentic: true`, `matchScore: 1`, `discrepancies: []` |
| **改ざん / 偽造による不一致** | `licenseNumber: "TAMPERED999"`, `firstName: "JOHN"`, `lastName: "DOE"`, `state: "CA"` | `200 OK` — `verdict: "mismatch"`, `isAuthentic: false`, `discrepancies: ["licenseNumber"]` |
| **読み取り不能なバーコード** | `licenseNumber: "UNREADABLE"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **パラメータ不足** | 必須の表面・バーコードのフィールドを省略 | `409 Conflict` — `code: "MissingParameter"` |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/usa/driver-license/cross-check
```

- 本文パラメータ: `licenseNumber`、`firstName`、`lastName`、`backImage`、`rawBarcode`、`dateOfBirth`、`state`
