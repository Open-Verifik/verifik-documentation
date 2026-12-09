# ペルー — SUNEDU の学位と CONCYTEC RENACYT

> ペルーの大学学位と CONCYTEC RENACYT の研究者登録を確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/peru-renacyt/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/education/renacyt`

一致には学位、RENACYT コード、ORCID があり得ます。行が無いと 404 NotFound です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | DNI または他の番号。別名 dni。既定の documentType は DNI。CE、PASAPORTE、PTP も可。 Example: `12345678`. |
| `codigoRegistro` | `string` | Conditional | — | RENACYT 登録コード。これだけで足ります。 Example: `REN-100`. |
| `orcid` | `string` | Conditional | — | ORCID 10–30文字。これだけで足ります。 Example: `0000-0002-1825-0097`. |
| `fullName` | `string` | Conditional | — | 研究者の氏名。これだけで足ります。 Example: `LUCIA QUISPE`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "12345678",
  "codigoRegistro": "REN-100",
  "orcid": "0000-0002-1825-0097",
  "fullName": "LUCIA QUISPE"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "12345678",
    "fullName": "LUCIA QUISPE",
    "codigoRegistro": "REN-100",
    "orcid": "0000-0002-1825-0097"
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
  "message": "At least one of documentNumber (or dni), codigoRegistro, orcid, or fullName must be provided."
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

**RENACYT** 照会は SUNEDU の学位と CONCYTEC の研究者登録を読みます。`documentNumber`（別名 `dni`）、`codigoRegistro`、`orcid`、`fullName` の少なくとも一つを送ります。文書番号を送ると `documentType` の既定は `DNI` です。

## 応答に含まれる項目

- 学位と研究者の項目
- あれば `codigoRegistro` と `orcid`
- `fullName` と `documentNumber`

## 用途

- 助成の前に研究者を確認します。
- ORCID を DNI と突き合わせます。
- 採用ファイル用の RENACYT コードを読みます。

---

## API リファレンス

### 注意

- 文書、RENACYT コード、ORCID、または氏名を送ります。
- 文書番号の既定種別は `DNI` です。
- 登録の行が無いと 404 `NotFound` です。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `documentType: "DNI"`, `documentNumber: "12345678"` | 学位または研究者項目のある 200。 |
| 必須値が無い | Omit every search value | 409 MissingParameter。 |
| 不明な値 | `documentNumber: "00000000"` | SUNEDU も RENACYT も行が無いと 404 NotFound。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/pe/education/renacyt
```

- Query params: `documentNumber`, `codigoRegistro`, `orcid`, `fullName`
