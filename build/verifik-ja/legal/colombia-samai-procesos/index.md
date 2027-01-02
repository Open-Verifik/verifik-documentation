# コロンビア — SAMAI 事件検索

> 23 桁の radicado と機関コードで公開 SAMAI 行政事件を検索します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-samai-procesos/

### Endpoint

**GET** `https://api.verifik.co/v2/co/samai/procesos`

radicado と corporacion を送ります。page は任意です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `radicado` | `string` | Yes | — | 23 桁の radicado。 Example: `11001999900020260022300`. |
| `corporacion` | `string` | Yes | — | SAMAI 一覧の機関コード。4〜12 桁。 Example: `1100103`. |
| `page` | `string` | No | — | 結果ページ。ページサイズは 10 です。 |

### Example Query

```json
{
  "radicado": "11001999900020260022300",
  "corporacion": "1100103"
}
```

### Sample Responses

#### 200

行政事件が見つかりました。

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

記録が見つかりません。

```json
{
  "code": "NotFound",
  "message": "No registra información en SAMAI."
}
```

#### 409 パラメータ

パラメータの欠落または不正。

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 不正な照会

ソースが照会を拒否しました。

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

このエンドポイントは公開の行政事件を検索します。`corporacion` は [SAMAI 機関一覧](/verifik-ja/legal/colombia-samai-corporaciones) から取得します。応答には裁判所、当事者、種別、件名、受付日、非公開フラグが含まれます。actuaciones は返りません。

本番照会が成功すると **$0.10** が課金されます。失敗または該当なしの照会は課金されません。

### エンドポイント

```http
GET https://api.verifik.co/v2/co/samai/procesos
```

一致すると `found: true` と 1 ページ最大 10 件を返します。一致がなければ 404 です。

### ヘッダー

| パラメータ | 値 | 説明 |
| --- | --- | --- |
| Accept | `application/json` | 応答形式です。 |
| Authorization | `Bearer <token>` | クライアント JWT です。 |

### パラメータ

| パラメータ | 型 | 必須 | 説明 | 例 |
| --- | --- | --- | --- | --- |
| `radicado` | string | はい | 23 桁の radicado。 | `11001999900020260022300` |
| `corporacion` | string | はい | 4〜12 桁の機関コード。 | `1100103` |
| `page` | string | いいえ | ページ番号。 | `1` |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/samai/procesos", {
	params: {"radicado":"11001999900020260022300","corporacion":"1100103"},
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

url = "https://api.verifik.co/v2/co/samai/procesos"
params = {"radicado":"11001999900020260022300","corporacion":"1100103"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/samai/procesos?radicado=11001999900020260022300&corporacion=1100103" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### レスポンス

#### 200

```json
{
  "data": {
    "radicado": "11001999900020260022300",
    "corporacion": "1100103",
    "found": true,
    "processes": [
      {
        "radicado": "11001999900020260022300",
        "corporacion": "1100103",
        "despacho": "DESPACHO DEMO",
        "ponente": "PONENTE DEMO",
        "clase": "ACCIONES DE TUTELA",
        "asunto": "ASUNTO DEMO",
        "demandante": "MATEO VERIFIK",
        "demandado": "ENTIDAD DEMO",
        "fechaIngreso": "2026-03-01",
        "vigente": true,
        "esPrivado": false,
        "guid": "demo-guid-001"
      }
    ],
    "pagination": {
      "page": 1,
      "pageSize": 10,
      "total": 1,
      "pages": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No registra información en SAMAI."
}
```

#### 409 パラメータ

```json
{
  "code": "MissingParameter",
  "message": "\"radicado\" is required"
}
```

#### 409 不正な照会

```json
{
  "code": "Conflict",
  "message": "invalid_samai_query"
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

| シナリオ | パラメータ | 結果 |
| --- | --- | --- |
| 例 | `radicado=11001999900020260022300` と `corporacion=1100103` | サンプル事件 1 件付き 200 |
| 不正な radicado | `radicado=123` | 409 `MissingParameter` |

### メモ

- `radicado` と `corporacion` は必須です。
- actuaciones は含まれません。
- 価格: 成功した本番照会ごとに $0.10。
- [SAMAI 機関一覧](/verifik-ja/legal/colombia-samai-corporaciones) でコードを確認します。
