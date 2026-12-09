# Smart Batch 시작

> 계정 권한을 검증하고 draft, pending 또는 cancelled 상태의 Smart Batch를 처리 중 상태로 전환합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/start-a-smart-batch/
기존 `SmartBatch`의 실행을 시작합니다. 배치는 현재 `"draft"`, `"pending"` 또는 `"cancelled"` 상태여야 하며, 그 외의 상태에서는 `400 BadRequest` (`batch_not_in_startable_state`)로 실패합니다.

시작하기 전에 서버는 연결된 `BatchConfiguration`의 모든 활성화된 단계가 클라이언트 계정에 부여되어 있는지 검증하고(누락된 기능이 있으면 `409 endpoints_not_in_account`), `status: "processing"` 및 `startedAt`을 설정한 뒤 업데이트된 `SmartBatch`를 반환합니다.

### 엔드포인트

```text
POST https://api.verifik.co/v2/smart-batches/{id}/start
```

클라이언트별 `Authorization: Bearer `를 사용하여 Smart-Agent 프록시(`https://ai.verifik.co/v2/smart-batches/{id}/start`)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 `403 Forbidden`으로 차단됩니다.

### 헤더

| 이름 | 값 | 설명 |
| ---- | -- | ---- |
| `Content-Type` | `application/json` | 요청 페이로드 형식. |
| `Authorization` | `Bearer ` | 클라이언트 범위 JWT (`authUser.clientId`). |

### 매개변수

| 이름 | 타입 | 필수 | 설명 |
| ---- | ---- | ---- | ---- |
| `id` | string | 예 | 시작할 `SmartBatch` ObjectId. |

### 요청

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const batchId = "6801a2b3c4d5e6f7a8b9c0d3";

  const { data } = await axios.post(
    `https://api.verifik.co/v2/smart-batches/${batchId}/start`,
    {},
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

$ch = curl_init("https://api.verifik.co/v2/smart-batches/" . $batchId . "/start");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, "{}");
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
url = f"https://api.verifik.co/v2/smart-batches/{batch_id}/start"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}

response = requests.post(url, json={}, headers=headers)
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

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-batches/"+batchID+"/start", bytes.NewReader([]byte("{}")))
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
curl -X POST "https://api.verifik.co/v2/smart-batches/6801a2b3c4d5e6f7a8b9c0d3/start" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT"
```

### 응답

#### 200 OK

```json
{
  "data": {
    "_id": "6801a2b3c4d5e6f7a8b9c0d3",
    "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Onboarding — November",
    "status": "processing",
    "executor": "queue",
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
        "errors": []
      }
    ],
    "totalRows": 1,
    "completedRows": 0,
    "failedRows": 0,
    "partialRows": 0,
    "startedAt": "2026-11-24T20:10:00.000Z",
    "createdAt": "2026-11-24T20:00:00.000Z",
    "updatedAt": "2026-11-24T20:10:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "batch_not_in_startable_state",
  "code": "BadRequest"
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

#### 409 (권한 누락)

```json
{
  "message": "endpoints_not_in_account co-cedula",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"id\" is required",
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

### 참고

- `"draft"`, `"pending"` 또는 `"cancelled"` 상태의 배치만 시작할 수 있습니다. 일시 중지된 배치는 [Smart Batch 재개](/verifik-ko/smart-reports/resume-a-smart-batch)를 사용해야 합니다.
- `"cancelled"` 배치를 다시 시작하면 `completedAt`이 지워지고 `"processing"` 상태였던 행이 `"pending"`으로 재설정됩니다.
- [Smart Batch 비용 추정](/verifik-ko/smart-reports/estimate-smart-batch-cost)을 사용하여 예상 크레딧 요금을 미리 확인하고 [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)로 실행을 모니터링하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [Smart Batch 비용 추정](/verifik-ko/smart-reports/estimate-smart-batch-cost)
- [Smart Batch 진행률 조회](/verifik-ko/smart-reports/get-smart-batch-progress)
