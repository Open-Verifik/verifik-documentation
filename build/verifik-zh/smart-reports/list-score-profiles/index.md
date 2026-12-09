# 列出评分配置

> 列出可用于 Smart Report 模板与预览的核验评分配置

> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/list-score-profiles/
列出所有受支持的核验评分配置，它们可绑定到 Smart Report 模板（`reportTheme.scoreProfile`）或传入 [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html)（`scoreProfile`）。

在无头配置界面与 AI 智能体工作流中，建议在启用评分前先查询此端点，以便你的应用动态校验 `scoreProfile` 标识符，避免在 HTML 预览或报告渲染期间触发 `409`（`unknown_score_profile`）错误。可用配置覆盖司机、身份、企业、车队、车辆、信贷、医疗及生物特征识别工作流：

- `cabify_driver`
- `kyc`
- `kyb`
- `fleet`
- `vehicle_purchase`
- `identity_lookup`
- `background_check`
- `lending`
- `healthcare_professional`
- `biometrics`

### 端点

```
GET https://api.verifik.co/v2/smart-report-templates/score-profiles
```

Smart-Agent 代理（`https://ai.verifik.co`）暴露了完全相同的 `/v2/...` 路径，并同样要求携带你自己的 `Authorization: Bearer ` 请求头。

### 请求头

| 名称 | 值 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer ` |

### 参数

无需查询参数或路径参数。

### 请求示例

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const res = await fetch(
    "https://api.verifik.co/v2/smart-report-templates/score-profiles",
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
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/score-profiles");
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

url = "https://api.verifik.co/v2/smart-report-templates/score-profiles"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.get(url, headers=headers)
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
	req, _ := http.NewRequest("GET", "https://api.verifik.co/v2/smart-report-templates/score-profiles", nil)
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
curl -X GET "https://api.verifik.co/v2/smart-report-templates/score-profiles" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### 响应示例

#### 200

```json
{
  "data": [
    { "id": "cabify_driver", "name": "Cabify Driver" },
    { "id": "kyc", "name": "KYC" },
    { "id": "kyb", "name": "KYB" },
    { "id": "fleet", "name": "Fleet" },
    { "id": "vehicle_purchase", "name": "Vehicle Purchase" },
    { "id": "identity_lookup", "name": "Identity Lookup" },
    { "id": "background_check", "name": "Background Check" },
    { "id": "lending", "name": "Lending" },
    { "id": "healthcare_professional", "name": "Healthcare Professional" },
    { "id": "biometrics", "name": "Biometrics" }
  ]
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

- 在创建或更新模板时将返回的 `id` 值用于 `reportTheme.scoreProfile`，或在调用 [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html) 时将其作为 `scoreProfile` 传入。
- 向 `POST /v2/smart-report-templates/preview-html` 发送未识别的 `scoreProfile` 会返回 `409`（`unknown_score_profile`）。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [预览模板 HTML](/verifik-zh/smart-reports/preview-template-html)
- [列出主题起步模板](/verifik-zh/smart-reports/list-theme-starters)
- [创建报告模板](/verifik-zh/smart-reports/create-a-report-template)
