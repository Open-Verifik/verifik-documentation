# 배치 구성 삭제

> 클라이언트 계정이 소유한 배치 구성을 삭제하고 삭제된 문서를 반환받습니다

> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/delete-a-batch-configuration/
클라이언트 계정이 소유한 `BatchConfiguration`을 삭제합니다. 이 엔드포인트는 구성 문서를 제거하고 `data`에 삭제된 문서를 반환합니다.

`{id}`가 존재하지 않거나 다른 클라이언트 계정에 속한 경우 엔드포인트는 `404` (`not_found`)를 반환합니다. 구성을 삭제해도 조회가 실행되지 않으며 크레딧이 소비되지 않습니다.

### 엔드포인트

```
DELETE https://api.verifik.co/v2/batch-configurations/{id}
```

클라이언트별 `Authorization: Bearer ` 헤더를 사용하여 Smart-Agent 프록시(`https://ai.verifik.co/v2/batch-configurations/{id}`)에서도 호출할 수 있습니다. 공유 x402 실행은 `403 Forbidden`으로 차단됩니다.

### 헤더

| 이름 | 값 |
| ---- | -- |
| Content-Type | `application/json` |
| Authorization | `Bearer ` |

토큰은 **클라이언트 JWT**여야 합니다. 자격 증명이 누락되었거나 유효하지 않으면 `401 Unauthorized`가 반환됩니다.

### 매개변수

| 이름 | 타입 | 필수 | 설명 |
| ---- | ---- | ---- | ---- |
| `id` | string | 예 | 삭제할 `BatchConfiguration` ObjectId. |

### 요청

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const id = "67d1b4a0e4f5a60718293b12";
    const res = await fetch(`https://api.verifik.co/v2/batch-configurations/${id}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
        },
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, "DELETE");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT")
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

config_id = "67d1b4a0e4f5a60718293b12"
url = f"https://api.verifik.co/v2/batch-configurations/{config_id}"
headers = {
    "Content-Type": "application/json",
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
    id := "67d1b4a0e4f5a60718293b12"
    req, _ := http.NewRequest("DELETE", "https://api.verifik.co/v2/batch-configurations/"+id, nil)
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
curl -sS -X DELETE "https://api.verifik.co/v2/batch-configurations/67d1b4a0e4f5a60718293b12" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### 응답

#### 200

```json
{
    "data": {
        "_id": "67d1b4a0e4f5a60718293b12",
        "name": "Colombia Citizen Essential",
        "description": "Core Colombian identity and registry verification for citizens.",
        "country": "CO",
        "executor": "browser",
        "inputFormat": "csv",
        "outputFormat": "csv",
        "mergeStrategy": "sequential",
        "preferredReportTemplate": "67d1b4a1e4f5a60718293b15",
        "isActive": true,
        "steps": [
            {
                "_id": "67d1b4a0e4f5a60718293b13",
                "appFeature": "65f0a1b2c3d4e5f607182901",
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
        "updatedAt": "2026-10-15T14:20:00.000Z"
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

### 참고

- 구성을 삭제하면 삭제된 문서가 `data`에 반환됩니다. 이후 동일한 `{id}`를 사용하는 `GET`, `PUT` 또는 `DELETE` 요청에서는 더 이상 해당 레코드를 찾을 수 없습니다(`GET`은 `data: null`을 반환하고 `GET /input-schema`, `PUT`, `DELETE`는 `404` `not_found`를 반환).
- 구성을 삭제해도 크레딧이 소비되지 않습니다.

### 관련

- [배치 구성 목록](/verifik-ko/smart-reports/list-batch-configurations)
- [배치 구성 생성](/verifik-ko/smart-reports/create-a-batch-configuration)
- [배치 구성 조회](/verifik-ko/smart-reports/retrieve-a-batch-configuration)
- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
