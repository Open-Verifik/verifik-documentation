# 테마 스타터 목록 조회

> 미리보기하거나 사용자 지정 템플릿으로 복제할 수 있는 기본 제공 테마 적용 Smart Report 스타터 템플릿을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/list-theme-starters/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/theme-starters`

Smart-Agent 프록시(https://ai.verifik.co)도 동일한 /v2/... 경로를 제공하며 본인의 Authorization: Bearer  헤더가 필요합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `theme` | `string` | No | — | 선택적 테마 필터: "premium_dark", "light_cards", "editorial", "dashboard" 또는 "smart_enroll_v2"("light_cards"의 별칭이며, 표준 값인 "light_cards" 사용이 권장됩니다). |

### Example Query

```json
{
  "theme": "light_cards"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "name": "Light Cards KYC Starter",
      "description": "Clean card-based background verification report with score gauge",
      "type": "System",
      "systemKey": "starter_light_cards_kyc",
      "country": "CO",
      "category": "citizen",
      "tier": "comprehensive",
      "pageSize": "A4",
      "orientation": "portrait",
      "pdfEngine": "puppeteer",
      "primaryColor": "#4F46E5",
      "pageBackgroundColor": "#ffffff",
      "sections": [
        {
          "id": "sec-cover",
          "type": "coverPage",
          "order": 0,
          "label": "Verification Summary"
        },
        {
          "id": "sec-score",
          "type": "scoreGauge",
          "order": 1,
          "label": "Verification Score"
        }
      ],
      "reportTheme": {
        "id": "light_cards",
        "scoreEnabled": true,
        "scoreProfile": "kyc",
        "scoreScale": "percent"
      },
      "sampleData": {
        "batchName": "KYC Sample",
        "rowIndex": 0,
        "inputData": {
          "documentType": "CC",
          "documentNumber": "1020304050"
        },
        "results": {}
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

#### 409

```json
{
  "message": "\"theme\" must be one of [premium_dark, light_cards, editorial, dashboard, smart_enroll_v2]",
  "code": "MissingParameter"
}
```

Verifik의 기본 제공 테마 적용 스타터 템플릿을 조회하며, 선택적으로 `theme`별 필터링을 지원합니다. 각 스타터에는 사전 구성된 `sections`, `reportTheme`, `sampleData`, 페이지 레이아웃 속성 및 색상이 포함되어 있어 섹션 트리를 처음부터 조립하지 않고도 프로덕션 수준의 리포트 디자인을 빠르게 시작할 수 있습니다.

헤드리스 온보딩 흐름 및 AI 에이전트에서는 이 엔드포인트를 호출해 엄선된 시각적 시작점을 선택하고, [템플릿 HTML 미리보기](/verifik-ko/smart-reports/preview-template-html)로 즉시 미리보기를 확인한 뒤, 브랜드 색상이나 로고를 사용자 지정하여 [리포트 템플릿 생성](/verifik-ko/smart-reports/create-a-report-template)을 통해 편집 가능한 자체 템플릿으로 저장할 수 있습니다.

### 참고 사항

- `"smart_enroll_v2"`는 `"light_cards"`의 별칭으로 허용되지만, 표준 테마 ID인 `"light_cards"`로 필터링하는 것이 권장됩니다.
- 여기서 반환되는 스타터 항목에는 참조용으로 `type: "System"`이 포함됩니다. [리포트 템플릿 생성](/verifik-ko/smart-reports/create-a-report-template)을 통해 사용자 지정 사본을 저장할 때는 본인의 `name`과 디자인 필드(`sections`, `reportTheme`, `sampleData`, 색상 및 PDF 설정)만 전송하세요.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [리포트 템플릿 목록 조회](/verifik-ko/smart-reports/list-report-templates)
- [리포트 템플릿 생성](/verifik-ko/smart-reports/create-a-report-template)
- [템플릿 HTML 미리보기](/verifik-ko/smart-reports/preview-template-html)
- [점수 프로필 목록 조회](/verifik-ko/smart-reports/list-score-profiles)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/smart-report-templates/theme-starters
```

- Query params: `theme`
