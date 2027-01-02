# コロンビア — 司法公告

> 日付範囲、裁判所、場所、分類、または radicado で Rama Judicial の手続公告を一覧します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-judicial-publicaciones/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/publicaciones`

fromDate と toDate は必須です。任意フィルター: courtCode, department, city, category, radicado, page。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | 開始日。YYYY-MM-DD。 Example: `2026-12-01`. |
| `toDate` | `string` | Yes | — | 終了日。YYYY-MM-DD。 Example: `2026-12-05`. |
| `courtCode` | `string` | No | — | 任意の 12 桁裁判所コード。 Example: `520013110004`. |
| `department` | `string` | No | — | 任意の県フィルター。 Example: `NARIÑO`. |
| `city` | `string` | No | — | 任意の市フィルター。 Example: `PASTO`. |
| `category` | `string` | No | — | 任意の分類名または数値 id。 Example: `Edictos`. |
| `radicado` | `string` | No | — | 任意の 23 桁 radicado。裁判所を絞り、一致する公告だけを残します。 Example: `11001999900120260012300`. |
| `page` | `string` | No | — | 結果ページ。 Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-12-01",
  "toDate": "2026-12-05",
  "courtCode": "520013110004"
}
```

### Sample Responses

#### 200 あり

公告が見つかりました。

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
      "total": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 なし

該当する公告はありません。

```json
{
  "data": {
    "found": false,
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
      "total": 0
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 パラメータ

パラメータの欠落または不正。

```json
{
  "code": "MissingParameter",
  "message": "\"fromDate\" is required"
}
```

#### 409 分類

不明な分類。

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

このエンドポイントは手続公告を一覧します。各行には安定した id、分類、裁判所、公告日、文書リンク、添付 PDF から読んだ事件参照が含まれることがあります。詳細と PDF はページ先頭の 10 件に付きます。

本番照会が成功すると **$0.10** が課金されます。失敗または該当なしの照会は課金されません。

### エンドポイント

```http
GET https://api.verifik.co/v2/co/rama/publicaciones
```

該当する公告がない場合は HTTP 200 で `found: false` です。不明な分類は 409 `unknown_category` です。

### ヘッダー

| パラメータ | 値 | 説明 |
| --- | --- | --- |
| Accept | `application/json` | 応答形式です。 |
| Authorization | `Bearer <token>` | クライアント JWT です。 |

### パラメータ

| パラメータ | 型 | 必須 | 説明 | 例 |
| --- | --- | --- | --- | --- |
| `fromDate` | string | はい | YYYY-MM-DD。 | `2026-12-01` |
| `toDate` | string | はい | YYYY-MM-DD。 | `2026-12-05` |
| `courtCode` | string | いいえ | 12 桁の裁判所コード。 | `520013110004` |
| `department` | string | いいえ | 県名。 | `NARIÑO` |
| `city` | string | いいえ | 市名。 | `PASTO` |
| `category` | string | いいえ | 分類名または id。 | `Edictos` |
| `radicado` | string | いいえ | 23 桁の radicado。 | `11001999900120260012300` |
| `page` | string | いいえ | ページ番号。 | `1` |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/publicaciones", {
	params: {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"},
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

url = "https://api.verifik.co/v2/co/rama/publicaciones"
params = {"fromDate":"2026-12-01","toDate":"2026-12-05","courtCode":"520013110004"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/publicaciones?fromDate=2026-12-01&toDate=2026-12-05&courtCode=520013110004" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### レスポンス

#### 200 あり

```json
{
  "data": {
    "found": true,
    "publications": [
      {
        "id": "289365682",
        "title": "Notificacion por Estado No.172",
        "category": "Notificaciones por Estados",
        "department": "NARIÑO",
        "city": "PASTO",
        "court": "520013110004 - JUZGADO DEMO",
        "courtCode": "520013110004",
        "publicationDate": "2026-12-05",
        "detailUrl": "https://example.com/publicaciones/289365682",
        "documents": [
          "https://example.com/documents/demo.pdf"
        ],
        "processRefs": [
          "2026-00373"
        ],
        "radicados": [
          "52001311000420260037300"
        ]
      }
    ],
    "pagination": {
      "from": 1,
      "to": 1,
      "total": 1
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 なし

```json
{
  "data": {
    "found": false,
    "publications": [],
    "pagination": {
      "from": 0,
      "to": 0,
      "total": 0
    }
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 409 パラメータ

```json
{
  "code": "MissingParameter",
  "message": "\"fromDate\" is required"
}
```

#### 409 分類

```json
{
  "code": "Conflict",
  "message": "unknown_category"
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

サンドボックスはソースを呼ばず、サンプル公告を 1 件返します。`fromDate` と `toDate` は引き続き必須です。

### メモ

- 日付は YYYY-MM-DD です。
- 既知の分類には Edictos、Notificaciones por Estados、Sentencias、Traslados especiales y ordinarios があります。
- 23 桁の radicado は courtCode なしで送れます。先頭 12 桁が裁判所コードになります。
- 価格: 成功した本番照会ごとに $0.10。
