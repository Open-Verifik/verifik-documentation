# 创建批处理配置

> 创建包含有序核验步骤、重试策略及可选通知的自定义批处理配置

> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/create-a-batch-configuration/
在你的已认证客户账户下创建一个自定义 `BatchConfiguration`。你可以定义目标 `country`、引用目录 `AppFeature` ID 的有序核验 `steps`、可选的输入/输出格式、重试参数、`visitaFlow` 可视化节点图以及完成通知。

创建配置不会执行任何核验，也不会消耗积分。请注意，此接口成功时返回 HTTP `200`（而非 `201`），并在 `data` 中返回已保存的配置对象。模式校验由 Mongoose 直接处理，因此缺少字段或字段无效时将返回 `422 UnprocessableEntity`。

### 接口

```
POST https://api.verifik.co/v2/batch-configurations
```

也可以通过 Smart-Agent 代理 `https://ai.verifik.co/v2/batch-configurations` 访问，并使用你自己的客户专属 `Authorization: Bearer ` 请求头。共享 x402 执行会被拒绝并返回 `403 Forbidden`。

### 请求头

| 名称 | 值 |
| ---- | -- |
| Content-Type | `application/json` |
| Authorization | `Bearer ` |

令牌必须是**客户 JWT**。缺少凭证或凭证无效将返回 `401 Unauthorized`。

### 请求体

| 名称 | 类型 | 必填 | 描述 |
| ---- | ---- | ---- | ---- |
| `name` | string | 是 | 配置的显示名称。去除首尾空格，最多 `150` 个字符。 |
| `country` | string | 是 | 配置适用的国家范围。服务器会自动去除首尾空格并转为大写（例如 `CO`）。 |
| `steps` | object[] | 是 | 有序的核验步骤对象数组（见下方 `steps[]` 字段）。 |
| `description` | string | 否 | 可选的工作流摘要说明。最多 `800` 个字符。 |
| `executor` | string | 否 | 执行目标：`queue`、`featureRunner` 或 `browser`。默认为 `featureRunner`（持久化存储为 `browser`，而无头运行器通过 `FeatureRunner` 执行）。 |
| `inputFormat` | string | 否 | 默认输入格式：`csv`、`jsonl` 或 `xlsx`。默认为 `csv`。 |
| `outputFormat` | string | 否 | 默认输出格式：`csv`、`jsonl` 或 `xlsx`。默认为 `csv`。 |
| `mergeStrategy` | string | 否 | 步骤执行策略：`sequential`、`parallel-independent` 或 `parallel-with-fallback`。默认为 `sequential`。 |
| `notification` | object | 否 | 完成通知设置（`webhookUrl` 和 `emailOnCompletion`）。见下方 `notification` 字段。 |
| `scheduleExpression` | string | 否 | 用于自动运行的可选定时调度表达式。 |
| `preferredReportTemplate` | string | 否 | 关联为该配置下批次默认报告模板的 `SmartReportTemplate` ObjectId。 |
| `visitaFlow` | object | 否 | 定义步骤链的可视化节点图。任何 `{{results.N.field}}` 占位符都会从派生的输入模式（input schema）的手动输入字段中排除。 |
| `isActive` | boolean | 否 | 配置是否处于启用状态。默认为 `true`。 |

#### `steps[]` 对象字段

| 名称 | 类型 | 必填 | 描述 |
| ---- | ---- | ---- | ---- |
| `appFeature` | string | 是 | 此步骤要执行的 `AppFeature` ObjectId。 |
| `sequence` | number | 是 | 从 1 开始的步骤执行顺序（`>= 1`）。 |
| `enabled` | boolean | 否 | 批次执行期间是否运行此步骤。默认为 `true`。 |
| `parameterDefaults` | object | 否 | 固定在此步骤上的静态参数值或 `{{results.N.field}}` 表达式。默认为 `{}`。 |
| `queryMode` | string | 否 | 当该功能支持多种查询模式时，可选的依赖组选择器。 |
| `inputFieldMapping` | object | 否 | 将输入列名映射为 API 参数名（`inputColumn -> apiParam`）。默认为 `{}`。 |
| `outputFieldsToKeep` | string[] | 否 | 在表格结果中保留的输出字段子集。默认为 `[]`。 |
| `maxRetries` | number | 否 | 步骤发生瞬时失败时的最大重试次数（`>= 0`）。默认为 `3`。 |
| `retryDelayBaseSeconds` | number | 否 | 退避重试基础延迟秒数（`>= 1`）。默认为 `4`。 |
| `timeoutSeconds` | number | 否 | 单步执行超时秒数（`>= 5`）。默认为 `30`。 |

#### `notification` 对象字段

| 名称 | 类型 | 必填 | 描述 |
| ---- | ---- | ---- | ---- |
| `webhookUrl` | string | 否 | 批次完成时接收通知的 HTTPS 端点。提供 `webhookUrl` 会自动为你的客户账户同步创建一个启用状态的 Verifik Webhook。 |
| `emailOnCompletion` | string[] | 否 | 批次完成时接收通知的收件人邮箱地址列表。 |

