# 利用状況 API

> 日、月、エンドポイント、国、コストセンター別のリクエスト数と費用、および SmartCheck の月次可用性。利用状況の参照ではクレジットを消費しません。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/usage/

Usage API は、アカウントのリクエスト数、成功件数、費用を返します。合計は日、月、エンドポイント、国、[コストセンター](/verifik-ja/resources/cost-centers)別に集計でき、同じレポートを CSV でダウンロードできます。もう 1 つのエンドポイントは、目標に対する SmartCheck の月次可用性を返します。

レポートを確認する前にリクエストへコストセンターを紐付けるには、[コストセンターを利用量に紐付ける](/verifik-ja/resources/cost-centers#link-cost-centers-to-your-consumption)をご覧ください。

- これらのエンドポイントの呼び出しでは**クレジットを消費しません**。
- 各アカウントは、2 つのエンドポイントの合計で **1 分あたり 60 リクエスト**まで実行できます。
- 日付は **UTC** です。1 つのレポートの対象期間は最大 **12 か月**です。

## 利用状況の取得

### エンドポイント

```
GET https://api.verifik.co/v2/usage
```

### ヘッダー

| 名前          | 値              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| 認可 | `Bearer <token>`   |

### パラメータ

| 名前         | 型    | 必須 | 説明                                                                                                                               |
| ------------ | ------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `startDate`  | string  | No       | 期間の開始（ISO 8601）。デフォルトは `endDate` の 30 日前です。                                                                       |
| `endDate`    | string  | No       | 期間の終了（ISO 8601）。デフォルトは現在です。期間は 12 か月を超えられません。                                                   |
| `groupBy`    | string  | No       | `day`、`month`、`endpoint`、`country`、`costCenter` のいずれか。省略すると、グループではなくページ分割されたリクエスト行が返ります。                      |
| `costCenter` | string  | No       | コストセンター ID。コストセンターのないリクエストは `none`。                                                                             |
| `status`     | string  | No       | `ok`, `failed`, or `timed-out`.                                                                                                           |
| `page`       | number  | No       | ページ番号。1 から始まります。                                                                                                               |
| `limit`      | number  | No       | 1 ページあたりの件数。グループ: デフォルト 100、最大 500。リクエスト行（`groupBy` なし）: デフォルト 50、最大 100。                                        |
| `format`     | string  | No       | `json`（デフォルト）または `csv`。CSV は添付ファイルとして返されます。                                                                   |

`country` は呼び出したエンドポイントの ISO-2 コードです（`/v2/co/...` は `CO`）。生体認証など国に紐付かないものは `null` にまとめられます。

### リクエスト

#### cURL

```bash
curl -G "https://api.verifik.co/v2/usage" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "startDate=2026-08-01T00:00:00Z" \
  --data-urlencode "endDate=2026-09-30T23:59:59Z" \
  --data-urlencode "groupBy=month"
```

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/usage", {
	headers: { Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
	params: {
		startDate: "2026-08-01T00:00:00Z",
		endDate: "2026-09-30T23:59:59Z",
		groupBy: "month",
	},
});

console.log(data.data.totals);
```

#### Python

```python
import os
import requests

response = requests.get(
    "https://api.verifik.co/v2/usage",
    headers={"Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}"},
    params={
        "startDate": "2026-08-01T00:00:00Z",
        "endDate": "2026-09-30T23:59:59Z",
        "groupBy": "month",
    },
)

print(response.json()["data"]["totals"])
```

#### PHP

```php
<?php

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.verifik.co/v2/usage', [
  'headers' => ['Authorization' => 'Bearer ' . getenv('VERIFIK_TOKEN')],
  'query' => [
    'startDate' => '2026-08-01T00:00:00Z',
    'endDate' => '2026-09-30T23:59:59Z',
    'groupBy' => 'month',
  ],
]);

