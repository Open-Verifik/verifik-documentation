# 리포트 템플릿 수정

> 사용자 지정 Smart Report 템플릿의 메타데이터, 섹션, 테마 구성 또는 PDF 설정을 수정합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/update-a-report-template/

### Endpoint

**PUT** `https://api.verifik.co/v2/smart-report-templates/{id}`

Smart-Agent 프록시(https://ai.verifik.co)도 동일한 /v2/... 경로를 제공하며 본인의 Authorization: Bearer  헤더가 필요합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Smart Report 템플릿 ObjectId. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | No | — | 업데이트된 템플릿 표시 이름. 최대 150자. Example: `Colombia Driver Onboarding Report v2`. |
| `description` | `string` | No | — | 업데이트된 템플릿 설명. 최대 500자. |
| `batchConfiguration` | `string` | No | — | 연결된 SmartBatch 구성의 ObjectId. |
| `country` | `string` | No | — | 국가 식별자 또는 라벨. 최대 60자. |
| `category` | `string` | No | — | 검증 도메인: "citizen", "company" 또는 "vehicle". |
| `isActive` | `string` | No | — | 템플릿을 활성화 또는 비활성화합니다. Example: `true`. |
| `logo` | `string` | No | — | 브랜드 로고 URL 또는 base64 데이터 URI. |
| `primaryColor` | `string` | No | — | 기본 브랜드 강조 16진수(hex) 색상. Example: `#0F766E`. |
| `identityColor` | `string` | No | — | 보조/신원 강조 16진수(hex) 색상. |
| `pageBackgroundColor` | `string` | No | — | 페이지 배경 16진수(hex) 색상. |
| `header` | `string` | No | — | 사용자 지정 머리글 레이아웃 및 콘텐츠 구성. |
| `footer` | `string` | No | — | 사용자 지정 바닥글 레이아웃 및 콘텐츠 구성. |
| `legend` | `string` | No | — | 바닥글 범례 또는 준법 고지 문구. 최대 2000자. |
| `legendPosition` | `string` | No | — | 범례 정렬: "left", "center" 또는 "right". |
| `termsAndConditions` | `string` | No | — | 법적 이용 약관 텍스트. 최대 4000자. |
| `termsPosition` | `string` | No | — | 약관 정렬: "left", "center" 또는 "right". |
| `sections` | `string` | No | — | ReportSection 객체 배열(id, type, order, dataPath, label, staticContent, columns, columnsPerRow, keyOverrides, valueRules, chartKind, style, condition, frame 등). |
| `pageSize` | `string` | No | — | PDF 용지 크기: "A4", "Letter" 또는 "Legal". |
| `layoutVersion` | `string` | No | — | 레이아웃 렌더러 버전: 1 또는 2. |
| `orientation` | `string` | No | — | 페이지 방향: "portrait" 또는 "landscape". |
| `margins` | `string` | No | — | 여백 객체 ` { "top": 40, "right": 40, "bottom": 40, "left": 40 } `. |
| `pdfEngine` | `string` | No | — | PDF 렌더링 엔진: "puppeteer" 또는 "pdfkit". |
| `showPageNumbers` | `string` | No | — | 렌더링된 PDF에 페이지 번호 표시 여부. |
| `pageNumberPosition` | `string` | No | — | 페이지 번호 위치: "top-left", "top-center", "top-right", "bottom-left", "bottom-center" 또는 "bottom-right". |
| `pageNumberDivider` | `string` | No | — | 페이지 번호 구분선 구성. |
| `watermark` | `string` | No | — | 워터마크 오버레이 설정. |
| `security` | `string` | No | — | PDF 보호 설정 ` { "enabled": true, "password": "..." } . "******"를 전달하거나 password`를 생략하면 기존에 암호화된 비밀번호가 유지됩니다. |
| `signature` | `string` | No | — | 서명 블록 구성. |
| `logoSettings` | `string` | No | — | 로고 크기 및 배치 구성. |
| `sheetImages` | `string` | No | — | 템플릿에 내장된 이미지 자산. 최대 12개. |
| `customFonts` | `string` | No | — | 사용자 지정 글꼴 선언(Google Fonts, 외부 URL 또는 업로드된 파일). 최대 6개. |
| `headerLogos` | `string` | No | — | 머리글에 표시되는 추가 로고. 최대 16개. |
| `bodyTopPadding` | `string` | No | — | 문서 본문에 적용할 상단 여백(0~600). |
| `sampleData` | `string` | No | — | 미리보기 및 샘플 다운로드를 위해 템플릿과 함께 저장되는 샘플 검증 페이로드. |
| `endpointDesign` | `string` | No | — | 엔드포인트별 프레젠테이션 메타데이터. |
| `reportTheme` | `string` | No | — | 테마 프리셋 ID("premium_dark", "light_cards", "editorial", "dashboard") 또는 객체(id, scoreScale, scoreEnabled, scoreProfile, locale, density, eyebrow, coverTitle, headlines, legalNote, showVerifiedBadge, showWeights, showDeductions, showFields, showHowItWorks, blocks, tokens). |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "name": "Colombia Driver Onboarding Report v2",
  "primaryColor": "#0F766E",
  "isActive": true,
  "security": {
    "enabled": true,
    "password": "******"
  },
  "reportTheme": {
    "id": "light_cards",
    "scoreEnabled": true,
    "scoreProfile": "cabify_driver",
    "scoreScale": "percent",
    "density": "compact"
  }
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "67c1f94b2d8a1c0012a4b301",
    "client": "507f1f77bcf86cd799439013",
    "name": "Colombia Driver Onboarding Report v2",
    "primaryColor": "#0F766E",
    "isActive": true,
    "security": {
      "enabled": true
    },
    "reportTheme": {
      "id": "light_cards",
      "scoreEnabled": true,
      "scoreProfile": "cabify_driver",
      "scoreScale": "percent",
      "density": "compact"
    },
    "updatedAt": "2026-09-10T04:10:00.000Z"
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
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

클라이언트 계정이 소유한 사용자 지정 Smart Report 템플릿을 수정합니다. 수정할 수 있는 메타데이터, 레이아웃 `sections`, `reportTheme`, `sampleData` 또는 PDF 렌더링 옵션의 임의 하위 집합만 전송하세요. 페이로드에서 생략된 필드는 기존 값을 유지합니다.

헤드리스 및 AI 파이프라인에서는 [템플릿 레이아웃 생성](/verifik-ko/smart-reports/generate-template-layout)으로 만든 레이아웃을 반복 개선하거나, 브랜드 자산(`logo`, `primaryColor`, `customFonts`)을 갱신하거나, `SmartBatch` 바인딩을 업데이트하거나, `isActive`를 전환할 때 이 엔드포인트를 사용하세요. 기본 제공 `"System"` 템플릿은 읽기 전용이며 대상으로 지정하면 `403` (`system_template_readonly`)을 반환합니다.

### 참고 사항

- `security.password: "******"`를 전달하거나 `security.password`를 생략하면 템플릿의 기존 암호화된 비밀번호가 덮어쓰여지지 않고 유지됩니다.
- 기본 제공 `"System"` 템플릿은 수정할 수 없습니다(`403` `system_template_readonly`). 시스템 스타터를 사용자 지정하려면 [리포트 템플릿 생성](/verifik-ko/smart-reports/create-a-report-template)을 통해 사용자 지정 사본을 만드세요.
- 변경 사항을 저장할 때는 미리보기 도우미(`scoreScale`, `themeTokens`, `scoreSettings`)를 `reportTheme`(`scoreScale`, `tokens`, `scoreEnabled`/`scoreProfile`) 아래에 저장하세요.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [리포트 템플릿 조회](/verifik-ko/smart-reports/retrieve-a-report-template)
- [템플릿 레이아웃 생성](/verifik-ko/smart-reports/generate-template-layout)
- [템플릿 HTML 미리보기](/verifik-ko/smart-reports/preview-template-html)
- [리포트 템플릿 삭제](/verifik-ko/smart-reports/delete-a-report-template)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
PUT https://api.verifik.co/v2/smart-report-templates/{id}
```

- Path params: `id`
- Body params: `name`, `description`, `batchConfiguration`, `country`, `category`, `isActive`, `logo`, `primaryColor`, `identityColor`, `pageBackgroundColor`, `header`, `footer`, `legend`, `legendPosition`, `termsAndConditions`, `termsPosition`, `sections`, `pageSize`, `layoutVersion`, `orientation`, `margins`, `pdfEngine`, `showPageNumbers`, `pageNumberPosition`, `pageNumberDivider`, `watermark`, `security`, `signature`, `logoSettings`, `sheetImages`, `customFonts`, `headerLogos`, `bodyTopPadding`, `sampleData`, `endpointDesign`, `reportTheme`
