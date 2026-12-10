# 헤드리스 API 가이드

> 원샷 프리셋 실행, 비동기 웹훅 및 폴링, 사용자 지정 레시피, 전체 오류 처리를 통해 UI 없이 SmartReports를 100% 자동화하는 방법을 안내합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/headless-api-guide/

Smart-Agent 웹 UI를 열지 않고도 백엔드, 워커 큐 또는 CI 파이프라인에서 **SmartReports**를 100% 자동화할 수 있습니다. 모든 작업은 동일한 `/v2/...` 경로를 사용하여 `https://api.verifik.co` 및 `https://ai.verifik.co`에서 HTTPS로 제공됩니다.

> **WARNING: 클라이언트별 Bearer JWT 필수**
이 가이드의 모든 요청에는 본인의 Verifik 계정 토큰이 필요합니다.

```text
Authorization: Bearer <VERIFIK_JWT>
```

`VERIFIK_JWT`를 브라우저나 클라이언트 측 코드에 절대 노출하지 마세요. 클라이언트별 Bearer JWT 없이 `https://ai.verifik.co`를 통해 전송된 요청은 `smartReportAuthGuard`에 의해 `403 Forbidden`으로 거부됩니다.

---

## 워크플로 선택

| 워크플로 | 진입 엔드포인트 | 행 제한 | 적합한 용도 |
| --- | --- | --- | --- |
| **1. 원샷 프리셋 실행 (동기)** | `POST /v2/smart-reports/run` (`mode: "sync"`) | `1–5`행 | 단일 HTTP 요청으로 즉시 검증 + PDF + Verification Score 처리(`90s` 제한 시간 초과 시 자동으로 비동기 폴백). |
| **2. 비동기 실행 + 웹훅 / 폴링** | `POST /v2/smart-reports/run` (`mode: "async"`) | `1–500`행 | 다수 대상 배치(`> 5`행) 또는 `smart_batch_*` 웹훅이나 폴링으로 처리되는 느린 정부 기관 소스 조회. |
| **3. 사용자 지정 재사용 레시피** | `POST /v2/smart-batch-presets/{systemKey}/clone` 또는 `POST /v2/batch-configurations` + `/v2/smart-batches` | 최대 `20,000`행 (`SMART_BATCH_MAX_ROWS`) | 사용자 지정 브랜딩/레이아웃, AI 생성 섹션, CSV/XLSX/JSONL 파일 업로드 및 행별 리포트 생성. |

---

## 워크플로 1: 원샷 프리셋 실행 (가장 빠른 경로)

SmartReports를 연동하는 가장 빠른 방법은 `systemKey`로 Verifik 내장 프리셋을 실행하는 것입니다. `POST /v2/smart-reports/run`은 자동으로 클라이언트 프리셋 구성을 복제하거나 재사용하고, 필수 입력을 검증하며, 서버 측에서 체이닝된 검증 단계를 실행하고, `verificationScore`를 계산한 뒤 PDF를 렌더링하고, 선택적으로 수신자에게 이메일을 전송하며 웹훅을 발송합니다.

### 1단계: 프리셋 및 필수 입력 확인

`GET /v2/smart-batch-presets`를 조회하여(크레딧 차감 없음) 사용 가능한 프리셋, 단계 수, 가용성 및 파생된 `inputSchema`를 확인합니다.

```http
GET https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen
Authorization: Bearer <VERIFIK_JWT>
```

프리셋별로 반환되는 주요 필드:

- `systemKey`: `POST /v2/smart-reports/run`에 전달할 고정 식별자(예: `"co.citizen.comprehensive"`).
- `available` 및 `unavailableFeatureCodes`: 환경 내에서 모든 프리셋 엔드포인트를 사용할 수 있는지 확인합니다.
- `inputSchema`:
  - `stepCount` & `estimatedCreditsPerRow`: 총 검증 단계 수와 입력 행당 예상 크레딧 소모량.
  - `requiredFields` & `optionalFields`: 정확한 필드 이름, 타입, 열거형(enum), 기본값 및 `requiredWhen` 조건.
  - `jsonSchema` & `exampleInput`: 바로 사용할 수 있는 JSON Schema 및 샘플 입력 객체.

### 2단계: 동기 실행 (`mode: "sync"`)

