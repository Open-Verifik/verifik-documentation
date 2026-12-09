# ウォッチリスト — ブラジル TCU 公職欠格

> ブラジル TCU の公職欠格者一覧を照合します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/brazil-tcu-disqualified/

ブラジル TCU の公職欠格者一覧を照合します。

## 応答に含まれる項目

- `foundInBrTcuDisqualified`
- 一致時の `details`
- `fullName`

## 用途

- 支払いや受付の前に照合します。
- false のフラグをきれいな 200 として扱います。
- 名前、または文書種別と番号を送ります。

---

## API リファレンス

### Endpoint

```http
GET https://api.verifik.co/v2/br/tcu-disqualified
```

一致すると `foundInBrTcuDisqualified` は true で `details` が埋まります。一覧に無い対象は HTTP 200 で `foundInBrTcuDisqualified` は false、`details` は空です。

### Headers

| 名前 | 値 | 説明 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | リクエスト形式 |
| Accept | `application/json` | レスポンス形式 |
| Authorization | `Bearer <token>` | クライアント JWT |

### Parameters

| 名前 | 型 | 必須 | 例 | 説明 |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | string | **条件付き** | `SAMPLE NAME` | 名前。ウォレット一覧なら住所。これだけで足ります。 |
| `documentType` | string | **条件付き** | `CPF` | `fullName` を省くと `documentNumber` とセットで必須です。氏名のない CPF は `dateOfBirth` も必要です。 |
| `documentNumber` | string | **条件付き** | `12345678901` | `fullName` を省くとき `documentType` と一緒に送る 5文字以上の識別子。 |
| `dateOfBirth` | string | **条件付き** | `1990-01-15` | `fullName` を省き CPF、CI、CCPA、DUI、CCUY のとき必須です。 |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/br/tcu-disqualified",
  params: {
    fullName: "SAMPLE NAME",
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

url = "https://api.verifik.co/v2/br/tcu-disqualified"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "fullName": "SAMPLE NAME",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/br/tcu-disqualified?fullName=SAMPLE%20NAME" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (レコードあり)

```json
{
  "data": {
    "fullName": "SAMPLE NAME",
    "foundInBrTcuDisqualified": true,
    "details": {
      "listName": "Watchlist — Brazil TCU public-service disqualification"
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
    "foundInBrTcuDisqualified": false,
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

---

### 注意

- `fullName`、または `documentType` と `documentNumber` を送ります。
- 未掲載は `foundInBrTcuDisqualified` が false の HTTP 200 です。
- 氏名のない CPF は `dateOfBirth` も必要です。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `fullName: "SAMPLE NAME"` | 一覧が一致すると foundInBrTcuDisqualified が true の 200。 |
| 必須値が無い | Omit fullName and the document pair | fullName と文書の組が無いと 409。 |
| 不明な値 | `fullName: "CLEAN SAMPLE"` | 単に無ければ foundInBrTcuDisqualified が false の 200。 |

401 when the bearer token is missing or rejected.
