# コロンビア — 裁判事件ポートフォリオ監視

> 裁判事件のポートフォリオを作成し、radicado または当事者を追加し、巡回を実行し、変更ウェブフックを受け取ります。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-court-case-monitoring/

### Endpoint

**POST** `https://api.verifik.co/v2/court-monitoring/portfolios`

ポートフォリオを作成してから項目を追加します。有効な事件 1 件あたり UTC 月 $0.10 です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | ポートフォリオ名。 Example: `Cartera demo`. |
| `scheduleHours` | `number` | No | — | 自動巡回の間隔（時間）。最小 1。既定 24。 |
| `active` | `boolean` | No | — | 既定は true。無効なポートフォリオは課金されません。 |

項目ルートは別の本文を使います。radicado 項目は type=radicado と 20〜25 桁の radicado を送ります。subject 項目は type=subject、documentType、documentNumber を送ります。

### Example Request Body

```json
{
  "name": "Cartera demo",
  "scheduleHours": 24,
  "active": true
}
```

### Sample Responses

#### 200 作成

ポートフォリオを作成しました。

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 巡回

巡回の要約。

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

フロー用トークンと client 範囲の欠落は拒否されます。

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

このアカウントではポートフォリオが見つかりません。

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 名前

ポートフォリオ名がありません。

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

司法監視は radicado または当事者のポートフォリオを監視します。ポートフォリオ作成は課金しません。有効なポートフォリオへ事件を追加すると、当月の UTC 月について **$0.10** が課金されます。同じ事件は、その後の各 UTC 月の最初のスケジューラ実行でもう一度課金されます。参照、変更参照、巡回に呼び出しごとの追加料金はありません。巡回は当月すでに課金済みの事件を最大 25 件確認します。これらのルートにはアカウント所有者のトークンが必要です。

### エンドポイント

```http
POST https://api.verifik.co/v2/court-monitoring/portfolios
```

関連ルート: `GET /v2/court-monitoring/portfolios`、`GET /v2/court-monitoring/portfolios/:id`、`POST /v2/court-monitoring/portfolios/:id/items`、`GET /v2/court-monitoring/portfolios/:id/changes?since=`、`POST /v2/court-monitoring/portfolios/:id/sweep`。

### ヘッダー

| パラメータ | 値 | 説明 |
| --- | --- | --- |
| Accept | `application/json` | 応答形式です。 |
| Authorization | `Bearer <token>` | クライアント JWT です。 |

### パラメータ

| パラメータ | 型 | 必須 | 説明 | 例 |
| --- | --- | --- | --- | --- |
| `name` | string | はい | ポートフォリオ名。 | `Cartera demo` |
| `scheduleHours` | number | いいえ | 巡回間隔（時間）。 | `24` |
| `active` | boolean | いいえ | ポートフォリオが有効か。 | `true` |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post("https://api.verifik.co/v2/court-monitoring/portfolios", {"name":"Cartera demo","scheduleHours":24,"active":true}, {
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

r = requests.post("https://api.verifik.co/v2/court-monitoring/portfolios", json={"name":"Cartera demo","scheduleHours":24,"active":True}, headers={"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"})
print(r.json())
```

#### cURL

```bash
curl -sS -X POST "https://api.verifik.co/v2/court-monitoring/portfolios" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"name":"Cartera demo","scheduleHours":24,"active":true}'
```

### レスポンス

#### 200 作成

```json
{
  "data": {
    "_id": "674f9e2b1d8c3a001f4b9012",
    "name": "Cartera demo",
    "scheduleHours": 24,
    "active": true,
    "client": "674f9e2b1d8c3a001f4b9001"
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 200 巡回

```json
{
  "data": {
    "checked": 1,
    "changes": 1,
    "failed": 0
  },
  "signature": {
    "dateTime": "January 2, 2027 8:00 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "DOC12"
}
```

#### 403

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "portfolio_not_found"
}
```

#### 409 名前

```json
{
  "code": "Conflict",
  "message": "missing_name"
}
```

#### 409 項目

```json
{
  "code": "Conflict",
  "message": "invalid_radicado"
}
```

## サンドボックス

これらの監視ルートに専用のサンドボックス例はありません。サンドボックストークンは認証されますが、コントローラーはサンプルのポートフォリオに切り替わりません。

### メモ

- 課金: 監視中の有効な事件 1 件あたり UTC 月 $0.10。
- radicado 項目は 20〜25 桁が必要です。subject 項目は documentType と documentNumber が必要です。
- 最初の成功スナップショットは変更を送りません。その後の新しい actuación は `court_monitoring.case.new_action` を送ります。当事者のその後の新しい事件は `court_monitoring.subject.new_case` を送ります。
- ソース照会の失敗は変更なしではなく `court_monitoring.item.check_failed` として保存・送信されます。
- ウェブフック本文: `{ "type": "court_monitoring.case.new_action", "object": { "radicado": "...", "previousActionId": "...", "lastActionId": "..." } }`。
- 項目追加中に月次課金が失敗すると、追加した項目は削除されます。