`systemKey`, `inputs`, `mode: "sync"`(`1–5`행 전송 시 기본값)와 함께 `POST /v2/smart-reports/run`을 전송합니다.

```json
{
  "systemKey": "co.citizen.comprehensive",
  "inputs": {
    "documentType": "CC",
    "documentNumber": "123456789"
  },
  "mode": "sync",
  "generatePdf": true,
  "includePdfBase64": false,
  "score": true,
  "emailTo": ["compliance@yourcompany.com"],
  "emailLanguage": "en",
  "externalRefId": "applicant-9841"
}
```

#### 동기 실행 및 자동 `202` 폴백

- **행 수 제한**: 동기 실행은 최대 **`5`행**(`MAX_SYNC_ROWS = 5`)까지 허용됩니다. `mode: "sync"`로 `5`행을 초과하여 전송하면 `409 Conflict` (`sync_row_limit_exceeded`)가 반환됩니다.
- **`90s` 실행 제한 시간**: 동기 실행은 업스트림 레지스트리 응답을 최대 **`90`초**(`SYNC_DEADLINE_MS = 90000`)까지 대기합니다. `90s`가 경과할 때까지 실행 중인 업스트림 소스가 남아 있으면, Verifik은 해당 리포트를 백그라운드 완료 대기 상태(`asyncFinalize: true`)로 표시하고 `pollUrl`, `downloadUrl`, `htmlUrl`과 함께 **HTTP `202 Accepted`**(`mode: "async"`)를 매끄럽게 반환하므로 실행 진행 상태와 소모된 작업이 손실되지 않습니다.
- **PDF 바이트 인라인 포함**: `200 OK` JSON 응답에 `data.pdf.buffer`(base64 PDF 바이트)를 직접 포함하려면 `"includePdfBase64": true`로 설정하세요. 페이로드를 가볍게 유지하고 `downloadUrl`에서 바이너리 PDF를 가져오려면 `false`(기본값)로 두면 됩니다.

### 3단계: `200 OK` 응답 확인

```json
{
  "data": {
    "mode": "sync",
    "report": {
      "_id": "6740a1b2c3d4e5f678901234",
      "name": "Colombia Citizen Comprehensive — 2026-11-24",
      "status": "sent",
      "smartBatch": "6740a1b2c3d4e5f678901111",
      "template": "6740a1b2c3d4e5f678902222",
      "pdfSize": 184320,
      "pdfEngine": "puppeteer",
      "externalRefId": "applicant-9841",
      "createdByChannel": "api",
      "verificationScoreSummary": {
        "score": 0.9625,
        "verdict": "approve",
        "coverage": 1,
        "profile": "cabify_driver"
      }
    },
    "batch": {
      "_id": "6740a1b2c3d4e5f678901111",
      "status": "completed",
      "totalRows": 1,
      "completedRows": 1,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 6,
      "rows": [
        {
          "rowIndex": 0,
          "status": "completed",
          "inputData": {
            "documentType": "CC",
            "documentNumber": "123456789"
          },
          "results": {},
          "errors": []
        }
      ]
    },
    "verificationScore": {
      "version": "1.1.0",
      "profile": "cabify_driver",
      "score": 0.9625,
      "score100": 96,
      "decision": "approve",
      "coverage": 1
    },
    "pdf": {
      "size": 184320,
      "engine": "puppeteer",
      "generationDurationMs": 1420,
      "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
      "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html"
    },
    "email": {
      "success": true,
      "recipients": ["compliance@yourcompany.com"],
      "subject": "SmartReport: Colombia Citizen Comprehensive — 2026-11-24",
      "messageId": "<msg-123@verifik.co>"
    }
  }
}
```

---

## 워크플로 2: 비동기 헤드리스 실행 + 웹훅 + 폴링

**`5`행 초과**(`POST /v2/smart-reports/run` 호출당 최대 **`500`행**)를 제출하거나, `1–5`행에서도 즉시 `202 Accepted` 큐잉 응답을 받으려면 `mode: "async"`를 사용하세요.

### 1단계: `mode: "async"`로 큐 등록

`mode: "async"`, 선택적 실행별 `webhookUrl` 재정의, 상관관계 추적용 `externalRefId`, 선택적 `emailTo`를 전달합니다.

