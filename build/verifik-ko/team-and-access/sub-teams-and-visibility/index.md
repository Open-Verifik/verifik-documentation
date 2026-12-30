# 하위 팀, 계층 구조 및 범위별 가시성

> 계층형 하위 팀(parentTeam), 보조 소속(additionalTeams), 월별 및 엔드포인트별 예산, 비용 센터 잠금, 팀 API 키를 사용해 국가 또는 사업부별로 데이터를 격리하세요.
> Canonical docs: https://docs.verifik.co/verifik-ko/team-and-access/sub-teams-and-visibility/

하위 팀을 사용하면 여러 국가, 브랜드, 부서를 운영하는 기업이 하나의 Verifik 결제 지갑을 쓰면서도 민감한 개인정보 기록을 격리하고, 월 지출 한도를 적용하고, 비용 센터(CECO)를 잠그고, 범위가 지정된 서버 간 API 자격 증명을 발급할 수 있습니다.

---

## 하위 팀 모델 및 `parentTeam` 계층 구조

모든 하위 팀은 선택적으로 **`parentTeam`** 에 연결할 수 있어 워크스페이스를 중복 생성하지 않고도 지역별 또는 부서별 상속을 깔끔하게 구성할 수 있습니다:

```text
Workspace (Owner / Global Admin)
 ├── LATAM Regional (parentTeam: null, team_manager sees all children)
 │    ├── Colombia Ops (parentTeam: LATAM Regional, CECO: CO-OPS, $1,500/mo)
 │    └── Mexico Ops   (parentTeam: LATAM Regional, CECO: MX-OPS, $2,000/mo)
 └── Shared Risk Templates (visibility: "workspace" blueprints, no PII results)
```

- **순환 감지**: 팀을 생성하거나 업데이트할 때 상위 계보를 검증하여 직접적인 자기 참조와 전이적 순환(`A -> B -> A`)을 거부합니다.
- **안전한 삭제(`DELETE /v2/teams/:id`)**:
  - 직속 하위 팀은 삭제된 팀의 `parentTeam`(최상위 팀이었다면 `null`)으로 자동 재연결됩니다.
  - `Staff.additionalTeams` 내의 참조는 자동으로 제거되고 정리됩니다.
  - 쿼리나 본문에 `reassignToTeamId`를 전달하면 주 소속 직원과 팀 소유 리소스를 원자적으로 이전합니다.

---

## 주 소속(`team`)과 보조 소속(`additionalTeams`) 비교

Verifik은 직원의 **주 소속 팀**과 **보조 소속**을 구분합니다:

- **`team`** *(주 하위 팀)*: 직원이 포털에서 작업할 때 새로 생성되는 보고서, 배치, 프로젝트, 조회가 귀속되는 단일 기준 팀입니다.
- **`additionalTeams`** *(보조 배열, 팀 ID 최대 20개)*: 직원 계정을 중복 생성하지 않고 여러 조직에 대한 읽기 권한(`team_manager`의 경우 하위 트리 관리 권한 포함)을 부여합니다.

모든 직원에게 실제로 보이는 하위 팀 집합(`teamIds`)은 다음의 합집합입니다:

`primary team` ∪ `additionalTeams` ∪ `all recursive parentTeam descendants`

> **WARNING: 권한 상승 방지 및 쓰기 경계**
`additionalTeams`는 (역할에 따라) 읽기 및 관리 가시성을 부여하지만, `POST`/`PUT` 리소스 생성은 여전히 행위자에게 허용된 범위 내의 팀에 귀속됩니다. 호출자의 관리 범위 밖에 있는 팀을 지정하면 `403 team_out_of_scope`를 반환합니다.

---

## 월 예산, 엔드포인트별 한도 및 증액

각 하위 팀은 UTC 결제 월 단위로 실시간 크레딧 소비를 추적하고 외부 검증 제공업체를 호출하기 전에 한도를 적용합니다:

| 필드 | 용도 | 동작 |
| --- | --- | --- |
| `status` | `"active"` or `"paused"` | 일시 중지된 팀은 즉시 `403 team_paused`를 반환 |
| `monthlyBudget` | 워크스페이스 크레딧 한도(USD), 무제한은 `null` | API 조회 및 사용량 기반 SmartReports 실행 전에 평가 |
| `budgetEnforcement` | `"hard"`(기본값) 또는 `"soft"` | `"hard"`는 `>= 100%`에서 `403 team_budget_exceeded`로 차단하고, `"soft"`는 경고 메타데이터/알림을 보내면서 실행을 허용 |
| `featureBudgets` | `{ endpointPrefix, monthlyLimit }` 한도 배열 | 비용이 높은 출처(예: `/v2/co/runt/vehiculo`)의 한도를 개별 설정하며, 초과 시 `403 team_feature_budget_exceeded` 발생 |

### 일시적 및 반복 예산 증액(`POST /v2/teams/:id/boost`)

지역 팀이 캠페인 도중 월 한도에 도달하면 `team_manager`(자신의 하위 트리 내)나 전체 관리자가 기본 팀 정책을 수정하지 않고 한도를 충전할 수 있습니다:

