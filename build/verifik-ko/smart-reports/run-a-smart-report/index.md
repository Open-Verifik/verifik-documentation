# Smart Report 실행

> 단일 헤드리스 API 호출로 검증 단계 실행, SmartBatch 및 SmartReport 생성, 선택적 점수 계산, PDF/HTML 렌더링, 이메일 전송 및 웹훅 발송을 모두 처리합니다.

> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/run-a-smart-report/
단일 요청으로 전체 검증 및 리포트 파이프라인을 실행합니다. `POST /v2/smart-reports/run`은 리포트를 위한 기본 **올인원 헤드리스 실행 엔드포인트**입니다. 프리셋(`systemKey`) 또는 기존 `BatchConfiguration`(`batchConfigurationId`)을 해석하고, 구성의 입력 스키마에 따라 입력값을 검증하며, 계정 기능 권한을 확인한 뒤 `FeatureRunner`에서 모든 검증 단계를 실행하고, `SmartBatch`(`headlessRun: true`)와 `SmartReport`를 모두 생성하며, 선택적으로 `verificationScore` 계산, PDF/HTML 출력 렌더링, 이메일 전송 및 웹훅 발송을 수행합니다.

소규모 실행(최대 5행)의 경우 기본값으로 동기 실행(`mode: "sync"`)되며, 90초 동기 시간 창 내에 완료되면 `200 OK`를 반환합니다. 더 큰 배치이거나 90초 동기 제한 시간을 초과하는 실행은 자동으로 비동기 실행으로 전환되어 폴링 및 다운로드 URL과 함께 `202 Accepted`를 반환합니다.

### 엔드포인트

```
POST https://api.verifik.co/v2/smart-reports/run
```

이 엔드포인트는 본인의 클라이언트별 `Authorization: Bearer ` 헤더로 인증할 경우 Smart-Agent 프록시(`https://ai.verifik.co/v2/smart-reports/run`)를 통해서도 호출할 수 있습니다. 공유 x402 실행은 `403 Forbidden`으로 차단됩니다.

### 헤더

| 이름            | 값                     | 설명                                     |
| --------------- | ---------------------- | ---------------------------------------- |
| `Content-Type`  | `application/json`     | 요청 페이로드 형식.                      |
| `Authorization` | `Bearer ` | 클라이언트 범위 JWT (`authUser.clientId`). |

클라이언트 범위 JWT(`authUser.clientId`)가 필요합니다. `clientId`가 없는 토큰은 `409 Conflict`(`client_context_required`)를 반환합니다. 누락되었거나 유효하지 않은 JWT는 `401 Unauthorized`를 반환합니다.

### 요청 본문