```json
{
  "systemKey": "co.citizen.comprehensive",
  "inputs": [
    { "documentType": "CC", "documentNumber": "123456789" },
    { "documentType": "CC", "documentNumber": "987654321" }
  ],
  "mode": "async",
  "webhookUrl": "https://api.yourcompany.com/webhooks/verifik-reports",
  "externalRefId": "onboarding-batch-42",
  "emailTo": ["ops@yourcompany.com"],
  "emailLanguage": "en"
}
```

Verifik은 즉시 **HTTP `202 Accepted`**를 반환합니다.

```json
{
  "data": {
    "mode": "async",
    "report": {
      "_id": "6740a1b2c3d4e5f678909999",
      "status": "generating",
      "smartBatch": "6740a1b2c3d4e5f678908888",
      "externalRefId": "onboarding-batch-42",
      "webhookUrl": "https://api.yourcompany.com/webhooks/verifik-reports"
    },
    "batch": {
      "_id": "6740a1b2c3d4e5f678908888",
      "status": "processing",
      "totalRows": 2,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0
    },
    "pollUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999",
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678909999/html"
  }
}
```

### 2단계: 웹훅 수신 또는 상태 폴링

백그라운드에서 `FeatureRunner`가 배치를 완료하면 Verifik이 자동으로 PDF를 렌더링하고 `verificationScore`를 계산하며 `emailTo`(지정된 경우)를 전송하고 지정된 형식의 웹훅 이벤트를 전달합니다.

- **웹훅 기반(권장)**: `webhookUrl`(또는 `batchConfiguration.notification.webhookUrl`)에서 `smart_batch_report_generated`(PDF 준비 완료), `smart_batch_report_generation_failed`, `smart_batch_report_sent`, `smart_batch_report_delivery_failed` 이벤트를 수신합니다. 정확한 페이로드 및 재시도 규칙은 [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)을 참조하세요.
- **폴링 폴백**: `data.status`가 `"generating"`에서 벗어날 때까지(`"generated"`, `"sent"`, 또는 `"failed"`) `GET /v2/smart-reports/{id}`(`202` 응답의 `pollUrl`)를 폴링합니다.

### 3단계: PDF 다운로드 또는 HTML + 점수 조회

- **바이너리 PDF 다운로드**:

```http
GET https://api.verifik.co/v2/smart-reports/{id}/download
Authorization: Bearer <VERIFIK_JWT>
```

`Content-Disposition: attachment; filename="Consulta_1.pdf"`와 함께 `application/pdf`를 반환합니다. 다중 행 배치에서 특정 행만 렌더링하여 다운로드하려면 `?rowIndex=1`을 전달하세요.

- **구조화된 HTML + Verification Score JSON(Chromium PDF 실행 없음)**:

```http
GET https://api.verifik.co/v2/smart-reports/{id}/html?rowIndex=0&preview=false&score=true
Authorization: Bearer <VERIFIK_JWT>
```

`{ data: { reportId, batchId, templateId, rowIndex, html, verificationScore, row } }`를 반환합니다.

---

## 워크플로 3: 사용자 지정 재사용 레시피

사용자 지정 브랜딩, 맞춤형 섹션 레이아웃, 단계 체인 편집 또는 `500`행을 초과하는 스프레드시트 수집이 필요한 경우 구성, 템플릿 및 배치 리소스를 명시적으로 관리합니다.

### 1단계: 프리셋 복제 또는 구성 생성

- **프리셋 복제(멱등성 지원)**:

```http
POST https://api.verifik.co/v2/smart-batch-presets/{systemKey}/clone
Authorization: Bearer <VERIFIK_JWT>
```

`{ data: { batchConfiguration, template, reused } }`를 반환합니다. 클라이언트에 해당 `systemKey`에 대한 활성 복제본(프리셋 외 클라이언트 추가 단계가 없는 경우)이 이미 있으면, Verifik은 구성을 중복 생성하지 않고 기존 구성을 재사용 및 정렬합니다(`reused: true`).

- **또는 사용자 지정 구성 생성**:

```http
POST https://api.verifik.co/v2/batch-configurations
Authorization: Bearer <VERIFIK_JWT>
Content-Type: application/json
```

`name`, `country`, `steps[]`(정렬된 `sequence`, `appFeature`, 선택적 `parameterDefaults`, `queryMode`, `inputFieldMapping`), `mergeStrategy`, `preferredReportTemplate` 및 `notification`(`webhookUrl`, `emailOnCompletion`)을 지정합니다.

