# 列出模拟响应

> 列出已配备沙盒模拟响应的目录端点，用于 Smart Report 模板设计

> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/list-simulated-responses/
列出在模板设计清单中已预置沙盒模拟响应的 Verifik 目录端点。可通过 `country` 或搜索关键词（`q`）进行筛选，以发现端点 `code` 标识符与预期的 `inputs`。

在无头报告构建器与 AI 智能体流水线中，可使用此目录发现端点选择贴近真实的模拟数据集，无需执行会产生费用的实时查询或处理生产环境个人身份信息（PII）。将返回的任意 `code` 传入 [获取模拟响应](/verifik-zh/smart-reports/retrieve-simulated-response)，即可获取用于 [探测示例数据](/verifik-zh/smart-reports/introspect-sample-data)、[生成模板布局](/verifik-zh/smart-reports/generate-template-layout) 或 [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html) 的示例负载。

### 端点

```
GET https://api.verifik.co/v2/smart-report-templates/simulated-responses
```

Smart-Agent 代理（`https://ai.verifik.co`）暴露了完全相同的 `/v2/...` 路径，并同样要求携带你自己的 `Authorization: Bearer ` 请求头。

### 请求头

| 名称 | 值 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer ` |

### 参数

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `country` | string | 否 | 按国家筛选模拟端点。 |
| `q` | string | 否 | 用于按名称、代码或元数据筛选端点的搜索字符串。 |

### 请求示例

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const params = new URLSearchParams({
    country: "Colombia",
    q: "cedula",
  });

  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/simulated-responses?${params.toString()}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(await res.json());
}

run();
```

#### PHP

```php
<?php
$query = http_build_query([
    "country" => "Colombia",
    "q" => "cedula",
]);

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/simulated-responses?" . $query);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-report-templates/simulated-responses"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "country": "Colombia",
    "q": "cedula",
}

r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	url := "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula"
	req, _ := http.NewRequest("GET", url, nil)
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/smart-report-templates/simulated-responses?country=Colombia&q=cedula" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### 响应示例

#### 200

```json
{
  "data": {
    "source": "sandbox-endpoint-inventory",
    "total": 1,
    "endpoints": [
      {
        "code": "co_cedula",
        "name": "Colombia National ID Verification",
        "country": "Colombia",
        "category": "citizen",
        "method": "GET",
        "url": "https://api.verifik.co/v2/co/cedula",
        "inputs": ["documentType", "documentNumber"],
        "hasExample": true
      }
    ]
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

### 注意事项

- 查询模拟响应不会执行实时目录查询，也不会消耗积分。
- 将每个条目的 `code` 与 [获取模拟响应](/verifik-zh/smart-reports/retrieve-simulated-response) 配合使用，即可获取完整的 `dataSample` 与 `emptySample` 负载。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [获取模拟响应](/verifik-zh/smart-reports/retrieve-simulated-response)
- [探测示例数据](/verifik-zh/smart-reports/introspect-sample-data)
- [生成模板布局](/verifik-zh/smart-reports/generate-template-layout)
