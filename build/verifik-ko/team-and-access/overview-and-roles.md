# Team & Access 개요 및 시스템 역할

> Verifik 직원 RBAC 모델 종합 가이드: 행위자, 평가 파이프라인, 8개 기본 제공 역할, 사용자 지정 역할, 엔드포인트 정책, JIT 접근 요청, 변경 불가능한 감사 로그.
> Canonical docs: https://docs.verifik.co/verifik-ko/team-and-access/overview-and-roles/

Verifik 워크스페이스는 결제 소유권(**워크스페이스 소유자**)을 위임된 운영자(**직원**) 및 범위가 지정된 머신 자격 증명(**하위 팀 API 키**)과 분리합니다. 보호되는 모든 `/v2/...` 요청은 **모듈 및 작업 RBAC**, **엔드포인트 허용 목록/차단 목록**, **하위 팀 범위 및 월 예산**, **비용 센터(CECO) 정책**, **JIT(Just-in-Time) 임시 권한**, **변경 불가능한 감사 기록**을 결합한 결정론적 다계층 접근 제어 파이프라인을 거칩니다.

> **INFO: 영향 없는 하위 호환성**
직원 RBAC 정책, 사용자 지정 역할, 하위 팀을 구성하지 않은 워크스페이스는 호환성 문제 없이 그대로 작동합니다:
- **워크스페이스 소유자**와 **SuperAdmin**은 모든 직원 역할 제한, 팀 범위, 예산 잠금의 적용을 받지 않습니다.
- **구성되지 않은 계정**(`ClientSettings`가 없거나 `staffAccessPolicy.teamScopedVisibility`가 비활성화됨)은 읽기와 쓰기에 팀 범위 필터링을 적용하지 않습니다.
- **기존 스페인어 역할 슬러그**(`administrador`, `desarrollador`, `contabilidad`, `empleado`)는 표준 시스템 프리셋으로 자동 변환됩니다.
- **직원이 아닌 최종 사용자 세션 JWT**(예: `staffId`가 없는 SmartEnroll 또는 SmartAccess 신청자 세션)는 RBAC 직원 미들웨어를 문제없이 통과하지만 `owner_only` 엔드포인트에서는 계속 차단됩니다.

---

## 행위자 및 토큰 유형

| 행위자 / 자격 증명 | JWT 클레임 구성 | 역할 / 범위 동작 | 일반적인 사용 사례 |
| --- | --- | --- | --- |
| **워크스페이스 소유자** | `staffId`나 `teamId`가 없는 `clientId` | 전체 권한(`*`), 워크스페이스 설정 삭제 및 모든 팀/역할 관리 가능 | 계정 생성자, 최상위 보안 및 결제 관리자 |
| **직원** | `clientId` + `staffId` | 유효한 역할/재정의/JIT 권한, 엔드포인트 정책, 팀 범위의 적용을 받음 | 포털 사용자, 국가 관리자, 감사자 |
| **팀 범위 API 키** | `clientId` + `teamId` | 한 하위 팀의 `monthlyBudget`, `endpointPolicy`, CECO 잠금, 소유권에 연결됨 | 백엔드 마이크로서비스, 국가별 워커, 배치 스크립트 |
| **최종 사용자 세션 JWT** | `staffId`가 없는 세션 토큰(`appRegistrationId` 등) | 직원 권한 확인 면제, `owner_only` 관리 작업은 차단됨 | 최종 사용자 KYC, 라이브니스 및 로그인 플로우 |

---

## 접근 평가 파이프라인

인증된 직원이나 팀 API 키의 모든 요청은 외부 등록 기관 조회나 과금이 이루어지기 전에 엄격한 순서로 평가됩니다:

```text
Incoming Request (Authorization: Bearer <JWT>)
   │
   ├─► 1. JWT Verification & Revocation Check
   │      (client JWTPhrase for owner tokens; staff JWTPhrase for staff tokens)
   │
   ├─► 2. Effective Permission Resolution (Staff)
   │      customPermissions || customRole.permissions || DEFAULT_MATRIX[role]
   │      + Active non-revoked temporaryGrants
   │      - Hard Owner-only guardrail (workspaceSettings.delete = false)
   │
   ├─► 3. Route Module/Action RBAC Check
   │      Requires (resource, action) → 403 insufficient_staff_permissions
   │
   ├─► 4. Endpoint Policy Evaluation (Staff > Team > Role)
   │      mode: "all" | "allowlist" | "blocklist" on /v2/... path
   │
   ├─► 5. Sub-Team Budget & CECO Lock Check (API lookups & SmartReports)
   │      - Active & monthly/feature budget OK → 403 team_paused / team_budget_exceeded
   │      - Valid x-cost-center vs allowedCostCenters → 400 cost_center_not_allowed_for_team
   │
   ├─► 6. Team-Scoped Visibility Filter (when teamScopedVisibility = true)
   │      Read union: primary team + additionalTeams + parentTeam descendants
   │      Cross-team mutation → 403 team_out_of_scope
   │
   └─► 7. Immutable Audit Trail (StaffAuditLog)
          Logs actor, action, resourceType, team, IP, userAgent, metadata
```