### 2단계: 정확한 입력 스키마 확인

CSV 헤더를 작성하거나 행을 제출하기 전에 다음을 조회하세요.

```http
GET https://api.verifik.co/v2/batch-configurations/{id}/input-schema
Authorization: Bearer <VERIFIK_JWT>
```

활성화된 모든 단계에 걸쳐 해석된 정확한 `requiredFields`, `optionalFields`, `estimatedCreditsPerRow`, `jsonSchema` 및 `exampleInput`이 반환됩니다(`parameterDefaults` 또는 `{{results.N.*}}` 단계 체인으로 이미 제공되는 필드는 제외됨).

### 3단계: 리포트 템플릿 미리보기 및 사용자 지정

클라이언트 소유 템플릿(`type: "client"`)은 크레딧 소모 없이 API를 통해 검사, 생성, 미리보기 및 업데이트할 수 있습니다.

1. **사용 가능한 데이터 경로 탐색**: `{ "sampleData": { ... } }`와 함께 `POST /v2/smart-report-templates/introspect`를 호출하면 템플릿 바인딩을 위한 평면/중첩 필드 팔레트(`dot paths`)가 반환됩니다.
2. **AI로 레이아웃 섹션 생성 또는 편집**: `{ "prompt": "...", "previewData": { ... }, "mode": "create" | "edit" | "append" }`와 함께 `POST /v2/smart-report-templates/generate-layout`을 호출하면 `sections[]`를 생성하거나 단일 `selectedSection`을 수정합니다.
3. **빠른 실시간 HTML 미리보기 렌더링**: `POST /v2/smart-report-templates/preview-html`은 Chromium을 실행하거나 MongoDB에 저장하지 않고 메모리에서 저장되지 않은 템플릿 + `sampleData`를 렌더링하여 `{ data: { html, verificationScore } }`를 반환합니다.
4. **변경 사항 저장**: `PUT /v2/smart-report-templates/{id}`로 클라이언트 템플릿의 `sections`, `reportTheme`, `logo`, `watermark`, `signature`, `security`(PDF 비밀번호) 또는 `pdfEngine`을 저장합니다.

> **NOTE: 기본 제공 시스템 템플릿은 읽기 전용입니다**
기본 제공 `"System"` 템플릿에 `PUT` 또는 `DELETE`를 시도하면 `403 Forbidden`(`system_template_readonly`) 오류가 발생합니다. 먼저 프리셋을 복제(`POST /v2/smart-batch-presets/{systemKey}/clone`)하거나 새 템플릿을 생성(`POST /v2/smart-report-templates`)하세요.

### 4단계: 대규모 배치 생성 및 실행(최대 `20,000`행)

`/v2/smart-reports/run`의 `500`행 제한을 초과하는 대규모 배치의 경우:

- **JSON 행으로 생성**: `{ "batchConfiguration": "", "name": "Monthly Onboarding", "rows": [ ... ] }`로 `POST /v2/smart-batches`를 호출한 후, `POST /v2/smart-batches/{id}/start`로 실행을 시작합니다.
- **CSV / XLSX / JSONL 파일로 생성**: `POST /v2/smart-batches/from-file`은 서버 측에서 원시 텍스트 또는 base64 데이터 URL을 파싱하고 크레딧을 차감하기 전에 단계 종속성에 대해 모든 행을 검증합니다(기본 상한 `SMART_BATCH_MAX_ROWS = 20000`행).

```json
{
  "batchConfiguration": "6740a1b2c3d4e5f678901111",
  "name": "Q4 Driver Screening",
  "format": "csv",
  "autoStart": true,
  "content": "documentType,documentNumber\nCC,123456789\nCC,987654321"
}
```

### 5단계: 행별 리포트 생성, 이메일 전송 및 다운로드

배치가 완료되면(`GET /v2/smart-batches/{id}/progress` 또는 `smart_batch_batch_completed` 웹훅):

