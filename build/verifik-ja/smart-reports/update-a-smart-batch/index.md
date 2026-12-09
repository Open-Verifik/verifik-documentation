# Smart Batch を更新する

> 行統計の自動再計算を伴い、Smart Batch の名前、ステータス、executor、または行データを更新します。

> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/update-a-smart-batch/
認証済みクライアントが所有する既存の `SmartBatch` のフィールドを更新します。`name`、`status`、`executor` の更新、または `rows` の置き換えが可能です。`rows` が指定された場合、サーバーは `totalRows`、`completedRows`、`failedRows`、`partialRows` を再計算し、外部の行スナップショットを同期します。

バッチを `"paused"` に遷移させるには専用の[Smart Batch を一時停止する](/verifik-ja/smart-reports/pause-a-smart-batch)エンドポイントを使用してください。`executor` の変更は、バッチが現在 `"draft"`、`"pending"`、または `"cancelled"` ステータスの場合にのみ有効になります。

### エンドポイント

```text
PUT https://api.verifik.co/v2/smart-batches/{id}
```

このエンドポイントは、クライアント単位の `Authorization: Bearer ` を使用することで Smart-Agent プロキシ（`https://ai.verifik.co/v2/smart-batches/{id}`）経由でもアクセスできます。共有 x402 実行は `403 Forbidden` でブロックされます。

### ヘッダー

| 名前 | 値 | 説明 |
| --------------- | ---------------------- | ---------------------------------------- |
| `Content-Type` | `application/json` | リクエストペイロード形式。 |
| `Authorization` | `Bearer ` | クライアントスコープの JWT（`authUser.clientId`）。 |

### パラメータ

| 名前 | 型 | 必須 | 説明 |
| ---- | ------ | ---- | ----------- |
| `id` | string | はい | 更新する `SmartBatch` の ObjectId。 |

### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| ---------- | -------- | ---- | ----------- |
| `name` | string | いいえ | 更新後のバッチ表示名。最大 `150` 文字。 |
| `status` | string | いいえ | 許可値: `"draft"`、`"pending"`、`"processing"`、`"completed"`、`"failed"`、または `"cancelled"`。`"paused"` には `POST /v2/smart-batches/{id}/pause` を使用してください。 |
| `executor` | string | いいえ | 許可値: `"queue"`、`"featureRunner"`、または `"browser"`。現在のバッチステータスが `"draft"`、`"pending"`、または `"cancelled"` の場合にのみ有効になります。 |
| `rows` | object[] | いいえ | 置き換え用の行リスト。ラップ形式には `rowIndex` と `inputData` が必須で、任意で `status`、`results`、`errors`、`processedAt` を受け付けます。フラットな行は自動的に正規化されます。 |

不明なボディキーは Joi バリデーションにより `409 MissingParameter` で拒否されます。

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";

  const { data } = await axios.put(
    `https://api.verifik.co/v2/smart-batches/${batchId}`,
    {
      name: "Colombia Onboarding — Updated",
      executor: "queue",
      rows: [
        {
          rowIndex: 0,
          inputData: {
            documentType: "CC",
            documentNumber: "1032386359",
          },
          status: "pending",
        },
      ],
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(data);
};

run();
```

#### PHP

```php
<?php
$batchId = "6801a2b3c4d5e6f7a8b9c0d3";
$payload = [
    "name" => "Colombia Onboarding — Updated",
    "executor" => "queue",
    "rows" => [
        [
            "rowIndex" => 0,
            "inputData" => [
                "documentType" => "CC",
                "documentNumber" => "1032386359",
            ],
            "status" => "pending",
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "PUT");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

batch_id = "6801a2b3c4d5e6f7a8b9c0d3"
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Colombia Onboarding — Updated",
    "executor": "queue",
    "rows": [
        {
            "rowIndex": 0,
            "inputData": {
                "documentType": "CC",
                "documentNumber": "1032386359",
            },
            "status": "pending",
        }
    ],
}

response = requests.put(url, json=payload, headers=headers)
print(response.json())
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	batchID := "6801a2b3c4d5e6f7a8b9c0d3"
	body, _ := json.Marshal(map[string]interface{}{
		"name":     "Colombia Onboarding — Updated",
		"executor": "queue",
		"rows": []map[string]interface{}{
			{
				"rowIndex": 0,
				"inputData": map[string]string{
					"documentType":   "CC",
					"documentNumber": "1032386359",
				},
				"status": "pending",
			},
		},
	})

	req, _ := http.NewRequest("PUT", "https://api.verifik.co/v2/smart-batches/"+batchID, bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, _ := http.DefaultClient.Do(req)
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X PUT "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Colombia Onboarding — Updated",
    "executor": "queue",
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "pending"
      }
    ]
  }'
```

### レスポンス

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — Updated",
    "status": "draft",
    "executor": "queue",
    "source": "smart_batch",
    "headlessRun": false,
    "creditsSpent": 0,
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        },
        "status": "pending",
        "results": {},
        "errors": []
      }
    ],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T19:58:00.000Z",
    "updatedAt": "2026-11-24T20:06:00.000Z"
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "\"status\" must be one of [draft, pending, processing, completed, failed, cancelled]",
  "code": "MissingParameter"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

### 補足

- `"paused"` は `PUT /v2/smart-batches/{id}` では受け付けられません。代わりに[Smart Batch を一時停止する](/verifik-ja/smart-reports/pause-a-smart-batch)を呼び出してください。
- `executor` の更新は、バッチが現在 `"draft"`、`"pending"`、または `"cancelled"` ステータスでない限り無視されます。
- 既存の行を置き換えることなく既存バッチに新しい行を追加するには、[Smart Batch に行を追加する](/verifik-ja/smart-reports/append-smart-batch-rows)を使用してください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch に行を追加する](/verifik-ja/smart-reports/append-smart-batch-rows)
- [Smart Batch を一時停止する](/verifik-ja/smart-reports/pause-a-smart-batch)