| 이름                   | 타입               | 필수        | 설명 |
| ---------------------- | ------------------ | ----------- | ---- |
| `systemKey`            | string             | 조건부 필수 | 프리셋 식별자. 앞뒤 공백 제거, 최대 `120`자, 패턴 `/^[a-z0-9][a-z0-9._-]{1,118}$/i`. `systemKey` 또는 `batchConfigurationId` 중 최소 하나가 필요합니다. |
| `batchConfigurationId` | string             | 조건부 필수 | 기존 `BatchConfiguration` ObjectId. `systemKey` 또는 `batchConfigurationId` 중 최소 하나가 필요합니다. |
| `templateId`           | string             | 아니요      | 리포트 템플릿 ObjectId. 구성 또는 프리셋의 기본 템플릿을 재정의합니다. |
| `name`                 | string             | 아니요      | 생성된 리포트 및 배치의 사용자 지정 표시 이름. 최대 `150`자. |
| `inputs`               | object 또는 object[] | 조건부 필수 | 단일 입력 객체 또는 입력 객체 배열(`최소 1`, `최대 500`). `inputs` 또는 `rows` 중 최소 하나가 필요하며, 둘 다 전송하면 `inputs`가 우선합니다. |
| `rows`                 | object[]           | 조건부 필수 | 플랫 객체(`{ ... }`) 또는 구조화된 행 객체(`{ rowIndex, inputData }`) 형식의 `1`~`500`개 행 항목 배열. `inputs` 또는 `rows` 중 최소 하나가 필요합니다. |
| `mode`                 | string             | 아니요      | `"sync"` 또는 `"async"`. 행 수가 `<= 5`이면 기본값이 `"sync"`, `> 5`이면 `"async"`입니다. `> 5`행과 함께 `mode: "sync"`를 전달하면 `409 Conflict`(`sync_row_limit_exceeded`)가 반환됩니다. |
| `generatePdf`          | boolean            | 아니요      | 실행 중 PDF 렌더링 여부. 기본값 `true`. 참고: `emailTo`가 제공되면 `generatePdf`가 `false`여도 PDF가 렌더링됩니다. |
| `includePdfBase64`     | boolean            | 아니요      | `data.pdf.buffer`에 base64로 인코딩된 PDF 포함 여부. 기본값 `false`. |
| `pdfEngine`            | string             | 아니요      | PDF 렌더링 엔진: `"puppeteer"` 또는 `"pdfkit"`. 기본값은 템플릿 설정 또는 `"puppeteer"`입니다. |
| `score`                | boolean            | 아니요      | `verificationScore` 계산 및 첨부 여부. |
| `scoreProfile`         | string             | 아니요      | `score` 활성화 시 사용되는 점수 프로필 식별자. 최대 `64`자. |
| `rowIndex`             | integer            | 아니요      | PDF/HTML/점수 출력에 사용할 0부터 시작하는 행 인덱스(`>= 0`). 기본값 `0`. |
| `emailTo`              | string[]           | 아니요      | 리포트를 전달할 유효한 수신자 이메일 주소 배열(최대 `20`개). |
| `emailSubject`         | string             | 아니요      | 사용자 지정 이메일 제목. 최대 `250`자. |
| `emailLanguage`        | string             | 아니요      | 이메일 템플릿 언어: `"en"` 또는 `"es"`. 기본값 `"es"`. |
| `webhookUrl`           | string             | 아니요      | 리포트별 `http` 또는 `https` 웹훅 재정의 URL. 최대 `2048`자. |
| `externalRefId`        | string             | 아니요      | 호출자가 제공하는 상관관계 ID(최대 `200`자). 리포트 및 웹훅 페이로드에 그대로 포함됩니다. |
| `createdByChannel`     | string             | 아니요      | 발생 채널: `"portal"`, `"api"`, `"mcp"`, `"x402"` 또는 `"webhook"`. 기본값 `"api"`. |

#### 실행 동작 및 매개변수 규칙

- **대상 해석(`systemKey` vs `batchConfigurationId`)**: 프리셋 `systemKey` 또는 기존 `batchConfigurationId` 중 하나를 제공하세요. 알 수 없는 ID나 프리셋은 `404 Not Found`(`batch_configuration_not_found`, `preset_not_found` 또는 `template_not_found`)를 반환합니다. 단계가 없는 구성이나 프리셋은 `409 Conflict`(`preset_has_no_steps` 또는 `batch_configuration_has_no_steps`)를 반환합니다.
- **계정 기능 권한**: 실행 전, 해석된 프리셋 또는 배치 구성의 모든 단계를 클라이언트 계정의 활성 기능 권한과 대조 확인합니다. 권한이 없는 단계가 있으면 `409 Conflict`(`endpoints_not_in_account`)로 실패합니다.
- **동기 제한 시간 및 자동 폴백**: 동기 실행은 최대 `90000` ms(`SYNC_DEADLINE_MS = 90s`)까지 대기합니다. 90초 이내에 검증 또는 렌더링이 완료되지 않으면 API가 자동으로 `mode: "async"` 및 `pollUrl`과 함께 `202 Accepted`를 반환하므로, 연동 시스템에서 [Smart Report 조회](/verifik-ko/smart-reports/retrieve-a-smart-report)를 폴링하거나 웹훅을 기다릴 수 있습니다.
- **이메일 설정 시 PDF 생성 보장**: `emailTo`를 설정하면 명시적으로 `generatePdf: false`를 전달한 경우에도 전달을 위해 PDF가 생성됩니다.

