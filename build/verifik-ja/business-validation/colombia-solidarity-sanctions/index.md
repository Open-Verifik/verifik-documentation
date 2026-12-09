# コロンビア — 連帯部門の制裁

> 協同組合または個人の Supersolidaria 制裁を読みます。単なる未検出は isSanctioned が false の HTTP 200 です。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/colombia-solidarity-sanctions/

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

### Endpoint

```http
GET https://api.verifik.co/v2/co/supersolidaria/sanciones
```

一致には `sanctionsCount` と `matches` があります。単なる未検出は `isSanctioned` が false の HTTP 200 です。

### Headers

| 名前 | 値 | 説明 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | リクエスト形式 |
| Accept | `application/json` | レスポンス形式 |
| Authorization | `Bearer <token>` | クライアント JWT |

### Parameters

| 名前 | 型 | 必須 | 例 | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **条件付き** | `900123456` | NIT または番号。別名 `nit`。 |
| `businessName` | string | **条件付き** | `EJEMPLO SAS` | 名称。別名 `companyName` と `fullName`。 |
| `documentType` | string | いいえ | `NIT` | 任意: `NIT`、`CC`、`CE`、`PAS`、`TI`。 |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/supersolidaria/sanciones",
  params: {
    documentNumber: "900555111",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/co/supersolidaria/sanciones"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "900555111",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/supersolidaria/sanciones?documentNumber=900555111" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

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

---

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
