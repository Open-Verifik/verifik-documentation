# 失敗した Smart Batch 行を再試行する

> 完了済みの行を再実行・再課金することなく、failed および partial 状態の Smart Batch 行を再キュー登録します。

> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/retry-failed-batch-rows/
すでに完了した行に影響を与えることなく、`SmartBatch` 上の `"failed"` または `"partial"` ステータスの行を再キュー登録します。任意の `rowIndexes` を渡すと特定のサブセットの行のみを再試行でき、`rowIndexes` を省略するとバッチ内のすべての `"failed"` および `"partial"` 行が再試行されます。

バッチが現在 `"processing"` ステータスの場合、リクエストは `409 Conflict`（`batch_is_processing`）で失敗します。`retried: 0` が返された場合、対象となる failed または partial 行が一致しなかったことを示します。

### エンドポイント

```text
POST https://api.verifik.co/v2/smart-batches/{id}/retry-failed
```

このエンドポイントは、クライアント単位の `Authorization: Bearer ` を使用することで Smart-Agent プロキシ（`https://ai.verifik.co/v2/smart-batches/{id}/retry-failed`）経由でもアクセスできます。共有 x402 実行は `403 Forbidden` でブロックされます。

### ヘッダー

| 名前 | 値 | 説明 |
| --------------- | ---------------------- | ---------------------------------------- |
| `Content-Type` | `application/json` | リクエストペイロード形式。 |
| `Authorization` | `Bearer ` | クライアントスコープの JWT（`authUser.clientId`）。 |

### パラメータ

| 名前 | 型 | 必須 | 説明 |
| ---- | ------ | ---- | ----------- |
| `id` | string | はい | `SmartBatch` の ObjectId。 |

### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| ------------ | --------- | ---- | ----------- |
| `rowIndexes` | integer[] | いいえ | 再試行する特定の `0` 始まり行インデックス（`>= 0`、最大 `10000` 件）。省略するとすべての `"failed"` および `"partial"` 行を再試行します。 |

不明なボディキーは Joi バリデーションにより `409 MissingParameter` で拒否されます。

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";

  const { data } = await axios.post(
    `https://api.verifik.co/v2/smart-batches/${batchId}/retry-failed`,
    {
      rowIndexes: [2, 5],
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
    "rowIndexes" => [2, 5],
];

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId . "/retry-failed");
curl_setopt($ch, CURLOPT_POST, true);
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
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}/retry-failed"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "rowIndexes": [2, 5],
}

response = requests.post(url, json=payload, headers=headers)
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
		"rowIndexes": []int{2, 5},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-batches/"+batchID+"/retry-failed", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3/retry-failed" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "rowIndexes": [2, 5]
  }'
```

### レスポンス

#### 200 OK

```json
{
  "data": {
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "client": "507f1f77bcf86cd799439013",
      "name": "Colombia Onboarding — November",
      "status": "processing",
      "executor": "featureRunner",
      "source": "smart_batch",
      "headlessRun": true,
      "creditsSpent": 0.4,
      "totalRows": 10,
      "completedRows": 8,
      "failedRows": 0,
      "partialRows": 0,
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:20:00.000Z"
    },
    "retried": 2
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
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 409 (バッチ処理中)

```json
{
  "message": "batch_is_processing",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"rowIndexes[0]\" must be greater than or equal to 0",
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

- すべての `"failed"` および `"partial"` 行を一括で再試行するには `{}` を送信（または `rowIndexes` を省略）してください。
- `rowIndexes` を指定した場合、そのインデックスが含まれていても `"completed"` または `"pending"` ステータスの行は無視されます。
- 他のステップの結果を保持したまま単一行内の特定のステップ順序のみを再実行するには、[Smart Batch 行のステップを再試行する](/verifik-ja/smart-reports/retry-batch-row-steps)を使用してください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [Smart Batch 行のステップを再試行する](/verifik-ja/smart-reports/retry-batch-row-steps)
- [Smart Batch の進捗を取得する](/verifik-ja/smart-reports/get-smart-batch-progress)
