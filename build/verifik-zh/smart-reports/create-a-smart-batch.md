# 创建 Smart Batch

> 创建绑定到现有 BatchConfiguration 并包含输入数据行的 Smart Batch。

> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/create-a-smart-batch/
创建一个关联到现有 `BatchConfiguration` 的 `SmartBatch`。你需要提供显示名称 `name` 以及至少一行位于 `rows` 中的输入数据。创建批次会将输入行持久化保存为 `status: "draft"` 状态，并且在执行开始前不会运行目录步骤或消耗积分。

`rows` 中的每一项既支持包装对象（`{ rowIndex?, inputData }`），也支持扁平对象（`{ rowIndex?, ...inputFields }`），校验层会自动将其标准化为 `{ rowIndex, inputData }`。创建时请**勿**包含 `status`、`results` 或 `errors`。

### 接口

```text
POST https://api.verifik.co/v2/smart-batches
```

此接口也可通过 Smart-Agent 代理 `https://ai.verifik.co/v2/smart-batches` 访问，需使用你自己的客户专属 `Authorization: Bearer `。共享 x402 执行会被拒绝并返回 `403 Forbidden`。

### 请求头

| 名称            | 值                     | 描述                                     |
| --------------- | ---------------------- | ---------------------------------------- |
| `Content-Type`  | `application/json`     | 请求载荷格式。                           |
| `Authorization` | `Bearer ` | 客户作用域的 JWT（`authUser.clientId`）。 |

### 请求体

| 名称                 | 类型     | 必填 | 描述 |
| -------------------- | -------- | ---- | ---- |
| `batchConfiguration` | string   | 是   | 定义工作流步骤的 `BatchConfiguration` ObjectId。 |
| `name`               | string   | 是   | 批次显示名称。最多 `150` 个字符。 |
| `executor`           | string   | 否   | 执行模式：`"queue"`、`"featureRunner"` 或 `"browser"`。从 `batchConfiguration` 派生时，会被标准化为 `"queue"` 或 `"browser"`。 |
| `source`             | string   | 否   | 来源产品标识：`"smart_batch"`（默认值）或 `"smart_fleet"`。 |
| `rows`               | object[] | 是   | 至少包含 `1` 行数据的数组（`min 1`）。接受包装格式 `{ rowIndex?, inputData }` 或扁平格式 `{ rowIndex?, ...inputFields }`。创建时请**勿**发送 `status`、`results` 或 `errors`。 |

未知键以及不允许的行属性（`status`、`results`、`errors`）将被 Joi 校验拒绝，并返回 `409 MissingParameter`。

### 请求示例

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

### 响应示例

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

### 注意事项

- 创建批次时切勿在 `rows` 内传入 `status`、`results` 或 `errors`；新创建的行始终以 `pending` 状态开始。
- 若省略 `executor`，将从 `batchConfiguration.executor` 解析并标准化为 `"queue"` 或 `"browser"`。
- 创建完成后，可调用[估算 Smart Batch 费用](/verifik-zh/smart-reports/estimate-smart-batch-cost)预览积分扣费，并调用[启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)开始处理。
- 如需批量导入 CSV、XLSX 或 JSONL 并享受依赖校验及可选的立即执行功能，请使用[从文件创建 Smart Batch](/verifik-zh/smart-reports/create-smart-batch-from-file)。

### 相关文档

- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
- [从文件创建 Smart Batch](/verifik-zh/smart-reports/create-smart-batch-from-file)
- [启动 Smart Batch](/verifik-zh/smart-reports/start-a-smart-batch)
