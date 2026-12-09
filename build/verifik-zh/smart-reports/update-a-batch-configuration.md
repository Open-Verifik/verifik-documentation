# 更新批处理配置

> 更新批处理配置的工作流步骤、格式、通知、模板关联或启用状态

> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/update-a-batch-configuration/
更新你客户账户下已有的 `BatchConfiguration`。只需发送需要修改的字段；省略的字段将保留其当前值。

如果请求中包含 `steps`，服务器会将缺失的 `sequence` 值标准化为 `index + 1`，并将 `retryDelayBaseSeconds` 限制为 `>= 1`、`timeoutSeconds` 限制为 `>= 5`。更新 `notification` 会自动同步关联的 Verifik Webhook，修改 `executor` 则会将新的执行器传播至非终态的子批次。更新配置不会执行查询，也不会消耗积分。

### 接口

```
PUT https://api.verifik.co/v2/batch-configurations/{id}
```

也可以通过 Smart-Agent 代理 `https://ai.verifik.co/v2/batch-configurations/{id}` 访问，并使用你自己的客户专属 `Authorization: Bearer ` 请求头。共享 x402 执行会被拒绝并返回 `403 Forbidden`。

### 请求头

| 名称 | 值 |
| ---- | -- |
| Content-Type | `application/json` |
| Authorization | `Bearer ` |

令牌必须是**客户 JWT**。缺少凭证或凭证无效将返回 `401 Unauthorized`。

### 参数

| 名称 | 类型 | 必填 | 描述 |
| ---- | ---- | ---- | ---- |
| `id` | string | 是 | 要更新的 `BatchConfiguration` ObjectId。 |

### 请求体

所有请求体字段均为可选，仅需传入需要更新的属性。

| 名称 | 类型 | 必填 | 描述 |
| ---- | ---- | ---- | ---- |
| `name` | string | 否 | 配置的显示名称。去除首尾空格，最多 `150` 个字符。 |
| `description` | string | 否 | 可选的工作流摘要说明。最多 `800` 个字符。 |
| `country` | string | 否 | 国家范围。服务器会自动去除首尾空格并转为大写。 |
| `steps` | object[] | 否 | 替换整个有序步骤数组。缺失的 `sequence` 默认设为 `index + 1`；`retryDelayBaseSeconds` 限制为 `>= 1`，`timeoutSeconds` 限制为 `>= 5`。 |
| `inputFormat` | string | 否 | 默认输入格式：`csv`、`jsonl` 或 `xlsx`。 |
| `outputFormat` | string | 否 | 默认输出格式：`csv`、`jsonl` 或 `xlsx`。 |
| `mergeStrategy` | string | 否 | 步骤执行策略：`sequential`、`parallel-independent` 或 `parallel-with-fallback`。 |
| `notification` | object | 否 | 完成通知设置（`webhookUrl` 和 `emailOnCompletion`）。设置 `webhookUrl` 时会自动同步创建一个启用状态的 Verifik Webhook。 |
| `scheduleExpression` | string | 否 | 用于自动运行的定时调度表达式。 |
| `preferredReportTemplate` | string | 否 | 关联到此配置的 `SmartReportTemplate` ObjectId。 |
| `visitaFlow` | object | 否 | 定义步骤链的可视化节点图（`{{results.N.field}}` 表达式会从派生输入模式的手动输入字段中排除）。 |
| `isActive` | boolean | 否 | 配置是否处于启用状态。 |
| `executor` | string | 否 | 执行目标：`queue`、`featureRunner` 或 `browser`（`featureRunner` 会持久化保存为 `browser`）。变更时会同步更新非终态的子批次。 |