---

## 권한 결정 우선순위 및 보호 장치

직원의 유효 권한을 계산할 때(`GET /v2/staff/me/permissions`):

1. **사용자 지정 역할(`customRole`)**: 직원이 `ClientRole`을 참조하면 해당 역할의 정규화된 매트릭스가 기준이 되고, 그렇지 않으면 기본 제공 시스템 프리셋(`DEFAULT_MATRIX_CODES[role]`)이 사용됩니다.
2. **직원별 재정의(`customPermissions`)**: `Staff` 레코드에 직접 설정하면 `customPermissions`가 역할 매트릭스를 대신해 기준이 됩니다.
3. **임시 권한(`temporaryGrants`)**: `expiresAt`이 미래 시점이거나 영구 권한의 경우 `null`인, 취소되지 않은 활성 권한이 추가로 병합됩니다(`true`는 관련 없는 모듈을 확장하지 않고 부여된 `(resource, action)` 쌍만 허용합니다).
4. **기존 사용자 지정 역할 호환성**: `smartReportsResults` 도입 전에 만든 사용자 지정 역할은 `smartReportsResults`를 명시적으로 구성하지 않는 한 `smartReportsBatch` 플래그를 자동으로 상속합니다.
5. **소유자 전용 보호 장치**: `workspaceSettings.delete`는 모든 직원 역할과 재정의에서 항상 `false`로 강제됩니다.
6. **권한 상승 방지**: 어떤 직원도(`admin`이나 `team_manager` 포함) 자신의 유효 권한을 초과하는 역할을 만들거나 할당하거나 재정의를 부여할 수 없으며, 시도하면 `403 cannot_escalate_permissions`가 발생합니다.

---

## 기본 제공 시스템 역할

초대된 모든 직원에게는 **변경할 수 없는 기본 제공 시스템 프리셋 8개** 중 하나(또는 `POST /v2/client-roles`로 만든 테넌트별 사용자 지정 역할)가 부여됩니다:

| 역할 슬러그 | 담당자 유형 | 핵심 권한 | 주요 제한 및 한계 |
| --- | --- | --- | --- |
| `admin` | 워크스페이스 관리자 | 모든 운영 모듈의 전체 CRUD, 실행, 승인, 내보내기, `team.readAll` + `team.manageOwnTeam`, API 키 관리 | 워크스페이스 설정 삭제(`workspaceSettings.delete`) 및 자신의 권한 한도를 넘는 상승 불가 |
| `team_manager` | 국가 / 부서 책임자 | 직원, 하위 팀, 월 예산, 접근 요청(`team.manageOwnTeam`), 운영, CECO 명세서 내보내기(`billingUsage.export`) 관리 | 자신의 `team`, `additionalTeams`, `parentTeam` 하위 조직으로 엄격히 제한됨. 워크스페이스 크레딧/카드, API 키 생성, 형제 팀 접근 불가 |
| `compliance_officer` | KYC / KYB 및 차량 검토자 | KYC 및 KYB 서류 승인/거부, SmartFleet 규칙/알림 확인, 조회 실행, 규정 준수 보고서 내보내기 | API 키 관리, 결제 변경, 팀 관리 불가 |
| `developer` | 연동 엔지니어 | 전체 SmartCheck Playground, 프로젝트/플로우, 템플릿, 웹훅(`manageKeys`), API 키(`create`/`delete`/`manageKeys`), 기술 조회 | KYC/KYB 수동 승인 및 결제·팀 관리 불가 |
| `finance` | 결제 및 회계 | 크레딧, 카드, 구독, 청구서, 비용 센터(`CO`/`CECO`), 사용량/CECO 명세서 내보내기 관리 | 개인정보 기록(`SmartEnroll`, `SmartBusiness`), API Playground, API 키 접근 불가 |
| `operator` | 일상 검증 운영 | API 확인, SmartScan, 생체 인증, SmartBatch 프리셋/작업, SmartLinks, 차량 운영 업데이트 실행 | 팀, 결제, API 키 관리 및 핵심 구성 삭제 불가 |
| `report_builder` | 문서 템플릿 디자이너 | SmartReport 템플릿 및 배치 구성 설계(`smartReportsTemplates` 및 `smartReportsBatch`) | 실행된 보고서 결과(`smartReportsResults`), 신청자 개인정보, API 키, 결제 접근 불가(`allowAccessRequests: false`) |
| `viewer` | 엄격한 읽기 전용 감사자 | 대시보드, 기록, 모니터링 상태, 사용량 요약, 개인정보가 없는 보고서 읽기 전용 | 변경, 실행, 내보내기, 관리 제어 불가 |