### 请求示例

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const res = await fetch("https://api.verifik.co/v2/batch-configurations", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
        },
        body: JSON.stringify({
            name: "Colombia KYC Workflow",
            description: "Validate citizen ID and run background checks",
            country: "CO",
            inputFormat: "csv",
            outputFormat: "csv",
            mergeStrategy: "sequential",
            steps: [
                {
                    appFeature: "65f0a1b2c3d4e5f607182901",
                    sequence: 1,
                    enabled: true,
                    parameterDefaults: {
                        documentType: "CC"
                    },
                    maxRetries: 3,
                    retryDelayBaseSeconds: 4,
                    timeoutSeconds: 30
                }
            ],
            notification: {
                webhookUrl: "https://example.com/webhooks/smart-reports",
                emailOnCompletion: ["ops@example.com"]
            }
        }),
    });
    console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/batch-configurations");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT")
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "name" => "Colombia KYC Workflow",
    "description" => "Validate citizen ID and run background checks",
    "country" => "CO",
    "inputFormat" => "csv",
    "outputFormat" => "csv",
    "mergeStrategy" => "sequential",
    "steps" => [
        [
            "appFeature" => "65f0a1b2c3d4e5f607182901",
            "sequence" => 1,
            "enabled" => true,
            "parameterDefaults" => [
                "documentType" => "CC"
            ],
            "maxRetries" => 3,
            "retryDelayBaseSeconds" => 4,
            "timeoutSeconds" => 30
        ]
    ],
    "notification" => [
        "webhookUrl" => "https://example.com/webhooks/smart-reports",
        "emailOnCompletion" => ["ops@example.com"]
    ]
]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/batch-configurations"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Colombia KYC Workflow",
    "description": "Validate citizen ID and run background checks",
    "country": "CO",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "steps": [
        {
            "appFeature": "65f0a1b2c3d4e5f607182901",
            "sequence": 1,
            "enabled": True,
            "parameterDefaults": {"documentType": "CC"},
            "maxRetries": 3,
            "retryDelayBaseSeconds": 4,
            "timeoutSeconds": 30,
        }
    ],
    "notification": {
        "webhookUrl": "https://example.com/webhooks/smart-reports",
        "emailOnCompletion": ["ops@example.com"],
    },
}

r = requests.post(url, json=payload, headers=headers)
print(r.json())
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
    payload := map[string]interface{}{
        "name":          "Colombia KYC Workflow",
        "description":   "Validate citizen ID and run background checks",
        "country":       "CO",
        "inputFormat":   "csv",
        "outputFormat":  "csv",
        "mergeStrategy": "sequential",
        "steps": []map[string]interface{}{
            {
                "appFeature":            "65f0a1b2c3d4e5f607182901",
                "sequence":              1,
                "enabled":               true,
                "parameterDefaults":     map[string]string{"documentType": "CC"},
                "maxRetries":            3,
                "retryDelayBaseSeconds": 4,
                "timeoutSeconds":        30,
            },
        },
        "notification": map[string]interface{}{
            "webhookUrl":        "https://example.com/webhooks/smart-reports",
            "emailOnCompletion": []string{"ops@example.com"},
        },
    }

    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/batch-configurations", bytes.NewReader(body))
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
curl -sS -X POST "https://api.verifik.co/v2/batch-configurations" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Colombia KYC Workflow",
    "description": "Validate citizen ID and run background checks",
    "country": "CO",
    "inputFormat": "csv",
    "outputFormat": "csv",
    "mergeStrategy": "sequential",
    "steps": [
      {
        "appFeature": "65f0a1b2c3d4e5f607182901",
        "sequence": 1,
        "enabled": true,
        "parameterDefaults": {
          "documentType": "CC"
        },
        "maxRetries": 3,
        "retryDelayBaseSeconds": 4,
        "timeoutSeconds": 30
      }
    ],
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": ["ops@example.com"]
    }
  }'
```

### 响应示例

#### 200

```json
{
    "data": {
        "_id": "67d1c100e4f5a60718293c01",
        "name": "Colombia KYC Workflow",
        "description": "Validate citizen ID and run background checks",
        "country": "CO",
        "executor": "browser",
        "inputFormat": "csv",
        "outputFormat": "csv",
        "mergeStrategy": "sequential",
        "steps": [
            {
                "_id": "67d1c100e4f5a60718293c02",
                "appFeature": "65f0a1b2c3d4e5f607182901",
                "sequence": 1,
                "enabled": true,
                "parameterDefaults": {
                    "documentType": "CC"
                },
                "inputFieldMapping": {},
                "outputFieldsToKeep": [],
                "maxRetries": 3,
                "retryDelayBaseSeconds": 4,
                "timeoutSeconds": 30
            }
        ],
        "notification": {
            "webhookUrl": "https://example.com/webhooks/smart-reports",
            "emailOnCompletion": ["ops@example.com"]
        },
        "isActive": true,
        "createdAt": "2026-10-15T15:00:00.000Z",
        "updatedAt": "2026-10-15T15:00:00.000Z"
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
    "message": "Access forbidden",
    "code": "Forbidden"
}
```

#### 422

```json
{
    "message": "BatchConfiguration validation failed: name: Path `name` is required.",
    "code": "UnprocessableEntity"
}
```

### 注意事项

- 成功时返回 HTTP **`200`**（而非 `201`），并在 `data` 中包含已创建的文档。
- 此接口没有 Joi 中间件；Mongoose 模式校验会强制检查必填字段和数值约束，校验失败时返回 `422 UnprocessableEntity`。
- 当 `executor` 为 `"featureRunner"`（默认值）时，服务器会在配置文档上持久化保存 `"browser"`，而无头运行器仍会继续通过 `FeatureRunner` 执行。
- 设置 `notification.webhookUrl` 会自动为你的客户账户创建或同步一个启用状态的 Verifik Webhook。
- 接下来，请调用[获取配置输入模式](/verifik-zh/smart-reports/retrieve-configuration-input-schema)，在运行报告前查看派生字段和 `exampleInput`。

### 相关文档

- [列出批处理配置](/verifik-zh/smart-reports/list-batch-configurations)
- [获取配置输入模式](/verifik-zh/smart-reports/retrieve-configuration-input-schema)
- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