### 요청

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const { data } = await axios.post(
    "https://api.verifik.co/v2/smart-reports/run",
    {
      systemKey: "example-preset",
      name: "Background Check - Applicant 42",
      inputs: {
        documentType: "CC",
        documentNumber: "1032386359",
      },
      mode: "sync",
      generatePdf: true,
      includePdfBase64: false,
      pdfEngine: "puppeteer",
      score: true,
      emailTo: ["compliance@example.com"],
      emailLanguage: "en",
      webhookUrl: "https://webhooks.example.com/verifik",
      externalRefId: "applicant-42",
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
$ch = curl_init("https://api.verifik.co/v2/smart-reports/run");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "systemKey" => "example-preset",
    "name" => "Background Check - Applicant 42",
    "inputs" => [
        "documentType" => "CC",
        "documentNumber" => "1032386359",
    ],
    "mode" => "sync",
    "generatePdf" => true,
    "includePdfBase64" => false,
    "pdfEngine" => "puppeteer",
    "score" => true,
    "emailTo" => ["compliance@example.com"],
    "emailLanguage" => "en",
    "webhookUrl" => "https://webhooks.example.com/verifik",
    "externalRefId" => "applicant-42",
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

url = "https://api.verifik.co/v2/smart-reports/run"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "systemKey": "example-preset",
    "name": "Background Check - Applicant 42",
    "inputs": {
        "documentType": "CC",
        "documentNumber": "1032386359",
    },
    "mode": "sync",
    "generatePdf": True,
    "includePdfBase64": False,
    "pdfEngine": "puppeteer",
    "score": True,
    "emailTo": ["compliance@example.com"],
    "emailLanguage": "en",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "externalRefId": "applicant-42",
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
		"systemKey": "example-preset",
		"name":      "Background Check - Applicant 42",
		"inputs": map[string]interface{}{
			"documentType":   "CC",
			"documentNumber": "1032386359",
		},
		"mode":             "sync",
		"generatePdf":      true,
		"includePdfBase64": false,
		"pdfEngine":        "puppeteer",
		"score":            true,
		"emailTo":          []string{"compliance@example.com"},
		"emailLanguage":    "en",
		"webhookUrl":       "https://webhooks.example.com/verifik",
		"externalRefId":    "applicant-42",
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-reports/run", bytes.NewReader(body))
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
curl -X POST "https://api.verifik.co/v2/smart-reports/run" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "systemKey": "example-preset",
    "name": "Background Check - Applicant 42",
    "inputs": {
      "documentType": "CC",
      "documentNumber": "1032386359"
    },
    "mode": "sync",
    "generatePdf": true,
    "includePdfBase64": false,
    "pdfEngine": "puppeteer",
    "score": true,
    "emailTo": ["compliance@example.com"],
    "emailLanguage": "en",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "externalRefId": "applicant-42"
  }'
```

### 응답

#### 200 OK (동기)

```json
{
  "data": {
    "mode": "sync",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "sent",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "rowIndex": 0,
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "completed",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 1,
      "completedRows": 1,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 2,
      "rows": [
        {
          "rowIndex": 0,
          "status": "completed",
          "inputData": {
            "documentType": "CC",
            "documentNumber": "1032386359"
          },
          "results": {},
          "errors": []
        }
      ]
    },
    "verificationScore": {},
    "pdf": {
      "size": 148320,
      "engine": "puppeteer",
      "generationDurationMs": 1840,
      "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
      "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
    },
    "email": {
      "success": true,
      "recipients": ["compliance@example.com"],
      "subject": "Verification Report",
      "messageId": "<message-id@example.com>"
    }
  }
}
```

#### 202 Accepted (비동기)

```json
{
  "data": {
    "mode": "async",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "externalRefId": "applicant-42",
      "createdByChannel": "api"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 10,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 0,
      "rows": []
    },
    "pollUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1",
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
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

#### 404

```json
{
  "message": "preset_not_found",
  "code": "preset_not_found"
}
```

#### 409

```json
{
  "message": "sync_row_limit_exceeded",
  "code": "sync_row_limit_exceeded"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

#### 500

```json
{
  "message": "InternalServerError",
  "code": "InternalServerError"
}
```

#### 오류 코드

| 상태 | 오류 코드 / 유형 | 원인 |
| ---- | ---------------- | ---- |
| `401` | `Unauthorized` | `Authorization` 헤더에 JWT가 누락되었거나 유효하지 않음. |
| `403` | `Forbidden` | 공유 x402 실행이 시도됨. 본인의 클라이언트별 JWT를 전달하세요. |
| `404` | `batch_configuration_not_found` | 지정한 `batchConfigurationId`가 클라이언트에 존재하지 않음. |
| `404` | `preset_not_found` | 지정한 `systemKey` 프리셋을 찾을 수 없음. |
| `404` | `template_not_found` | 지정한 `templateId` 또는 구성된 리포트 템플릿을 찾을 수 없음. |
| `409` | `MissingParameter` | 하나 이상의 요청 필드에서 Joi 스키마 검증 실패. |
| `409` | `client_context_required` | JWT에 유효한 `authUser.clientId`가 포함되지 않음. |
| `409` | `missing_inputs` | `inputs`와 `rows` 중 아무것도 제공되지 않음. |
| `409` | `max_rows_exceeded` | `500`개를 초과하는 행/입력이 전달됨. |
| `409` | `sync_row_limit_exceeded` | `5`행을 초과하는 요청에 `mode: "sync"`가 지정됨. |
| `409` | `missing_required_inputs` | 배치 구성 스키마에서 요구하는 하나 이상의 입력값이 누락됨. |
| `409` | `preset_has_no_steps` | 해석된 프리셋에 구성된 검증 단계가 없음. |
| `409` | `batch_configuration_has_no_steps` | 대상 `BatchConfiguration`에 구성된 검증 단계가 없음. |
| `409` | `endpoints_not_in_account` | 클라이언트 계정에 구성된 하나 이상의 단계에 대한 기능 권한이 없음. |
| `409` | `row_not_found` | 요청한 `rowIndex`가 배치에 존재하지 않음. |
| `409` | `unknown_score_profile` | 전달된 `scoreProfile`이 인식되지 않음. |
| `422` | `UnprocessableEntity` | Mongoose 유효성 검사 실패 또는 중복 키 충돌. |
| `500` | `InternalServerError` | 실행 또는 렌더링 중 예기치 않은 서버 오류 발생. |

### 웹훅 및 MCP 연동

- **웹훅**: `webhookUrl`이 제공되거나(또는 프리셋/`BatchConfiguration`에 구성된 경우) Verifik은 리포트 생성 시 `smart_batch_report_generated` 또는 `smart_batch_report_generation_failed`를 발송하고, `emailTo` 전송 실행 시 `smart_batch_report_sent` 또는 `smart_batch_report_delivery_failed`를 발송합니다. `externalRefId`는 리포트 문서와 웹훅 이벤트 모두에 그대로 포함됩니다. [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)을 참조하세요.
- **MCP 대응 도구**: MCP를 통해 연결된 AI 에이전트는 동일한 헤드리스 매개변수로 `smart_report_run` 도구를 호출할 수 있습니다. [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)를 참조하세요.

### 참고 사항

- `data.pdf`는 `generatePdf`가 `true`이거나(`emailTo`로 인해 PDF 렌더링이 트리거된 경우 포함)일 때만 포함되며, `data.pdf.buffer`는 `includePdfBase64`가 `true`일 때만 포함됩니다.
- `data.email`은 `emailTo`가 제공된 경우에만 포함됩니다. 전송이 실패하면 `data.email.error`에 실패 사유가 담깁니다.
- `data.verificationScore`는 `score`가 활성화된 경우 채워집니다.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 조회](/verifik-ko/smart-reports/retrieve-a-smart-report)
- [Smart Report PDF 다운로드](/verifik-ko/smart-reports/download-smart-report-pdf)