1. 단일 행의 조합된 리포트 데이터 모델을 확인합니다: `GET /v2/smart-batches/{id}/rows/{rowIndex}/report`
2. 템플릿과 배치에 연결된 SmartReport 레코드를 생성합니다: `{ "template": "", "smartBatch": "", "rowIndex": 0, "externalRefId": "row-0", "webhookUrl": "https://..." }`로 `POST /v2/smart-reports` 호출
3. PDF 및 검증 점수를 렌더링합니다: `POST /v2/smart-reports/{id}/generate`(`rowIndex`, `engine`, `score`, `scoreProfile` 지원)
4. 단일 행 또는 최대 `50`개 행을 별도 PDF 첨부 파일로 이메일 전송합니다: `POST /v2/smart-reports/{id}/send-email`(`{ "recipients": ["client@example.com"], "language": "en", "rowIndex": 0 }` 또는 `"sendAll": true`)
5. PDF를 다운로드합니다: `GET /v2/smart-reports/{id}/download`(선택적 `?rowIndex=0` 지정 가능)

---

## 전체 종단 간(End-to-End) 코드 예제

아래 예제는 프리셋 목록 조회, `POST /v2/smart-reports/run` 실행, `200` 동기 및 `202` 비동기 응답 처리(완료될 때까지 `GET /v2/smart-reports/{id}` 폴링), `verificationScore` 확인 및 완성된 PDF 다운로드를 수행합니다.

#### Node.js

```javascript
import fs from 'node:fs/promises';

const BASE_URL = 'https://api.verifik.co';
const JWT = process.env.VERIFIK_JWT;

if (!JWT) {
  throw new Error('Set VERIFIK_JWT in your server environment');
}

const headers = {
  Authorization: `Bearer ${JWT}`,
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

async function apiFetch(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: { ...headers, ...(options.headers || {}) },
  });
  const payload = await res.json();
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} (${payload.code}): ${payload.message}`);
  }
  return { status: res.status, data: payload.data };
}

async function runHeadlessReport() {
  // 1. Discover presets and required input schema
  const { data: presets } = await apiFetch('/v2/smart-batch-presets?country=CO&category=citizen');
  const preset = presets.find((p) => p.systemKey === 'co.citizen.comprehensive' && p.available);
  if (!preset) throw new Error('Preset co.citizen.comprehensive is not available');

  console.log('Estimated credits/row:', preset.inputSchema.estimatedCreditsPerRow);
  console.log('Required fields:', preset.inputSchema.requiredFields.map((f) => f.field));

  // 2. Run verification + score + PDF generation in one call
  const runRes = await apiFetch('/v2/smart-reports/run', {
    method: 'POST',
    body: JSON.stringify({
      systemKey: preset.systemKey,
      inputs: {
        documentType: 'CC',
        documentNumber: '123456789',
      },
      mode: 'sync',
      generatePdf: true,
      score: true,
      externalRefId: 'case-12345',
      // Optional per-run webhook override:
      // webhookUrl: 'https://api.yourcompany.com/webhooks/verifik-reports',
    }),
  });

  let report = runRes.data.report;
  const reportId = report._id;

  // 3. If 202 async (or >90s fallback), poll GET /v2/smart-reports/{id}
  if (runRes.status === 202 || runRes.data.mode === 'async') {
    console.log('Queued async report, polling:', runRes.data.pollUrl);
    for (let attempt = 0; attempt < 30; attempt += 1) {
      await new Promise((resolve) => setTimeout(resolve, 4000));
      const polled = await apiFetch(`/v2/smart-reports/${reportId}`);
      report = polled.data;
      if (['generated', 'sent', 'failed'].includes(report.status)) break;
    }
    if (report.status === 'failed') {
      throw new Error(`Report failed: ${report.error?.message}`);
    }
  }

  console.log('Report ID:', reportId);
  console.log('Verification Score:', report.verificationScoreSummary);

  // 4. Download the rendered PDF binary
  const pdfRes = await fetch(`${BASE_URL}/v2/smart-reports/${reportId}/download`, {
    headers: { Authorization: `Bearer ${JWT}` },
  });
  if (!pdfRes.ok) throw new Error(`Download failed: HTTP ${pdfRes.status}`);

  const pdfBuffer = Buffer.from(await pdfRes.arrayBuffer());
  await fs.writeFile(`smart-report-${reportId}.pdf`, pdfBuffer);
  console.log(`Saved smart-report-${reportId}.pdf (${pdfBuffer.length} bytes)`);
}

runHeadlessReport().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

#### Python