### 기존 역할 슬러그 변환

| 기존 슬러그 | 변환되는 표준 역할 |
| --- | --- |
| `administrador` | `admin` |
| `desarrollador` | `developer` |
| `contabilidad` | `finance` |
| `empleado` | `operator` |
| *인식되지 않는 모든 문자열* | `viewer`(안전을 위한 최소 권한) |

> **TIP: 27개 모듈 전체 매트릭스가 필요하신가요?**
모든 모듈 리소스 키, 작업 코드(`RCUDEAXKLM`), 엔드포인트 목록, 오류 카탈로그, MCP 도구 24개는 [API, 권한 매트릭스 및 MCP 참조](/verifik-ko/team-and-access/api-and-permissions-reference)를 참고하세요.

---

## 사용자 지정 역할 및 엔드포인트 정책

워크스페이스 관리자와 소유자는 모든 기본 제공 프리셋을 확인하고, 그중 하나를 복제해 시작점으로 삼거나, 엔드포인트별 URL 정책(`mode: "all" | "allowlist" | "blocklist"`)을 적용한 사용자 지정 역할을 만들 수 있습니다.

#### cURL

```bash
# 1. Inspect the live catalog (resources, actions, built-in presets, custom roles)
curl -X GET https://api.verifik.co/v2/client-roles/catalog \
  -H "Authorization: Bearer $VERIFIK_JWT"

# 2. Duplicate a built-in role preset (for example report_builder or operator)
curl -X POST https://api.verifik.co/v2/client-roles/report_builder/duplicate \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Senior Template Designer",
    "slug": "senior-template-designer",
    "description": "Designs SmartReport templates with export preview access"
  }'

# 3. Create a custom role with an endpoint allowlist policy
curl -X POST https://api.verifik.co/v2/client-roles \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Colombia KYC Reviewer",
    "basedOn": "compliance_officer",
    "allowAccessRequests": true,
    "requestableResources": ["smartReportsResults", "smartBusinessRecords"],
    "endpointPolicy": {
      "mode": "allowlist",
      "features": ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"]
    }
  }'
```

#### JavaScript

```javascript
const headers = {
  Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
  "Content-Type": "application/json",
};

// Create a country-restricted KYC Reviewer custom role
const response = await fetch("https://api.verifik.co/v2/client-roles", {
  method: "POST",
  headers,
  body: JSON.stringify({
    name: "Colombia KYC Reviewer",
    basedOn: "compliance_officer",
    allowAccessRequests: true,
    requestableResources: ["smartReportsResults", "smartBusinessRecords"],
    endpointPolicy: {
      mode: "allowlist",
      features: ["/v2/co/cedula", "/v2/co/runt/vehiculo", "/v2/smart-reports"],
    },
  }),
});

const { data } = await response.json();
console.log("Created role:", data._id);
```

---

## JIT(Just-in-Time) 접근 요청 및 취소

직원이 제한된 리소스에 접근하거나 하위 팀 예산이 소진되면 Verifik은 `canRequestAccess: true`와 함께 `403`을 반환합니다(`allowAccessRequests` 기본값이 `false`인 `report_builder`처럼 역할에서 비활성화된 경우는 제외).

1. **요청 제출(`POST /v2/staff-access-requests`)**: `type`은 `"resource_access"`, `"role_upgrade"`, `"budget_increase"`를 지원하며, 요청 기간은 `"24h"`, `"7d"`, `"30d"`, `"permanent"` 중 하나입니다.
2. **본인 요청 조회(`GET /v2/staff-access-requests/mine`)** 또는 **취소(`POST /v2/staff-access-requests/:id/cancel`)**.
3. **범위별 승인/거부**:
   - 워크스페이스 소유자와 `team.readAll` 권한이 있는 관리자는 워크스페이스의 모든 요청을 검토합니다.
   - `team_manager` 책임자는 자신의 하위 팀, 추가 팀, 하위 조직에 속한 직원의 요청**만** 승인하거나 거부할 수 있습니다(그 외에는 `403 team_out_of_scope`).
