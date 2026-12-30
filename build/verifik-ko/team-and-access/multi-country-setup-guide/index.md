# 다국가 및 다조직 엔터프라이즈 설정

> 비용 센터(CECO), 계층형 Sub-Teams, 국가 관리자, 격리된 문서 작성자, 서명된 PDF 링크, 월간 CECO 명세서, MCP 자동화를 위한 단계별 엔터프라이즈 가이드.
> Canonical docs: https://docs.verifik.co/verifik-ko/team-and-access/multi-country-setup-guide/

이 가이드는 여러 국가나 사업부(예: 콜롬비아, 멕시코, 페루, 칠레)가 하나의 Verifik 청구 계정을 공유하는 조직을 설정하는 방법을 안내합니다. 엄격한 PII 격리, 예산 한도, 서명된 보고서 공유, 비용 센터(CECO)별 월간 정산을 포함합니다.

---

## 1단계: 국가 또는 사업부별 비용 센터(CECO) 생성

모든 회계 항목마다 비용 센터를 생성하세요(`POST /v2/cost-centers`):

#### cURL

```bash
curl -X POST https://api.verifik.co/v2/cost-centers \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "CO-OPS",
    "name": "Colombia Driver Operations",
    "country": "CO"
  }'
```

#### JavaScript

```javascript
for (const ceco of [
  { code: "CO-OPS", name: "Colombia Driver Operations", country: "CO" },
  { code: "MX-OPS", name: "Mexico Driver Operations", country: "MX" },
  { code: "PE-OPS", name: "Peru Driver Operations", country: "PE" },
]) {
  await fetch("https://api.verifik.co/v2/cost-centers", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OWNER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(ceco),
  });
}
```

---

## 2단계: 지역 및 국가 Sub-Team 계층 구성

1. 선택적으로 지역 상위 팀(`LATAM Regional`)을 만들면 `team_manager` 역할의 지역 책임자가 모든 하위 국가를 한 번에 관리할 수 있습니다.
2. `parentTeam`, `defaultCostCenter`, `allowedCostCenters`, `enforceCostCenter: true`, `monthlyBudget`를 설정하여 국가별 하위 팀을 생성하세요.

```bash
# 1. Parent regional team
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "LATAM Regional",
    "color": "indigo",
    "description": "Umbrella team for Latin America operations"
  }'

# 2. Country child team locked to CO-OPS with $1,500/mo hard budget
curl -X POST https://api.verifik.co/v2/teams \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia Ops",
    "color": "emerald",
    "parentTeam": "<LATAM_TEAM_ID>",
    "defaultCostCenter": "<CO_OPS_CECO_ID>",
    "allowedCostCenters": ["<CO_OPS_CECO_ID>"],
    "enforceCostCenter": true,
    "monthlyBudget": 1500,
    "budgetEnforcement": "hard"
  }'
```

---

## 3단계: 엄격한 격리 활성화 및 공유 블루프린트 게시

**Team & Access → Access Policy** 또는 `PUT /v2/client-settings/:id`에서 워크스페이스 접근 정책을 업데이트하세요:

```bash
curl -X PUT https://api.verifik.co/v2/client-settings/<CLIENT_SETTINGS_ID> \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "staffAccessPolicy": {
      "teamScopedVisibility": true,
      "requireTeamApiKeys": true
    }
  }'
```

- 중앙 보고서 블루프린트(`SmartReportTemplates`, `BatchConfigurations`, `Projects`, `ProjectFlows`)를 워크스페이스 공유로 지정하면 모든 국가가 정의를 복사하지 않고 동일한 블루프린트를 실행할 수 있습니다:

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEMPLATE_TEAM_ID>/assign \
  -H "Authorization: Bearer $OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "resourceType": "smartReportTemplates",
    "ids": ["<TEMPLATE_ID_1>", "<TEMPLATE_ID_2>"],
    "visibility": "workspace"
  }'
```

> **CAUTION: 프로덕션에서 `requireTeamApiKeys`를 활성화하기 전에**
`requireTeamApiKeys: true`로 전환하기 **전에** 모든 서버 간 서비스에 하위 팀 API 키를 발급하고 배포하세요. 적용이 시작되는 즉시 `teamId` 클레임이 없는 기존 클라이언트 API 키는 `403 team_api_key_required`를 받습니다.

---

## 4단계: 관리자, 감사자 및 문서 작성자 온보딩

- **국가/지역 책임자(`team_manager`)**: `"role": "team_manager"`와 `"team": ""`(또는 `""`)로 초대하세요. 자신의 하위 트리에 운영자를 초대하고, 하위 팀과 예산을 조정하고, 접근 요청을 승인하고, CECO 명세서를 내보내고, 자기 팀의 감사 로그를 읽을 수 있습니다.
- **다국가 검토자(`additionalTeams`)**: `POST /v2/staff` 또는 `PUT /v2/staff/:id`에 `"additionalTeams": ["", ""]`를 전달하면 `team.readAll`을 부여하지 않고도 예비 책임자나 지역 감사자가 여러 국가를 조회할 수 있습니다.
- **템플릿 디자이너(`report_builder`)**: `"role": "report_builder"`를 지정하면 템플릿 담당자가 실행 결과, 신청자 개인정보, API 키에 전혀 접근하지 않고 PDF 레이아웃과 배치 프리셋을 관리할 수 있습니다.

---

## 5단계: 서명된 링크로 생성된 PDF를 안전하게 공유

규정 준수 팀이나 운영 팀이 장기 Bearer 토큰을 노출하지 않고 개별 보고서 PDF를 외부에 공유해야 할 때는 단기 HMAC 서명 URL을 발급하세요(`ttlSeconds` 최대 `86400` / 24시간):

```bash
curl -X POST https://api.verifik.co/v2/smart-reports/<REPORT_ID>/signed-link \
  -H "Authorization: Bearer $STAFF_OR_OWNER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "ttlSeconds": 3600,
    "rowIndex": 0
  }'
