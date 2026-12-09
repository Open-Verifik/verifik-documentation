# 템플릿 샘플 다운로드

> 샘플 데이터 또는 사용자 지정 HTML을 사용하여 Smart Report 템플릿을 다운로드 가능한 바이너리 PDF 파일로 렌더링합니다

> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/download-template-sample/
저장된 Smart Report 템플릿(`{id}`)을 바이너리 PDF 파일로 렌더링하여 HTTP 응답(`Content-Type: application/pdf`)으로 직접 스트리밍합니다. 요청 본문에 `sampleData`를 제공하거나, 생략하여 템플릿에 저장된 `sampleData`를 기본값으로 사용하거나, 사전 렌더링된 `printHtml`을 전달할 수 있습니다.

헤드리스 파이프라인 및 CI 검증 스위트에서는 [템플릿 HTML 미리보기](/verifik-ko/smart-reports/preview-template-html)로 반복 점검한 뒤, 템플릿을 프로덕션 `SmartBatch` 실행으로 승격하기 전에 이 엔드포인트를 사용하여 디스크에서 실제 Chromium 또는 PDFKit 페이지 분할, 사용자 지정 글꼴, 워터마크, 머리글/바닥글 및 페이지 여백을 검사하세요. 최대 `64MB`의 JSON 요청 본문을 지원합니다.

### 엔드포인트

```
POST https://api.verifik.co/v2/smart-report-templates/{id}/download-sample
```

Smart-Agent 프록시(`https://ai.verifik.co`)도 동일한 `/v2/...` 경로를 노출하며, 본인 계정의 `Authorization: Bearer ` 헤더가 필요합니다.

### 헤더

| 이름 | 값 |
| ---- | -- |
| Content-Type | `application/json` |
| Accept | `application/json` |
| Authorization | `Bearer ` |

참고: `200` 응답 시 서버는 `Content-Disposition: attachment; filename="SmartReport_TemplateSample_<id>.pdf"`와 함께 `Content-Type: application/pdf`를 반환합니다. 오류 응답(`401`, `404`, `409`)은 JSON을 반환합니다.

### 매개변수

| 이름 | 타입 | 필수 | 설명 |
| ---- | ---- | ---- | ---- |
| `id` | string | 예 | Smart Report 템플릿 ObjectId. |

### 본문

최대 `64MB`의 JSON 페이로드를 지원합니다. 모든 본문 필드는 선택 사항입니다.

| 이름 | 타입 | 필수 | 설명 |
| ---- | ---- | ---- | ---- |
| `sampleData` | object | 아니요 | 샘플 페이로드(`inputData`, `results`, `batchName`, `rowIndex`). 생략 시 `template.sampleData`를 사용합니다. |
| `printHtml` | string | 아니요 | PDF로 직접 렌더링할 선택적 사전 렌더링 HTML 문자열. |

### 요청

성공 응답은 JSON이 아닌 원시 바이너리 PDF 바이트를 반환하므로, HTTP 클라이언트를 바이너리 출력용으로 구성하세요(Node.js에서는 `responseType: "arraybuffer"` / `Buffer`, PHP/Python/Go에서는 원시 응답 바이트, cURL에서는 `-o sample.pdf`).

#### Node.js

```javascript
const fs = require("fs");
const axios = require("axios");

async function run() {
  const id = "67c1f94b2d8a1c0012a4b301";
  const res = await axios.post(
    `https://api.verifik.co/v2/smart-report-templates/${id}/download-sample`,
    {
      sampleData: {
        batchName: "Driver Onboarding Sample",
        rowIndex: 0,
        inputData: {
          documentType: "CC",
          documentNumber: "1020304050",
        },
        results: {
          identity: {
            fullName: "Mateo Rojas",
            status: "active",
          },
        },
      },
    },
    {
      responseType: "arraybuffer",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  const pdfBuffer = Buffer.from(res.data);
  fs.writeFileSync("sample.pdf", pdfBuffer);
  console.log(`Saved sample.pdf (${pdfBuffer.length} bytes)`);
}

run();
```

#### PHP

```php
<?php
$id = "67c1f94b2d8a1c0012a4b301";
$payload = [
    "sampleData" => [
        "batchName" => "Driver Onboarding Sample",
        "rowIndex" => 0,
        "inputData" => [
            "documentType" => "CC",
            "documentNumber" => "1020304050",
        ],
        "results" => [
            "identity" => [
                "fullName" => "Mateo Rojas",
                "status" => "active",
            ],
        ],
    ],
];