4. **즉시 취소**:
   - 임시 권한을 즉시 만료시키려면 `POST /v2/staff-access-requests/:id/revoke`(또는 `DELETE /v2/staff/:id/grants/:grantId`)를 호출하세요.
   - `POST /v2/staff/:id/revoke-session`을 호출하면 해당 직원의 `JWTPhrase`가 교체되고 활성 상태의 모든 직원 JWT가 즉시 무효화됩니다.

#### cURL

```bash
# Staff submits a 7-day temporary access request
curl -X POST https://api.verifik.co/v2/staff-access-requests \
  -H "Authorization: Bearer $STAFF_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "type": "resource_access",
    "requestedResource": "smartReportsResults",
    "requestedAction": "read",
    "requestedDuration": "7d",
    "reason": "Temporary incident audit for Colombia November batch"
  }'

# Team Manager or Admin approves or revokes the request
curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/approve \
  -H "Authorization: Bearer $MANAGER_JWT" \
  -H "Content-Type: application/json" \
  -d '{"reviewNotes": "Approved for Q4 reconciliation"}'

curl -X POST https://api.verifik.co/v2/staff-access-requests/<REQUEST_ID>/revoke \
  -H "Authorization: Bearer $MANAGER_JWT"
```

#### JavaScript

```javascript
// Approve a pending access request as a Team Manager or Admin
await fetch(
  `https://api.verifik.co/v2/staff-access-requests/${requestId}/approve`,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.MANAGER_JWT}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ reviewNotes: "Approved for Q4 reconciliation" }),
  }
);

// Immediately revoke a staff member's active JWT sessions
await fetch(`https://api.verifik.co/v2/staff/${staffId}/revoke-session`, {
  method: "POST",
  headers: { Authorization: `Bearer ${process.env.MANAGER_JWT}` },
});
```

---

## 변경 불가능한 RBAC 및 팀 감사 기록

보안에 민감한 모든 변경은 행위자 신원, 대상 리소스, 하위 팀 컨텍스트, IP 주소, 사용자 에이전트, 구조화된 변경 내역 메타데이터를 담은 변경 불가능한 `StaffAuditLog` 문서로 기록됩니다.

- **엔드포인트**: `GET https://api.verifik.co/v2/staff-audit-logs`
- **필요한 권한**: `team.read`
- **범위별 가시성**: 전체 관리자(`team.readAll`)는 워크스페이스의 모든 로그를 볼 수 있고, `team_manager` 호출자는 자신이 관리하는 하위 팀(`team` + `additionalTeams` + 하위 조직)과 관련되거나 본인이 발생시킨 이벤트만 볼 수 있습니다.
- **쿼리 매개변수**:
  - `team`: 하위 팀 ObjectId로 필터링
  - `action`: 정확한 이벤트 작업으로 필터링(예: `staff.update`, `staff.invite`, `team.create`, `team.api_key_create`, `access_request.approve`, `smart_report.signed_download`)
  - `resourceType`: `staff` | `team` | `clientRole` | `staffAccessRequest` | `clientSettings` | `smartReport` | `smartReportTemplate` | `batchConfiguration`
  - `startDate`, `endDate`: ISO-8601 날짜/시간 범위
  - `page`, `limit`: 페이지 매김(`limit <= 200`)
  - `format`: `json`(기본값) 또는 `csv`(스프레드시트 수식 접두사 `=`, `+`, `-`, `@`, 탭, CR 무력화)

```json
{
  "data": [
    {
      "_id": "6741f09a2b3c4d5e6f708111",
      "client": "674011112222333344445555",
      "team": "6740aaaa1111222233334444",
      "actorType": "staff",
      "actorEmail": "latam-lead@company.com",
      "action": "access_request.approve",
      "resourceType": "staffAccessRequest",
      "resourceId": "6741ef102b3c4d5e6f708001",
      "ipAddress": "198.51.100.12",
      "createdAt": "2026-11-27T18:22:10.412Z"
    }
  ],
  "meta": { "page": 1, "limit": 50, "total": 1 }
}
```

## 다음 단계

- [하위 팀, 계층 구조 및 범위별 가시성](/verifik-ko/team-and-access/sub-teams-and-visibility)
- [다국가 엔터프라이즈 설정 가이드](/verifik-ko/team-and-access/multi-country-setup-guide)
- [API, 전체 매트릭스 및 MCP 참조](/verifik-ko/team-and-access/api-and-permissions-reference)