```python
import os
import time
import requests

BASE_URL = "https://api.verifik.co"
JWT = os.environ["VERIFIK_JWT"]

HEADERS = {
    "Authorization": f"Bearer {JWT}",
    "Content-Type": "application/json",
    "Accept": "application/json",
}

def run_headless_report() -> None:
    # 1. Discover presets and required fields
    presets_resp = requests.get(
        f"{BASE_URL}/v2/smart-batch-presets",
        params={"country": "CO", "category": "citizen"},
        headers=HEADERS,
        timeout=30,
    )
    presets_resp.raise_for_status()
    presets = presets_resp.json()["data"]
    preset = next((p for p in presets if p["systemKey"] == "co.citizen.comprehensive" and p["available"]), None)
    if not preset:
        raise RuntimeError("Preset co.citizen.comprehensive is not available")

    print("Estimated credits/row:", preset["inputSchema"]["estimatedCreditsPerRow"])

    # 2. Execute report headlessly
    run_resp = requests.post(
        f"{BASE_URL}/v2/smart-reports/run",
        headers=HEADERS,
        json={
            "systemKey": preset["systemKey"],
            "inputs": {
                "documentType": "CC",
                "documentNumber": "123456789",
            },
            "mode": "sync",
            "generatePdf": True,
            "score": True,
            "externalRefId": "case-12345",
        },
        timeout=120,
    )
    if run_resp.status_code >= 400:
        raise RuntimeError(f"Run error {run_resp.status_code}: {run_resp.text}")

    payload = run_resp.json()["data"]
    report = payload["report"]
    report_id = report["_id"]

    # 3. Poll if 202 Accepted (async mode or >90s fallback)
    if run_resp.status_code == 202 or payload.get("mode") == "async":
        print("Polling async report:", payload["pollUrl"])
        for _ in range(30):
            time.sleep(4)
            poll_resp = requests.get(f"{BASE_URL}/v2/smart-reports/{report_id}", headers=HEADERS, timeout=30)
            poll_resp.raise_for_status()
            report = poll_resp.json()["data"]
            if report["status"] in ("generated", "sent", "failed"):
                break
        if report["status"] == "failed":
            raise RuntimeError(f"Report generation failed: {report.get('error')}")

    print("Report ID:", report_id)
    print("Verification Score Summary:", report.get("verificationScoreSummary"))

    # 4. Download the PDF file
    pdf_resp = requests.get(
        f"{BASE_URL}/v2/smart-reports/{report_id}/download",
        headers={"Authorization": f"Bearer {JWT}"},
        timeout=60,
    )
    pdf_resp.raise_for_status()
    filename = f"smart-report-{report_id}.pdf"
    with open(filename, "wb") as f:
        f.write(pdf_resp.content)
    print(f"Saved {filename} ({len(pdf_resp.content)} bytes)")

if __name__ == "__main__":
    run_headless_report()
```

#### cURL

```bash
# 1) List presets and inspect required fields
curl -sS "https://api.verifik.co/v2/smart-batch-presets?country=CO&category=citizen" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Accept: application/json"

# 2) Run SmartReport headlessly (sync for 1-5 rows)
curl -sS -X POST "https://api.verifik.co/v2/smart-reports/run" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "systemKey": "co.citizen.comprehensive",
    "inputs": {
      "documentType": "CC",
      "documentNumber": "123456789"
    },
    "mode": "sync",
    "generatePdf": true,
    "score": true,
    "externalRefId": "case-12345"
  }'

# 3) Poll status if HTTP 202 (async) was returned
curl -sS "https://api.verifik.co/v2/smart-reports/<REPORT_ID>" \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 4) Retrieve structured HTML + Verification Score JSON
curl -sS "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/html" \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 5) Download PDF binary
curl -sS -L "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/download" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  --output smart-report.pdf

# 6) Email the PDF to recipients
curl -sS -X POST "https://api.verifik.co/v2/smart-reports/<REPORT_ID>/send-email" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{"recipients":["client@example.com"],"language":"en"}'
```

---

## 오류 처리 가이드

SmartReports 엔드포인트는 실행 전에 Joi로 요청 스키마를 검증하며 처리 중 테넌트 소유권 및 런타임 불변 조건을 강제합니다. 오류는 `{ "message": "...", "code": "..." }` 형식을 따릅니다.

### 오류 참조표

