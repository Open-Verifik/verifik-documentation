# コロンビア — 裁判期日の予定

> 日付範囲で Rama Judicial の裁判所予定を一覧します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-judicial-audiencias-agenda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/audiencias/agenda`

fromDate、toDate、12 桁の courtCode を送ります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fromDate` | `string` | Yes | — | 開始日。YYYY-MM-DD。 Example: `2026-11-01`. |
| `toDate` | `string` | Yes | — | 終了日。YYYY-MM-DD。 Example: `2026-11-30`. |
| `courtCode` | `string` | Yes | — | 12 桁の裁判所コード。 Example: `110019999001`. |
| `page` | `string` | No | — | 結果ページ。ページサイズは 20 です。 Example: `1`. |

### Example Query

```json
{
  "fromDate": "2026-11-01",
  "toDate": "2026-11-30",
  "courtCode": "110019999001"
}
```

### Sample Responses

#### 200 あり

期日が見つかりました。

```json
{
  "data": {
    "found": true,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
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

該当する期日はありません。

```json
{
  "data": {
    "found": false,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [],
    "pagination": {
      "page": 1,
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
  "message": "\"courtCode\" is required"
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

このエンドポイントは 1 つの裁判所と日付範囲の期日を一覧します。各期日には状態、予定、法廷、ソースが返す公開の参加リンクや録画リンクが含まれることがあります。申請者の連絡先は含まれません。1 件の事件だけを見る場合は [radicado の期日](/verifik-ja/legal/colombia-judicial-audiencias) を使います。

本番照会が成功すると **$0.10** が課金されます。失敗または該当なしの照会は課金されません。

### エンドポイント

```http
GET https://api.verifik.co/v2/co/rama/audiencias/agenda
```

期日がない場合は HTTP 200 で `found: false` です。

### ヘッダー

| パラメータ | 値 | 説明 |
| --- | --- | --- |
| Accept | `application/json` | 応答形式です。 |
| Authorization | `Bearer <token>` | クライアント JWT です。 |

### パラメータ

| パラメータ | 型 | 必須 | 説明 | 例 |
| --- | --- | --- | --- | --- |
| `fromDate` | string | はい | YYYY-MM-DD | `2026-11-01` |
| `toDate` | string | はい | YYYY-MM-DD | `2026-11-30` |
| `courtCode` | string | はい | 12 桁の裁判所コード。 | `110019999001` |
| `page` | string | いいえ | ページ番号。 | `1` |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/rama/audiencias/agenda", {
	params: {"fromDate":"2026-11-01","toDate":"2026-11-30","courtCode":"110019999001"},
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

url = "https://api.verifik.co/v2/co/rama/audiencias/agenda"
params = {"fromDate":"2026-11-01","toDate":"2026-11-30","courtCode":"110019999001"}
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### cURL

```bash
curl -sS -X GET "https://api.verifik.co/v2/co/rama/audiencias/agenda?fromDate=2026-11-01&toDate=2026-11-30&courtCode=110019999001" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN"
```

### レスポンス

#### 200 あり

```json
{
  "data": {
    "found": true,
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [
      {
        "id": "2026-100001",
        "radicado": "11001999900120260012300",
        "hearingType": "Libre",
        "status": "Programada",
        "scheduledAt": "2026-11-26T11:30:00",
        "startTime": "11:30",
        "courtCode": "110019999001",
        "court": "Juzgado demo",
        "city": "BOGOTÁ",
        "department": "BOGOTÁ",
        "room": "Sala 1",
        "platform": "Videoconferencia",
        "joinUrl": "https://example.com/hearings/demo",
        "recordingUrl": null,
        "notes": null
      }
    ],
    "pagination": {
      "page": 1,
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
    "courtCode": "110019999001",
    "fromDate": "2026-11-01",
    "toDate": "2026-11-30",
    "hearings": [],
    "pagination": {
      "page": 1,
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
  "message": "\"courtCode\" is required"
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

サンドボックスはサンプル期日を 1 件返します。必須の日付と裁判所パラメータは検証されます。

### メモ

- `courtCode` は 12 桁です。
- 日付は YYYY-MM-DD です。
- 価格: 成功した本番照会ごとに $0.10。
- 事件単位の期日: [radicado の期日](/verifik-ja/legal/colombia-judicial-audiencias)。