$ch = curl_init("https://api.verifik.co/v2/smart-report-templates/" . $id . "/download-sample");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($payload));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$binary = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($status !== 200) {
    fwrite(STDERR, "Request failed ($status): $binary\n");
    exit(1);
}

file_put_contents("sample.pdf", $binary);
echo "Saved sample.pdf (" . strlen($binary) . " bytes)\n";
```

#### Python

```python
import os
import requests

template_id = "67c1f94b2d8a1c0012a4b301"
url = f"https://api.verifik.co/v2/smart-report-templates/{template_id}/download-sample"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "sampleData": {
        "batchName": "Driver Onboarding Sample",
        "rowIndex": 0,
        "inputData": {
            "documentType": "CC",
            "documentNumber": "1020304050",
        },
        "results": {
            "identity": {
                "fullName": "Mateo Rojas",
                "status": "active",
            }
        },
    }
}

r = requests.post(url, json=payload, headers=headers)
r.raise_for_status()

with open("sample.pdf", "wb") as f:
    f.write(r.content)

print(f"Saved sample.pdf ({len(r.content)} bytes)")
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

func main() {
	id := "67c1f94b2d8a1c0012a4b301"
	body, _ := json.Marshal(map[string]interface{}{
		"sampleData": map[string]interface{}{
			"batchName": "Driver Onboarding Sample",
			"rowIndex":  0,
			"inputData": map[string]interface{}{
				"documentType":   "CC",
				"documentNumber": "1020304050",
			},
			"results": map[string]interface{}{
				"identity": map[string]interface{}{
					"fullName": "Mateo Rojas",
					"status":   "active",
				},
			},
		},
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-report-templates/"+id+"/download-sample", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Accept", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		errBytes, _ := io.ReadAll(resp.Body)
		panic(fmt.Sprintf("status %d: %s", resp.StatusCode, string(errBytes)))
	}

	outFile, err := os.Create("sample.pdf")
	if err != nil {
		panic(err)
	}
	defer outFile.Close()

	n, err := io.Copy(outFile, resp.Body)
	if err != nil {
		panic(err)
	}
	fmt.Printf("Saved sample.pdf (%d bytes)\n", n)
}
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/smart-report-templates/67c1f94b2d8a1c0012a4b301/download-sample" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -f -o sample.pdf \
  -d '{
    "sampleData": {
      "batchName": "Driver Onboarding Sample",
      "rowIndex": 0,
      "inputData": {
        "documentType": "CC",
        "documentNumber": "1020304050"
      },
      "results": {
        "identity": {
          "fullName": "Mateo Rojas",
          "status": "active"
        }
      }
    }
  }'
```

### 응답

#### 200 (바이너리 PDF)

```text
HTTP/1.1 200 OK
Content-Type: application/pdf
Content-Disposition: attachment; filename="SmartReport_TemplateSample_67c1f94b2d8a1c0012a4b301.pdf"

<binary PDF byte stream>
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 404

```json
{
  "message": "Template not found",
  "code": "template_not_found"
}
```

#### 409

```json
{
  "message": "\"sampleData\" must be an object",
  "code": "MissingParameter"
}
```

### 참고

- 이 엔드포인트의 `200` 응답에서는 `res.json()`을 호출하지 마세요. 응답을 바이너리 버퍼(`arraybuffer` / `bytes` / `io.Copy`)로 읽어 디스크나 오브젝트 스토리지에 저장하세요.
- `sampleData`와 `printHtml`을 모두 생략하면(예: `{}` 전송) 엔드포인트는 템플릿 자체에 저장된 `sampleData`를 사용합니다.
- 전체 PDF 생성 없이 레이아웃을 빠르게 반복 확인하려면 [템플릿 HTML 미리보기](/verifik-ko/smart-reports/preview-template-html)를 사용하세요.

### 관련

- [Smart Reports 개요](/verifik-ko/smart-reports)
- [Headless API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [Smart Reports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [템플릿 샘플 전송](/verifik-ko/smart-reports/send-template-sample)
- [템플릿 HTML 미리보기](/verifik-ko/smart-reports/preview-template-html)
- [보고서 템플릿 조회](/verifik-ko/smart-reports/retrieve-a-report-template)
