# ウォッチリスト — ransomwhe.re のランサムウェア住所

> ransomwhe.re のランサムウェア住所一覧に住所を照合します。住所は fullName に置きます。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/ransomwhere-crypto-addresses/

### Endpoint

**GET** `https://api.verifik.co/v2/crypto/ransomwhere`

一致すると foundInCryptoRansomwhere は true で details が埋まります。一覧に無い対象は HTTP 200 で foundInCryptoRansomwhere は false、details は空です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 名前。ウォレット一覧なら住所。これだけで足ります。 Example: `SAMPLE NAME`. |
| `documentType` | `string` | Conditional | — | fullName を省くと documentNumber とセットで必須です。氏名のない CPF は dateOfBirth も必要です。 |
| `documentNumber` | `string` | Conditional | — | fullName を省くとき documentType と一緒に送る 5文字以上の識別子。 Example: `12345678901`. |
| `dateOfBirth` | `string` | Conditional | — | fullName を省き CPF、CI、CCPA、DUI、CCUY のとき必須です。 Example: `1990-01-15`. |

### Example Query

```json
{
  "fullName": "bc1qexampleaddress000000000000000000000",
  "documentType": "CPF",
  "documentNumber": "12345678901",
  "dateOfBirth": "1990-01-15"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "fullName": "bc1qexampleaddress000000000000000000000",
    "foundInCryptoRansomwhere": true,
    "details": {
      "listName": "Watchlist — ransomwhe.re ransomware addresses"
    }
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
  "code": "MissingParameter",
  "message": "missing fullName or documentType|documentNumber"
}
```

#### 200 (一致なし)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE",
    "foundInCryptoRansomwhere": false,
    "details": {}
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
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

ransomwhe.re のランサムウェア住所一覧に住所を照合します。住所は fullName に置きます。

## 応答に含まれる項目

- `foundInCryptoRansomwhere`
- 一致時の `details`
- `fullName`

## 用途

- 支払いや受付の前に照合します。
- false のフラグをきれいな 200 として扱います。
- 名前、または文書種別と番号を送ります。

---

## API リファレンス

### 注意

- `fullName`、または `documentType` と `documentNumber` を送ります。
- 未掲載は `foundInCryptoRansomwhere` が false の HTTP 200 です。
- 氏名のない CPF は `dateOfBirth` も必要です。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `fullName: "bc1qexampleaddress000000000000000000000"` | 一覧が一致すると foundInCryptoRansomwhere が true の 200。 |
| 必須値が無い | Omit fullName and the document pair | fullName と文書の組が無いと 409。 |
| 不明な値 | `fullName: "CLEAN SAMPLE"` | 単に無ければ foundInCryptoRansomwhere が false の 200。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/crypto/ransomwhere
```

- Query params: `fullName`, `documentType`, `documentNumber`, `dateOfBirth`
