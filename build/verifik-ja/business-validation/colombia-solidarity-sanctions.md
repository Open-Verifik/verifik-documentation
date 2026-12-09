# コロンビア — 連帯部門の制裁

> 協同組合または個人の Supersolidaria 制裁を読みます。単なる未検出は isSanctioned が false の HTTP 200 です。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/colombia-solidarity-sanctions/

### Endpoint

**GET** `https://api.verifik.co/v2/co/supersolidaria/sanciones`

一致には sanctionsCount と matches があります。単なる未検出は isSanctioned が false の HTTP 200 です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NIT または番号。別名 nit。 Example: `900123456`. |
| `businessName` | `string` | Conditional | — | 名称。別名 companyName と fullName。 Example: `EJEMPLO SAS`. |
| `documentType` | `string` | No | — | 任意: NIT、CC、CE、PAS、TI。 |

### Example Query

```json
{
  "documentNumber": "900555111",
  "businessName": "EJEMPLO SAS",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "documentNumber": "900555111",
    "businessName": "COOPERATIVA EJEMPLO",
    "isSanctioned": true,
    "status": "SANCIONADO",
    "sanctionsCount": 1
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
  "message": "Either documentNumber/nit or businessName/fullName must be provided."
}
```

#### 200 (一致なし)

```json
{
  "data": {
    "documentNumber": "800000111",
    "isSanctioned": false,
    "status": "SIN SANCIONES REGISTRADAS",
    "sanctionsCount": 0,
    "matches": []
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

**連帯制裁**照会は Supersolidaria の制裁掲示を読みます。番号または名称を送ります。制裁があるときだけ `isSanctioned` は true です。単なる未検出は HTTP 200 で `isSanctioned` は false、`sanctionsCount` は 0、状態は `SIN SANCIONES REGISTRADAS` です。この経路はその未検出に 404 を使いません。

## 応答に含まれる項目

- `isSanctioned` と `sanctionsCount`
- `status`
- `matches`

## 用途

- 資金を出す前に協同組合を照合します。
- きれいな連帯照会を 200 として記録します。
- NIT または制裁された名称で検索します。

---

## API リファレンス

### 注意

- 単なる未検出は `isSanctioned` が false の HTTP 200 です。
- 検索値を一つ以上送ります。
- その 200 を 404 に割り当てないでください。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `documentNumber: "900555111"` | 一致すると isSanctioned が true の 200。 |
| 必須値が無い | Omit number and name | 検索値が無いと 409。 |
| 不明な値 | `documentNumber: "800000111"` | isSanctioned が false の 200。単なる未検出は 404 ではありません。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/supersolidaria/sanciones
```

- Query params: `documentNumber`, `businessName`, `documentType`
