# アメリカ — パスポートと米国入出国（履歴）

> GET /v2/passport/us/entries。氏名・生年月日・パスポート番号などで照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/united-states-passport-entries/

### Endpoint

**GET** `https://api.verifik.co/v2/passport/us/entries`

firstName、lastName、dateOfBirth、passportNumber、passportCountry をクエリに指定します。日付形式は契約どおり（例: YYYY-MM-DD または dd/mm/yyyy）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `firstName` | `string` | Yes | — | パスポート表記の名。 Example: `JOHN`. |
| `lastName` | `string` | Yes | — | パスポート表記の姓。 Example: `DOE`. |
| `dateOfBirth` | `string` | Yes | — | 生年月日（プロジェクトで合意した形式）。 Example: `1990-01-15`. |
| `passportNumber` | `string` | Yes | — | パスポート番号。 Example: `P12345678`. |
| `passportCountry` | `string` | Yes | — | 発行国（ISO コードまたは国名、統合仕様に従う）。 Example: `CO`. |

### Example Query

```json
{
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-01-15",
  "passportNumber": "P12345678",
  "passportCountry": "CO"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMPLE"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

**パスポートに紐づく米国への入出国履歴**（スクリーニング・コンプライアンス向け）をリクエストします。旅行者の本人確認フィールドとパスポート識別子をクエリパラメータで渡します。

## API リファレンス

### メモ

- 本プロダクトの**提供可否**は制限される場合があります。本番利用前にアカウント担当へ確認してください。
- **フィールド形式**（特に `dateOfBirth`）は、Verifik 統合の契約に従ってください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/passport/us/entries
```

- Query params: `firstName`, `lastName`, `dateOfBirth`, `passportNumber`, `passportCountry`