```bash
curl -X POST https://api.verifik.co/v2/teams/<TEAM_ID>/boost \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 250,
    "mode": "current_month",
    "reason": "Month-end driver onboarding surge"
  }'
```

---

## 비용 센터(CECO) 잠금 및 결정 순서

하위 팀은 Verifik 비용 센터(`POST /v2/cost-centers`)에 직접 연결되므로 모든 검증 호출과 SmartReport 실행에 정확한 회계 귀속 정보가 포함됩니다:

- **`defaultCostCenter`**: 해당 하위 팀의 호출자(직원 또는 팀 API 키)가 `x-cost-center` 헤더를 생략하면 자동으로 적용됩니다.
- **`allowedCostCenters`**: 팀에 허용된 비용 센터 ID 목록입니다.
- **`enforceCostCenter`**: `true`이면 `[defaultCostCenter, ...allowedCostCenters]`에 없는 `x-cost-center`를 지정한 요청은 외부 실행이나 과금 **전에** `400 cost_center_not_allowed_for_team`으로 거부됩니다.

---

## 팀 범위 가시성(`teamScopedVisibility`) 및 공유 블루프린트

기존 계정에서는 기본적으로 모듈 읽기 권한이 있는 모든 직원이 워크스페이스 전체 기록을 볼 수 있습니다. 하위 팀을 엄격하게 격리하려면 `PUT /v2/client-settings`(또는 **Team & Access → Access Policy**)에서 `staffAccessPolicy.teamScopedVisibility: true`를 설정하세요.

활성화하면 `team.readAll`이 없는 호출자는 다음 **11개 리소스 컬렉션**에서 유효한 `teamIds` 범위로 제한됩니다:

1. `SmartReport`
2. `SmartBatch`
3. `BatchConfiguration`
4. `SmartReportTemplate`
5. `Project`
6. `ProjectFlow`
7. `AppRegistration`
8. `DocumentValidation`
9. `BiometricValidation`
10. `APIRequest`(조회 및 사용 기록)
11. `StaffAuditLog`

### 공유 구성 블루프린트(`visibility: "workspace"`)

중앙 디자이너(예: `report_builder`)가 재사용 가능한 템플릿을 만들고 각 국가 팀이 이를 독립적으로 실행하는 경우:

- `SmartReportTemplate`, `BatchConfiguration`, `Project`, `ProjectFlow`는 **`visibility: "workspace"`** 를 지원합니다.
- 모든 하위 팀의 직원은 공유 블루프린트를 **읽고** 실행할 수 있지만, 그 결과로 생성되는 **실행 기록, PDF, 신청자 개인정보(`SmartReport`, `SmartBatch`, `AppRegistration`)는** 실행한 팀 내부로 엄격히 제한됩니다.
- `POST /v2/teams/:id/assign`으로 기존 자산을 일괄 할당하거나 공유 블루프린트의 가시성을 전환하세요.

---

## 팀 범위 API 키(`POST /v2/teams/:id/api-keys`)

범위가 지정되지 않은 워크스페이스 토큰을 국가별 마이크로서비스에 배포하는 대신 전용 하위 팀 API 키(`{ clientId, teamId }`)를 발급하세요.

#### cURL

```bash
# 1. Mint a Sub-Team API key
curl -X POST https://api.verifik.co/v2/teams/<CO_TEAM_ID>/api-keys \
  -H "Authorization: Bearer $OWNER_OR_ADMIN_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "colombia-kyc-worker",
    "expiresIn": "1y"
  }'

# 2. Call any lookup or SmartReport endpoint using that Team API Key
curl -X POST https://api.verifik.co/v2/smart-reports/run \
  -H "Authorization: Bearer $CO_TEAM_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "systemKey": "co.citizen.comprehensive",
    "inputs": { "documentType": "CC", "documentNumber": "123456789" },
    "mode": "sync",
    "generatePdf": true
  }'
```

#### JavaScript

```javascript
// Execute a SmartReport run with a Team-Scoped API Key
// Automatically attributes CECO, checks team monthlyBudget, enforces endpointPolicy,
// and tags the resulting SmartBatch + SmartReport with team = <CO_TEAM_ID>.
const res = await fetch("https://api.verifik.co/v2/smart-reports/run", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${process.env.CO_TEAM_API_KEY}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    systemKey: "co.citizen.comprehensive",
    inputs: { documentType: "CC", documentNumber: "123456789" },
    mode: "sync",
    generatePdf: true,
  }),
});

const payload = await res.json();
```

워크스페이스 설정에서 **`staffAccessPolicy.requireTeamApiKeys: true`** 를 활성화하면 `teamId` 클레임이 없는 일반 클라이언트 API 키는 API 실행 엔드포인트에서 `403 team_api_key_required`로 거부됩니다.

> **TIP: 이 섹션의 다음 내용**
- 여러 국가에 배포할 준비가 되셨나요? [다국가 엔터프라이즈 설정 가이드](/verifik-ko/team-and-access/multi-country-setup-guide)를 읽어보세요.
- 정확한 매트릭스 코드, 오류 페이로드, MCP 도구 이름이 필요하신가요? [API, 전체 매트릭스 및 MCP 참조](/verifik-ko/team-and-access/api-and-permissions-reference)를 참고하세요.