```

반환된 서명된 `url`을 가진 사람은 누구나 만료 전까지 PDF를 다운로드할 수 있습니다. 만료되거나 변조된 서명은 `401` / `403`을 반환합니다. `sig` / `exp`가 없는 일반 `GET /v2/smart-reports/:id/download` 요청에는 계속해서 표준 Bearer JWT + RBAC 인증이 적용됩니다.

---

## 6단계: CECO별 월간 재무 명세서 내보내기

모든 API 요청 지출과 사용량 기반 SmartReport 크레딧을 **비용 센터 + 하위 팀**별로(CECO당 상위 5개 엔드포인트 포함) 크레딧 소모 없이 정산하세요:

#### cURL

```bash
# JSON breakdown
curl -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=json" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT"

# Multi-sheet Excel workbook (CECO Statement + Top Endpoints)
curl -L -X GET "https://api.verifik.co/v2/usage/cost-center-statement?period=2026-11&format=xlsx" \
  -H "Authorization: Bearer $FINANCE_OR_MANAGER_JWT" \
  -o verifik-ceco-2026-11.xlsx
```

#### JavaScript

```javascript
const url = new URL("https://api.verifik.co/v2/usage/cost-center-statement");
url.searchParams.set("period", "2026-11");
url.searchParams.set("format", "json");

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.FINANCE_OR_MANAGER_JWT}` },
});

const { data } = await res.json();
console.log("Total spend USD:", data.totals.totalSpendUsd);
console.table(data.rows);
```

JSON 출력 예시:

```json
{
  "data": {
    "period": "2026-11",
    "totals": {
      "apiRequests": 18420,
      "apiSpendUsd": 921.5,
      "smartReportCreditsUsd": 142.25,
      "totalSpendUsd": 1063.75
    },
    "rows": [
      {
        "costCenterCode": "CO-OPS",
        "teamName": "Colombia Ops",
        "apiRequests": 12100,
        "apiSpendUsd": 605.0,
        "smartReportCreditsUsd": 95.0,
        "totalSpendUsd": 700.0,
        "topEndpoints": [
          { "endpoint": "/v2/co/cedula", "requests": 8400, "spendUsd": 420.0 }
        ]
      }
    ]
  }
}
```

Smart-Agent 포털의 [Settings → Usage Report](https://ai.verifik.co/settings/usage-report)에서 월간 CECO 명세서를 화면으로 확인하고 내보낼 수도 있습니다.

---

## 엔터프라이즈 배포 모범 사례 체크리스트

1. `POST /v2/teams/:id/assign`으로 리소스를 정리하는 동안 **CECO와 하위 팀을 먼저 생성**하세요(`teamScopedVisibility` 꺼짐).
2. 서비스별로 **하위 팀 API 키를 발급**하고 `GET /v2/usage/cost-center-statement?format=json`에서 CECO 귀속을 확인하세요.
3. `GET /v2/staff/me/permissions`와 `GET /v2/staff-audit-logs`로 **역할 할당과 감사 기록을 확인**하세요.
4. **`teamScopedVisibility: true`를 활성화**하고 국가 간 격리를 확인한 다음, 자동화 워커에 활성 상태인 기존 클라이언트 키가 없으면 마지막으로 **`requireTeamApiKeys: true`** 를 활성화하세요.

---

## MCP로 설정 자동화(`https://ai.verifik.co/mcp`)

AI 코딩 및 운영 어시스턴트(Claude, Cursor, Gemini)는 Verifik의 MCP 서버에서 **전용 Team/RBAC 도구 24개**를 사용해 전체 계층 구성, 팀 API 키 발급, 감사 로그 조회, 서명된 링크 생성, CECO 명세서 다운로드를 직접 수행할 수 있습니다. 클라이언트 설정과 전체 도구 목록은 [API, 전체 매트릭스 및 MCP 참조](/verifik-ko/team-and-access/api-and-permissions-reference#ai-agent--mcp-integration)를 참고하세요.
