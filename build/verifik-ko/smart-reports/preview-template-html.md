# 템플릿 HTML 미리보기

> 데이터베이스에 저장하거나 Chromium을 실행하지 않고 메모리에서 Smart Report 템플릿을 HTML로 렌더링합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/smart-reports/preview-template-html/

### Endpoint

**POST** `https://api.verifik.co/v2/smart-report-templates/preview-html`

Smart-Agent 프록시(https://ai.verifik.co)도 동일한 /v2/... 경로를 제공하며 본인의 Authorization: Bearer ...</head><body>...</body></html>",
    "verificationScore": {
      "profile": "cabify_driver",
      "scale": "percent",
      "score": 92
    }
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

#### 409 (unknown_score_profile)

```json
{
  "message": "unknown_score_profile",
  "code": "Conflict"
}
```

#### 409 (MissingParameter)

```json
{
  "message": "\"pageSize\" must be one of [A4, Letter, Legal]",
  "code": "MissingParameter"
}
```

모든 Smart Report 템플릿 정의를 메모리 내에서 독립형 HTML 문서로 완전히 렌더링합니다. 데이터베이스 레코드를 생성하거나 수정하지 않으며 미리보기 렌더링 중 Chromium을 실행하지도 않으므로, 대화형 템플릿 편집기, CI 검증 확인 및 AI 설계 루프에서 빠른 응답 시간을 유지할 수 있습니다.

헤드리스 및 AI 파이프라인에서는 [리포트 템플릿 생성](/verifik-ko/smart-reports/create-a-report-template) 또는 [리포트 템플릿 수정](/verifik-ko/smart-reports/update-a-report-template)으로 템플릿을 저장하기 전에 `sections`, `reportTheme`, 여백 및 검증 점수 설정(`score`, `scoreProfile`, `scoreScale`)을 반복 테스트할 때 이 엔드포인트를 사용하세요. `sampleData` 내부에 `steps` 또는 `results`를 제공하지 않고 테마 또는 점수가 적용된 템플릿을 렌더링하면, 렌더러가 미리보기가 완전하게 유지되도록 합성 드라이버 샘플 데이터를 자동으로 주입합니다.

### 참고 사항

- `verificationScore`는 검증 점수 계산이 활성화된 경우(`score: true` 또는 `reportTheme`에서 활성화된 경우)에만 `data`에 포함됩니다.
- 이 엔드포인트는 데이터베이스 쓰기나 Chromium 실행 없이 순수하게 메모리에서 렌더링되므로, 최종 PDF 페이지 나누기를 확인하기 위해 [템플릿 샘플 다운로드](/verifik-ko/smart-reports/download-template-sample)를 호출하기 전에 레이아웃을 빠르게 반복 수정할 때 적합합니다.
- 미리보기한 디자인을 [리포트 템플릿 생성](/verifik-ko/smart-reports/create-a-report-template) 또는 [리포트 템플릿 수정](/verifik-ko/smart-reports/update-a-report-template)으로 저장할 때는 최상위 미리보기 도우미(`scoreScale`, `themeTokens`, `scoreSettings`)를 `reportTheme`(`reportTheme.scoreScale`, `reportTheme.tokens`, `reportTheme.scoreEnabled`/`reportTheme.scoreProfile`) 안에 배치하세요.

### 관련 문서

- [SmartReports 개요](/verifik-ko/smart-reports)
- [헤드리스 API 가이드](/verifik-ko/smart-reports/headless-api-guide)
- [MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [SmartReports 웹훅](/verifik-ko/resources/smart-reports-webhooks)
- [점수 프로필 목록 조회](/verifik-ko/smart-reports/list-score-profiles)
- [템플릿 레이아웃 생성](/verifik-ko/smart-reports/generate-template-layout)
- [템플릿 샘플 다운로드](/verifik-ko/smart-reports/download-template-sample)
- [리포트 템플릿 생성](/verifik-ko/smart-reports/create-a-report-template)

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/smart-report-templates/preview-html
```

- Body params: `name`, `preview`, `score`, `scoreProfile`, `scoreScale`, `themeTokens`, `scoreSettings`, `sections`, `reportTheme`, `sampleData`, `pageSize`, `orientation`, `margins`
