# LATAM — 教育と免許の統合スコア

> コロンビア、ペルー、パナマ、メキシコ、チリの学位と専門免許を採点します。country と身元一つが必須です。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/latam-education-score/

### Endpoint

**GET** `https://api.verifik.co/v2/score/education`

応答には 0–100 の educationScore、educationTier、highestLevel、hasActiveLicense、hasSanctions、credentials があります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | Yes | — | 必須。CO、PE、PA、MX、CL、または英語名 COLOMBIA、PERU、PANAMA、MEXICO、CHILE。 |
| `documentNumber` | `string` | Conditional | — | 身元が一つ必要です。この番号、licenseNumber、fullName、または firstName と lastName。 Example: `80123456`. |
| `licenseNumber` | `string` | Conditional | — | 専門免許。必須の身元として数えます。 Example: `AN205-27910`. |
| `fullName` | `string` | Conditional | — | 氏名。必須の身元として数えます。 Example: `ANA PEREZ`. |

### Example Query

```json
{
  "country": "CO",
  "documentNumber": "80123456",
  "licenseNumber": "AN205-27910",
  "fullName": "ANA PEREZ"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "country": "CO",
    "documentNumber": "80123456",
    "educationScore": 70,
    "educationTier": "LICENSED_PROFESSIONAL",
    "highestLevel": "UNIVERSITY",
    "hasActiveLicense": true,
    "totalCredentials": 1,
    "credentials": []
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (パラメータ不足)

```json
{
  "validationError": "At least one of documentNumber, licenseNumber, fullName, or (firstName + lastName) is required"
}
```

#### 404 (該当なし)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (未認証)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (情報源が利用不可)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**教育スコア**は `CO`、`PE`、`PA`、`MX`、`CL`（英語の国名も可）の大学学位と専門免許を一つの点数にまとめます。`country` は必須です。身元も一つ送ります。`documentNumber`、`licenseNumber`、`fullName`、または `firstName` と `lastName`。409 の本文は `MissingParameter` ではなく `{ "validationError": "..." }` です。未対応の国も 409 です。

## 応答に含まれる項目

- `educationScore` と `educationTier`
- `highestLevel` と `hasActiveLicense`
- `credentials` と `checkedSources`

## 用途

- 学位と免許の情報源で採用を順位付けします。
- 採点の前に国を要求します。
- 制裁を点数の低下として読みます。

---

## API リファレンス

### 注意

- `country` は必須です。
- 409 は `MissingParameter` ではなく `validationError` を使います。
- 対応国は CO、PE、PA、MX、CL です。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `country: "CO"`, `documentNumber: "80123456"` | educationScore と等級のある 200。 |
| 必須値が無い | Omit `country` | country または身元が無いと 409 `{ validationError }`。 |
| 不明な値 | `country: "US"`, `documentNumber: "1"` | 国コードが未対応だと 409。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/score/education
```

- Query params: `country`, `documentNumber`, `licenseNumber`, `fullName`