| HTTP 상태 | `code` | `message` / 원인 | 해결 방법 |
| --- | --- | --- | --- |
| `401` | `Unauthorized` | `Authorization: Bearer ` 헤더가 누락되었거나 만료되었거나 유효하지 않음. | 유효한 클라이언트별 JWT를 새로 발급받거나 갱신하세요(`POST /v2/auth/...`). |
| `403` | `Forbidden` | 클라이언트별 Bearer JWT 없이 SmartReports/Batch/Template/Preset 라우트를 호출하여 Smart-Agent의 `smartReportAuthGuard`가 반환함(공유 x402 서비스 실행 차단). | 본인의 클라이언트 `Authorization: Bearer `를 전달하세요. |
| `403` | `Forbidden` | `system_template_readonly` — 기본 제공 System 템플릿에 대해 `PUT`, `DELETE` 또는 `type: "System"` 쓰기를 시도함. | 프리셋을 복제(`POST /v2/smart-batch-presets/{systemKey}/clone`)하거나 클라이언트 템플릿을 생성(`POST /v2/smart-report-templates`)하세요. |
| `404` | `NotFound` | `batch_configuration_not_found`, `preset_not_found`, `template_not_found`, `batch_not_found` 또는 `not_found`. | ID 또는 `systemKey`가 클라이언트 계정 소유인지(또는 활성화된 `"System"` 프리셋/템플릿인지) 확인하세요. |
| `409` | `MissingParameter` | Joi 스키마 검증 실패(`systemKey`/`batchConfigurationId` 누락, `inputs`/`rows` 누락, 잘못된 `mode`, 또는 `POST /v2/smart-reports/run`에서 `500`행 초과). | 엔드포인트 스키마에 맞게 요청 구조를 수정하세요. |
| `409` | `Conflict` | `client_context_required` — 토큰에 테넌트 `clientId` 컨텍스트가 없음. | Verifik 클라이언트 계정 JWT로 인증하세요. |
| `409` | `Conflict` | `sync_row_limit_exceeded` — `5`행 초과에 대해 `mode: "sync"`를 요청함. | `"mode": "async"`로 전환하거나 `/v2/smart-batches`를 사용하세요. |
| `409` | `Conflict` | `missing_required_inputs (<fields>)` — 하나 이상의 입력 행에 `inputSchema.requiredFields`의 필수 필드가 누락됨. | `GET /v2/smart-batch-presets` 또는 `GET /v2/batch-configurations/{id}/input-schema`를 확인하여 모든 필수 필드를 입력하세요. |
| `409` | `Conflict` | `endpoints_not_in_account <codes>` — 구성/프리셋의 하나 이상의 단계가 클라이언트 계정에 활성화되지 않음. | Verifik 클라이언트 계정에서 나열된 기능 코드를 활성화하거나 사용자 지정 구성에서 제거하세요. |
| `409` | `Conflict` | `POST /v2/smart-reports/{id}/send-email`에서 `send_all_limit` 또는 `no_pdf_attachments` 발생. | `sendAll: true`는 이메일당 최대 `50`행까지 지원합니다. 더 큰 배치는 `rowIndex`를 지정하세요. |
| `422` | `UnprocessableEntity` | 템플릿, 구성, 배치 또는 리포트 저장 중 Mongoose 스키마 또는 고유성 검증 실패. | 반환된 `message`에서 필드 길이/열거형 제약 조건을 확인하세요. |

### 샘플 오류 응답

#### 403 프록시 가드

```json
{
  "code": "Forbidden",
  "message": "SmartReports, SmartReportTemplates, BatchConfigurations, and SmartBatches require your own per-client Verifik Bearer JWT. They are not available through the shared x402 account."
}
```

#### 403 시스템 템플릿

```json
{
  "message": "system_template_readonly",
  "code": "Forbidden"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"value\" must contain at least one of [systemKey, batchConfigurationId]",
  "code": "MissingParameter"
}
```

#### 409 Conflict (런타임)

```json
{
  "message": "missing_required_inputs (documentType, documentNumber)",
  "code": "Conflict"
}
```

---

## 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [Smart Report 실행](/verifik-ko/smart-reports/run-a-smart-report)
- [리포트 템플릿 목록 조회](/verifik-ko/smart-reports/list-report-templates)
- [SmartBatch](/verifik-ko/smart-batch)
