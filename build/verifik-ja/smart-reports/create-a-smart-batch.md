# Smart Batch を作成する

> 既存のバッチ設定に紐づく入力行を持つ Smart Batch を作成します。

> Canonical docs: https://docs.verifik.co/verifik-ja/smart-reports/create-a-smart-batch/
既存の `BatchConfiguration` にリンクされた `SmartBatch` を作成します。表示用の `name` と、`rows` に少なくとも 1 行の入力行を指定します。バッチを作成すると入力行が `status: "draft"` で永続化され、実行が開始されるまでカタログステップの実行やクレジット消費は行われません。

`rows` の各エントリは、ラップされたオブジェクト（`{ rowIndex?, inputData }`）またはフラットなオブジェクト（`{ rowIndex?, ...inputFields }`）のいずれかを受け付け、バリデーション層が `{ rowIndex, inputData }` に正規化します。作成時には `status`、`results`、`errors` を**含めないでください**。

### エンドポイント

```text
POST https://api.verifik.co/v2/smart-batches
```

このエンドポイントは、クライアント単位の `Authorization: Bearer ` を使用することで Smart-Agent プロキシ（`https://ai.verifik.co/v2/smart-batches`）経由でもアクセスできます。共有 x402 実行は `403 Forbidden` でブロックされます。

### ヘッダー

| 名前 | 値 | 説明 |
| --------------- | ---------------------- | ---------------------------------------- |
| `Content-Type` | `application/json` | リクエストペイロード形式。 |
| `Authorization` | `Bearer ` | クライアントスコープの JWT（`authUser.clientId`）。 |

### リクエストボディ

| 名前 | 型 | 必須 | 説明 |
| -------------------- | -------- | ---- | ----------- |
| `batchConfiguration` | string | はい | ワークフローステップを定義する `BatchConfiguration` の ObjectId。 |
| `name` | string | はい | バッチの表示名。最大 `150` 文字。 |
| `executor` | string | いいえ | 実行モード: `"queue"`、`"featureRunner"`、または `"browser"`。`batchConfiguration` から導出される場合は `"queue"` または `"browser"` に正規化されます。 |
| `source` | string | いいえ | 呼び出し元プロダクト識別子: `"smart_batch"`（既定）または `"smart_fleet"`。 |
| `rows` | object[] | はい | 少なくとも `1` 行を含む配列（`min 1`）。ラップ形式 `{ rowIndex?, inputData }` またはフラット形式 `{ rowIndex?, ...inputFields }` を受け付けます。作成時に `status`、`results`、`errors` を送信**しないでください**。 |

不明なキーや許可されていない行プロパティ（`status`、`results`、`errors`）は Joi バリデーションにより `409 MissingParameter` で拒否されます。

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const { data } = await axios.post(
    "https://api.verifik.co/v2/smart-batches",
    {
      batchConfiguration: "6801a2b3c4d5e6f7a8b9c0d4",
      name: "Colombia Onboarding — November",
      source: "smart_batch",
      rows: [
        {
          rowIndex: 0,
          inputData: {
            documentType: "CC",
            documentNumber: "1032386359",
          },
        },
        {
          documentType: "CC",
          documentNumber: "1007463534",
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
$payload = [
    "batchConfiguration" => "6801a2b3c4d5e6f7a8b9c0d4",
    "name" => "Colombia Onboarding — November",
    "source" => "smart_batch",
    "rows" => [
        [
            "rowIndex" => 0,
            "inputData" => [
                "documentType" => "CC",
                "documentNumber" => "1032386359",
            ],
        ],
        [
            "documentType" => "CC",
            "documentNumber" => "1007463534",
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-batches");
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

url = "https://api.verifik.co/v2/smart-batches"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "name": "Colombia Onboarding — November",
    "source": "smart_batch",
    "rows": [
        {
            "rowIndex": 0,
            "inputData": {
                "documentType": "CC",
                "documentNumber": "1032386359",
            },
        },
        {
            "documentType": "CC",
            "documentNumber": "1007463534",
        },
    ],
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
	body, _ := json.Marshal(map[string]interface{}{
		"batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
		"name":               "Colombia Onboarding — November",
		"source":             "smart_batch",
		"rows": []map[string]interface{}{
			{
				"rowIndex": 0,
				"inputData": map[string]string{
					"documentType":   "CC",
					"documentNumber": "1032386359",
				},
			},
			{
				"documentType":   "CC",
				"documentNumber": "1007463534",
			},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-batches", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-batches" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "name": "Colombia Onboarding — November",
    "source": "smart_batch",
    "rows": [
      {
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1032386359"
        }
      },
      {
        "documentType": "CC",
        "documentNumber": "1007463534"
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
    "name": "Colombia Onboarding — November",
    "status": "draft",
    "executor": "browser",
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
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      },
      {
        "rowIndex": 1,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1007463534"
        },
        "status": "pending",
        "results": {},
        "errors": [],
        "creditsSpent": 0,
        "attemptCount": 0,
        "attempts": []
      }
    ],
    "totalRows": 2,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:00:00.000Z"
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

#### 409

```json
{
  "message": "\"rows[0].status\" is not allowed",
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

- バッチ作成時に `rows` 内に `status`、`results`、`errors` を絶対に渡さないでください。新しく作成された行は常に `pending` ステータスで開始します。
- `executor` を省略した場合、`batchConfiguration.executor` から解決され、`"queue"` または `"browser"` に正規化されます。
- 作成後は、[Smart Batch のコストを見積もる](/verifik-ja/smart-reports/estimate-smart-batch-cost)を呼び出してクレジット請求額を事前確認し、[Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)で処理を開始してください。
- 依存関係バリデーションや任意の即時実行を伴う CSV、XLSX、または JSONL の一括インポートには、[ファイルから Smart Batch を作成する](/verifik-ja/smart-reports/create-smart-batch-from-file)をご利用ください。

### 関連

- [Smart Reports 概要](/verifik-ja/smart-reports)
- [Headless API ガイド](/verifik-ja/smart-reports/headless-api-guide)
- [Smart Reports Webhook](/verifik-ja/resources/smart-reports-webhooks)
- [Smart Report を実行する](/verifik-ja/smart-reports/run-a-smart-report)
- [ファイルから Smart Batch を作成する](/verifik-ja/smart-reports/create-smart-batch-from-file)
- [Smart Batch を開始する](/verifik-ja/smart-reports/start-a-smart-batch)
