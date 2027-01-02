# コロンビア — SAMAI 機関一覧

> 行政事件の検索に使う SAMAI の機関コードを返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-samai-corporaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/corporaciones`

クエリパラメータはありません。返されたコードを SAMAI 事件検索で使います。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

機関一覧。

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 ソース

ソースを利用できません。

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 クレジット

クレジット不足。

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

このエンドポイントは SAMAI の機関一覧を `code` と `name` で返します。`code` を [SAMAI 事件検索](/verifik-ja/legal/colombia-samai-procesos) の `corporacion` に渡します。

本番照会が成功すると **$0.10** が課金されます。失敗または該当なしの照会は課金されません。

### エンドポイント

```http
GET https://api.verifik.co/v2/co/samai/corporaciones
```

一覧は配列です。ソースが行を返さない場合、空の一覧でも成功応答です。

### ヘッダー

| パラメータ | 値 | 説明 |
| --- | --- | --- |
| Accept | `application/json` | 応答形式です。 |
| Authorization | `Bearer <token>` | クライアント JWT です。 |

### パラメータ

| パラメータ | 型 | 必須 | 説明 | 例 |
| --- | --- | --- | --- | --- |
| — | — | いいえ | パラメータなし。 | — |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/corporaciones", {
	headers: {
		Accept: "application/json",
		Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
	},
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/samai/corporaciones"
params = None
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/corporaciones" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### レスポンス

#### 200

```json
{
  "data": [
    {
      "code": "1100103",
      "name": "Consejo de Estado"
    }
  ],
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 ソース

```json
{
  "code": "Conflict",
  "message": "source_unavailable"
}
```

#### 402 クレジット

```json
{
  "code": "PaymentRequired",
  "message": "insufficient_credits"
}
```

## サンドボックス

サンドボックストークンは以下の固定応答を返し、クレジットを差し引きません。リクエスト検証は行われます。

サンドボックスはサンプル機関を 1 件返します: `1100103` / `Consejo de Estado`。

### メモ

- クエリパラメータはありません。
- 価格: 成功した本番照会ごとに $0.10。
- [SAMAI 事件検索](/verifik-ja/legal/colombia-samai-procesos) でコードを使います。
