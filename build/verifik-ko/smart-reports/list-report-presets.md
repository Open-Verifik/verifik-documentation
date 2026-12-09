# 보고서 프리셋 목록

> 계정 사용 가능 여부, 워크플로우 단계 및 확인된 입력 스키마와 함께 선별된 시스템 Smart Report 프리셋 목록을 조회합니다

> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/list-report-presets/
계정에서 사용할 수 있는 선별된 시스템 Smart Report 프리셋 목록을 조회합니다. 각 프리셋에는 `systemKey`, 메타데이터(`country`, `category`, `tier`), 계정 사용 가능 여부(`available`), 순서가 지정된 `presetSteps`, 그리고 헤드리스 실행이나 AI 에이전트에서 바로 사용할 수 있는 `exampleInput`이 포함된 확인된 `inputSchema`가 들어 있습니다.

확인된 `inputSchema`는 내부 실행 매개변수와 연결된 `visitaFlow` 종속성을 통해 이미 공급되는 단계 입력을 자동으로 제외하여, 호출자가 제공해야 하는 필드만 남깁니다. 프리셋 목록 조회는 읽기 전용 탐색 호출이며 크레딧을 소비하지 않습니다. 이 엔드포인트는 `smart_report_list_presets` MCP 도구로도 노출됩니다.

### 엔드포인트

```
GET https://api.verifik.co/v2/smart-batch-presets
```

클라이언트별 `Authorization: Bearer ` 헤더를 사용하여 Smart-Agent 프록시(`https://ai.verifik.co/v2/smart-batch-presets`)에서도 호출할 수 있습니다. 공유 x402 실행은 이 경로에서 `403 Forbidden`으로 차단됩니다.

### 헤더

| 이름 | 값 |
| ---- | -- |
| Content-Type | `application/json` |
| Authorization | `Bearer ` |

토큰은 **클라이언트 JWT**여야 합니다. 자격 증명이 누락되었거나 유효하지 않으면 `401 Unauthorized`가 반환됩니다.

### 매개변수

모든 쿼리 매개변수는 선택 사항입니다. 조합하여 관할 지역, 엔터티 카테고리, 티어 또는 키워드로 프리셋을 필터링할 수 있습니다.

| 이름 | 타입 | 필수 | 설명 |
| ---- | ---- | ---- | ---- |
| `country` | string | 아니요 | 국가 코드 필터. 서버에서 공백을 제거하고 대문자로 변환합니다(예: `CO`). |
| `category` | string | 아니요 | 프리셋 카테고리 필터. 허용 값: `citizen`, `company`, `vehicle`. |
| `tier` | string | 아니요 | 프리셋 깊이 필터. 허용 값: `essential` 또는 `comprehensive`. |
| `search` | string | 아니요 | `name`, `description`, `systemKey` 전반에 대한 대소문자 구분 없는 정규식 일치 검색. |
| `text` | string | 아니요 | `search`의 별칭. |

### 요청

#### Node.js

```javascript
const fetch = require("node-fetch");

async function run() {
    const params = new URLSearchParams({
        country: "CO",
        category: "citizen",
        tier: "essential",
    });

    const res = await fetch(`https://api.verifik.co/v2/smart-batch-presets?${params.toString()}`, {
        method: "GET",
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
$query = http_build_query([
    "country" => "CO",
    "category" => "citizen",
    "tier" => "essential"
]);

$ch = curl_init("https://api.verifik.co/v2/smart-batch-presets?" . $query);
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

url = "https://api.verifik.co/v2/smart-batch-presets"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
params = {
    "country": "CO",
    "category": "citizen",
    "tier": "essential",
}

r = requests.get(url, params=params, headers=headers)
print(r.json())
```

#### Go

```go
package main

import (
    "encoding/json"
    "fmt"
    "net/http"
    "net/url"
    "os"
)

func main() {
    u, _ := url.Parse("https://api.verifik.co/v2/smart-batch-presets")
    q := u.Query()
    q.Set("country", "CO")
    q.Set("category", "citizen")
    q.Set("tier", "essential")
    u.RawQuery = q.Encode()

    req, _ := http.NewRequest("GET", u.String(), nil)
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
curl -sS "https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen&tier=essential" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### 응답

#### 200

```json
{
    "data": [
        {
            "templateId": "67d1b2c3e4f5a60718293a01",
            "systemKey": "co.citizen.essential",
            "name": "Colombia Citizen Essential",
            "description": "Core Colombian identity and registry verification for citizens.",
            "country": "CO",
            "category": "citizen",
            "tier": "essential",
            "stepCount": 2,
            "available": true,
            "presetSteps": [
                {
                    "sequence": 1,
                    "appFeatureCode": "co-cedula",
                    "queryMode": "byDocument",
                    "featureName": "Colombian Cédula Validation"
                },
                {
                    "sequence": 2,
                    "appFeatureCode": "co-procuraduria",
                    "queryMode": "byDocument",
                    "featureName": "Colombian Procuraduría Check"
                }
            ],
            "inputSchema": {
                "stepCount": 2,
                "estimatedCreditsPerRow": 0.15,
                "requiredFields": [
                    {
                        "field": "documentType",
                        "apiField": "documentType",
                        "type": "string",
                        "required": true,
                        "enum": ["CC", "CE"]
                    },
                    {
                        "field": "documentNumber",
                        "apiField": "documentNumber",
                        "type": "string",
                        "required": true
                    }
                ],
                "optionalFields": [],
                "jsonSchema": {
                    "type": "object",
                    "properties": {
                        "documentType": {
                            "type": "string",
                            "enum": ["CC", "CE"]
                        },
                        "documentNumber": {
                            "type": "string"
                        }
                    },
                    "required": ["documentType", "documentNumber"]
                },
                "exampleInput": {
                    "documentType": "CC",
                    "documentNumber": "123456789"
                }
            }
        }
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

#### 403

```json
{
    "message": "Access forbidden",
    "code": "Forbidden"
}
```

### 참고

- `country`는 필터링 전에 공백이 제거되고 대문자로 변환됩니다(예: `co`는 `CO`와 일치).
- `search`와 `text`는 `name`, `description`, `systemKey`에 대해 동일한 대소문자 구분 없는 정규식 일치를 실행합니다.
- `inputSchema.estimatedCreditsPerRow`는 프리셋의 활성화된 단계 전반에 걸친 행당 예상 크레딧 비용을 추정합니다.
- `available`이 `true`이면 `presetSteps`의 모든 기능이 현재 환경에서 활성화되어 있으며 [보고서 프리셋 복제](/verifik-ko/smart-reports/clone-a-report-preset)로 바로 복제할 수 있습니다.
- AI 에이전트 연동의 경우 이 엔드포인트는 `smart_report_list_presets` MCP 도구에 해당합니다.

### 관련

- [보고서 프리셋 복제](/verifik-ko/smart-reports/clone-a-report-preset)
- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