echo $response->getBody();
```

### レスポンス

#### 200

```json
{
	"data": {
		"startDate": "2026-08-01T00:00:00.000Z",
		"endDate": "2026-09-30T23:59:59.000Z",
		"groupBy": "month",
		"source": "apiRequests",
		"totals": { "totalRequests": 1075, "ok": 790, "failed": 285, "timedOut": 0, "costUSD": 240.75 },
		"groups": [
			{ "key": "2026-08", "totalRequests": 324, "ok": 210, "failed": 114, "timedOut": 0, "costUSD": 56.6 },
			{ "key": "2026-09", "totalRequests": 751, "ok": 580, "failed": 171, "timedOut": 0, "costUSD": 184.15 }
		],
		"page": 1,
		"limit": 100,
		"totalGroups": 2,
		"pages": 1
	}
}
```

#### 409

```json
{
	"code": "Conflict",
	"message": "date_range_exceeds_12_months"
}
```

#### 429

```json
{
	"code": "TooManyRequests",
	"message": "Usage API allows 60 requests per minute"
}
```

### レスポンスのフィールド

| フィールド                | 説明                                                                                                                                         |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `source`             | 数値がリクエストログに基づく場合は `apiRequests`。期間内にログがなく、請求台帳から集計した場合は `credits`。 |
| `totals`             | 期間全体の合計。                                                                                                                          |
| `groups[].key`       | グループの値: 日付、月、エンドポイントのパス、ISO-2 国コード、コストセンター ID。                                                                    |
| `groups[].ok`        | 結果を返したリクエスト。                                                                                                                    |
| `groups[].failed`    | 無効な入力や該当記録なしを含む、エラーを返したリクエスト。                                                                     |
| `groups[].timedOut`  | 接続先でタイムアウトしたリクエスト。                                                                                                             |
| `groups[].costUSD`   | 請求額。成功したリクエストのみ課金されるため、失敗やタイムアウトは加算されません。                                            |
| `groups[].costCenterCode`, `costCenterName` | `groupBy=costCenter` の場合に含まれます。                                                                                           |

`source` が `credits` の場合、請求台帳には課金された呼び出しだけが記録されるため、`failed` や `timedOut` などの詳細は 0 になることがあります。

### CSV エクスポート

同じグループをファイルでダウンロードするには `format=csv` を追加します。

```bash
curl -G "https://api.verifik.co/v2/usage" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "groupBy=costCenter" \
  --data-urlencode "format=csv" \
  -o usage.csv
```

```
costCenter,costCenterCode,costCenterName,totalRequests,ok,failed,timedOut,costUSD
6acfbd5792451bac5d0a7eac,SPAIN-OPS,Spain operations,751,580,171,0,184.15
,,,42,30,12,0,8.4
```

最終行はコストセンターのないリクエストです。`groupBy` がない場合、CSV は 1 リクエスト 1 行で、`createdAt`、`endpoint`、`code`、`status`、`statusCode`、`country`、`costCenter`、`cost`、`duration` を含みます。`=`、`+`、`-`、`@` で始まるセルには、表計算ソフトが数式として実行しないよう `'` が付きます。

### レート制限ヘッダー

このページの Usage エンドポイント（`/v2/usage…`）のレスポンスには、必ず `X-RateLimit-Limit`、`X-RateLimit-Remaining`、`X-RateLimit-Reset`（Unix 秒）が含まれます。`429` の場合は `Retry-After`（秒）も含まれます。他の Verifik エンドポイントは、毎回これらのヘッダーを返すわけではありません。

## 月次可用性の取得

### エンドポイント

```
GET https://api.verifik.co/v2/usage/availability
```

アカウントの SmartCheck 可用性を暦月（UTC）ごとに、サービス別の内訳とともに返します。当月は `partial: true` と表示され、月が進むにつれて更新されます。

### パラメータ

| 名前     | 型   | 必須 | 説明                                             |
| -------- | ------ | -------- | ------------------------------------------------------- |
| `months` | number | No       | 返す月数（1～12）。デフォルトは 6。      |
| `code`   | string | No       | 内訳を 1 つのサービスコードに限定します。                |

### 可用性の計測方法

可用性は、サービスが応答したリクエストの割合です。

```
availability = successes / (successes + serviceFailures)
```

- **成功**は、結果を返したリクエストです。
- **サービス障害**は、タイムアウト、`5xx` エラー、`408` と `504` のレスポンス、`Endpoint_out_of_service` です。
- **クライアントエラー**（無効なパラメータ、該当記録なし、認証エラー、その他の `4xx`）は `clientErrors` に計上され、計算からは**除外**されます。

`met` は当該月を `target` と比較します。計測対象のリクエストがない月は `null` です。

### リクエスト

```bash
curl -G "https://api.verifik.co/v2/usage/availability" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "months=3"
```

### レスポンス

```json
{
	"data": {
		"target": 0.95,
		"months": [
			{
				"month": "2026-09",
				"partial": false,
				"successes": 580,
				"serviceFailures": 47,
				"clientErrors": 124,
				"sli": 0.92504,
				"met": false,
				"services": [
					{
						"code": "colombia_api_military_situation",
						"name": "Colombia — Military service status",
						"successes": 114,
						"serviceFailures": 2,
						"clientErrors": 17,
						"sli": 0.98276
					}
				]
			}
		]
	}
}
```

同じ数値はクライアントパネルの [Status Check](https://ai.verifik.co/smart-monitor/status-check) にも表示されます。比較対象の約束事項は[サービスレベル契約](/verifik-ja/legal/service-level-agreement)をご覧ください。同契約で公開されている smartCHECK の基準目標は **90%** です。`target` フィールドはアカウントに設定された値です。

対象の照会で使える `includeCost=true` パラメータを含むクレジットの課金方法は、[請求・クレジット消費ポリシー](/verifik-ja/legal/billing-policy#include-cost)に記載されています。
