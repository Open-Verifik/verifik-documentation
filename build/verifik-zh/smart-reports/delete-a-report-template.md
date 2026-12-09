# 删除报告模板

> 删除属于你客户账户的自定义 Smart Report 模板

> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/delete-a-report-template/
删除归属于已认证客户的自定义 Smart Report 模板。被删除的模板文档会在 `{ "data": ... }` 中返回。

在无头工作流与自动化测试流水线中，可使用此端点清理临时模板或下线已弃用的报告设计。内置的 `"System"` 模板不可删除，将返回 `403`（`system_template_readonly`）。删除模板不会消耗积分，也不会移除此前已生成的 `SmartBatch` 报告。

### 端点

```
DELETE https://api.verifik.co/v2/smart-report-templates/{id}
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
| `id` | string | 是 | Smart Report 模板 ObjectId。 |

### 请求示例

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
  const id = "67c1f94b2d8a1c0012a4b301";
  const res = await fetch(
    `https://api.verifik.co/v2/smart-report-templates/${id}`,
    {
      method: "DELETE",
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
$id = "67c1f94b2d8a1c0012a4b301";
$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/" . $id);
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "DELETE");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

echo curl_exec($ch);
curl_close($ch);
```

#### Python

```python
import os
import requests

template_id = "67c1f94b2d8a1c0012a4b301"
url = f"https://api.verifik.co/v2/smart-report-templates/{template_id}"
headers = {
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

r = requests.delete(url, headers=headers)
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
	id := "67c1f94b2d8a1c0012a4b301"
	req, _ := http.NewRequest("DELETE", "https://api.verifik.co/v2/smart-report-templates/"+id, nil)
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
curl -X DELETE "https://api.verifik.co/v2/smart-report-templates/67c1f94b2d8a1c0012a4b301" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### 响应示例

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "country": "CO",
    "category": "citizen",
    "isActive": true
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
  "message": "system_template_readonly",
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
  "message": "\"id\" must be a valid ObjectId",
  "code": "MissingParameter"
}
```

### 注意事项

- 内置 `"System"` 模板不可删除（返回 `403` `system_template_readonly`）。
- 删除后，后续针对同一 `{id}` 发起的 `GET`、`PUT` 或 `DELETE` 请求将分别返回 `{ "data": null }`（`GET`）或 `404` `not_found`（`PUT`/`DELETE`）。

### 相关页面

- [SmartReports 概览](/verifik-zh/smart-reports)
- [无头 API 指南](/verifik-zh/smart-reports/headless-api-guide)
- [MCP 与 AI 智能体](/verifik-zh/smart-reports/mcp-and-ai-agents)
- [SmartReports Webhooks](/verifik-zh/resources/smart-reports-webhooks)
- [列出报告模板](/verifik-zh/smart-reports/list-report-templates)
- [创建报告模板](/verifik-zh/smart-reports/create-a-report-template)
- [获取报告模板](/verifik-zh/smart-reports/retrieve-a-report-template)