### 请求示例

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const id = "67d1b4a0e4f5a60718293b12";
    const res = await fetch(`https://api.verifik.co/v2/batch-configurations/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
        },
        body: JSON.stringify({
            name: "Colombia KYC Workflow (Updated)",
            mergeStrategy: "parallel-independent",
            notification: {
                webhookUrl: "https://example.com/webhooks/smart-reports",
                emailOnCompletion: ["compliance@example.com"]
            },
            isActive: true
        }),
    });
    console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$id = "67d1b4a0e4f5a60718293b12";
$ch = curl_init("https://api.verifik.co/v2/batch-configurations/" . $id);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "PUT");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT")
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "name" => "Colombia KYC Workflow (Updated)",
    "mergeStrategy" => "parallel-independent",
    "notification" => [
        "webhookUrl" => "https://example.com/webhooks/smart-reports",
        "emailOnCompletion" => ["compliance@example.com"]
    ],
    "isActive" => true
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

config_id = "67d1b4a0e4f5a60718293b12"
url = f"https://api.verifik.co/v2/batch-configurations/{config_id}"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "name": "Colombia KYC Workflow (Updated)",
    "mergeStrategy": "parallel-independent",
    "notification": {
        "webhookUrl": "https://example.com/webhooks/smart-reports",
        "emailOnCompletion": ["compliance@example.com"],
    },
    "isActive": True,
}

r = requests.put(url, json=payload, headers=headers)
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
    id := "67d1b4a0e4f5a60718293b12"
    payload := map[string]interface{}{
        "name":          "Colombia KYC Workflow (Updated)",
        "mergeStrategy": "parallel-independent",
        "notification": map[string]interface{}{
            "webhookUrl":        "https://example.com/webhooks/smart-reports",
            "emailOnCompletion": []string{"compliance@example.com"},
        },
        "isActive": true,
    }

    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("PUT", "https://api.verifik.co/v2/batch-configurations/"+id, bytes.NewReader(body))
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
curl -sS -X PUT "https://api.verifik.co/v2/batch-configurations/67d1b4a0e4f5a60718293b12" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "name": "Colombia KYC Workflow (Updated)",
    "mergeStrategy": "parallel-independent",
    "notification": {
      "webhookUrl": "https://example.com/webhooks/smart-reports",
      "emailOnCompletion": ["compliance@example.com"]
    },
    "isActive": true
  }'
```

### 响应示例

#### 200

```json
{
    "data": {
        "_id": "67d1b4a0e4f5a60718293b12",
        "name": "Colombia KYC Workflow (Updated)",
        "description": "Core Colombian identity and registry verification for citizens.",
        "country": "CO",
        "executor": "browser",
        "inputFormat": "csv",
        "outputFormat": "csv",
        "mergeStrategy": "parallel-independent",
        "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
        "notification": {
            "webhookUrl": "https://example.com/webhooks/smart-reports",
            "emailOnCompletion": ["compliance@example.com"]
        },
        "isActive": true,
        "steps": [
            {
                "_id": "67d1b4a0e4f5a60718293b13",
                "appFeature": {
                    "_id": "65f0a1b2c3d4e5f607182901",
                    "name": "Colombian Cédula Validation",
                    "code": "co-cedula",
                    "url": "/v2/co/cedula",
                    "method": "GET",
                    "price": 0.05,
                    "smartCheckPrice": 0.05,
                    "country": "Colombia"
                },
                "sequence": 1,
                "enabled": true,
                "parameterDefaults": {},
                "queryMode": "byDocument",
                "inputFieldMapping": {},
                "outputFieldsToKeep": [],
                "maxRetries": 3,
                "retryDelayBaseSeconds": 4,
                "timeoutSeconds": 30
            }
        ],
        "createdAt": "2026-10-15T14:20:00.000Z",
        "updatedAt": "2026-10-15T15:45:00.000Z"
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

#### 404

```json
{
    "message": "not_found",
    "code": "NotFound"
}
```

#### 422

```json
{
    "message": "BatchConfiguration validation failed: mergeStrategy: `invalid` is not a valid enum value for path `mergeStrategy`.",
    "code": "UnprocessableEntity"
}
```

### 注意事项

- 发送 `steps` 会替换配置上的整个 `steps` 数组，而不会就地局部修补单个步骤。
- `steps` 中缺失的 `sequence` 值会被标准化为 `index + 1`，`retryDelayBaseSeconds` 会限制为 `>= 1`，`timeoutSeconds` 会限制为 `>= 5`。
- 更改 `executor` 会同步更新属于此配置的任何非终态子批次。
- ID 不存在或跨客户时返回 `404`（`not_found`），而 Mongoose 模式校验错误则返回 `422`（`UnprocessableEntity`）。

### 相关文档

- [查询批处理配置](/verifik-zh/smart-reports/retrieve-a-batch-configuration)
- [获取配置输入模式](/verifik-zh/smart-reports/retrieve-configuration-input-schema)
- [删除批处理配置](/verifik-zh/smart-reports/delete-a-batch-configuration)
- [SmartReports 概述](/verifik-zh/smart-reports)
- [Headless API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhook](/verifik-zh/resources/smart-reports-webhooks)
- [运行 Smart Report](/verifik-zh/smart-reports/run-a-smart-report)
