# API, 권한 매트릭스 및 MCP 참조

> 27개 모듈 x 8개 역할의 전체 RBAC 권한 매트릭스, REST API 엔드포인트 레퍼런스, 구조화된 오류 카탈로그, 자동 접근 제어를 위한 24개 MCP 도구.
> Canonical docs: https://docs.verifik.co/verifik-ko/team-and-access/api-and-permissions-reference/

이 레퍼런스에서 Verifik Staff RBAC와 Sub-Teams의 모든 리소스 키, 액션 코드, REST API 엔드포인트, 구조화된 오류 응답, MCP 도구를 확인할 수 있습니다.

---

## 작업 코드 범례

Verifik은 **27개 리소스**와 **10개 세부 액션**에 걸쳐 `(resource, action)` 쌍별로 권한을 평가합니다:

| Code | 작업 키 | 의미 |
| --- | --- | --- |
| `R` | `read` | 대시보드, 기록, 설정 또는 로그 보기 |
| `C` | `create` | 새 기록, 초대, 팀, 프리셋 또는 실행 생성 |
| `U` | `update` | 기존 기록, 템플릿, 역할 또는 팀 정책 편집 |
| `D` | `delete` | 기록, 템플릿, 팀 삭제 또는 API 키 취소 |
| `E` | `execute` | 유료 실시간 조회, SmartScan, 생체 인증 또는 SmartBatch 실행 |
| `A` | `approve` | KYC 서류, KYB 기업, 알림 또는 JIT 접근 요청 승인/거부 |
| `X` | `export` | CSV/XLSX 보고서 내보내기, PDF 생성/전송/다운로드, 서명된 링크 발급 |
| `K` | `manageKeys` | API 키, 웹훅 시크릿 또는 워크스페이스 키 발급/관리 |
| `L` | `readAll` | 워크스페이스 전체에서 Sub-Team 읽기 격리(`teamScopedVisibility`) 우회 |
| `M` | `manageOwnTeam` | 소유/하위 팀의 멤버, 하위 팀, 예산, JIT 요청 관리 (`team_manager`) |

---

## 전체 기본 매트릭스: 리소스 27개 × 역할 8개

모든 열은 Verifik 권한 엔진의 `DEFAULT_MATRIX_CODES`와 일치합니다:

| 그룹 | 리소스 키 | 관리자 | 팀 관리자 | 규정 준수 | 개발자 | 재무 | 운영자 | 문서 작성자 | 뷰어 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **홈** | `home` | `RU` | `RU` | `R` | `R` | `R` | `R` | `R` | `R` |
| **SmartCheck** | `smartCheckPlayground` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | — |
| **SmartCheck** | `smartCheckLists` | `RCUDE` | `RCUDE` | `RCE` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartCheck** | `smartCheckHistory` | `RX` | `RX` | `RX` | `R` | `RX` | `R` | — | `R` |
| **SmartReports** | `smartReportsTemplates` | `RCUDX` | `RCUDX` | `RX` | `RCUDX` | — | `R` | `RCUDX` | `R` |
| **SmartReports** | `smartReportsBatch` | `RCUDEX` | `RCUDEX` | `RCEX` | `RCUDE` | — | `RCEX` | `RCUD` | `R` |
| **SmartReports** | `smartReportsResults` | `RX` | `RX` | `RX` | `R` | — | `RX` | — | `R` |
| **SmartFleet** | `smartFleetAssets` | `RCUDEX` | `RCUDE` | `RX` | `RCUDE` | — | `RCUE` | — | `R` |
| **SmartFleet** | `smartFleetRules` | `RCUDAX` | `RCUDA` | `RAX` | `RCUD` | — | `RA` | — | `R` |
| **SmartEnroll** | `smartEnrollProjects` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollRecords` | `RUDAX` | `RUAX` | `RUAX` | `RU` | — | `R` | — | `R` |
| **SmartEnroll** | `smartEnrollScan` | `RCUDE` | `RCUDE` | `RE` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartEnroll** | `smartEnrollBiometrics` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartBusiness** | `smartBusinessProjects` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **SmartBusiness** | `smartBusinessRecords` | `RUDAX` | `RUAX` | `RUAX` | `R` | — | `R` | — | `R` |
| **HumanAuthn** | `humanAuthn` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `R` | — | `R` |
| **Smart Access** | `smartAccess` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **Smart Link** | `smartLinks` | `RCUDE` | `RCUDE` | `R` | `RCUDE` | — | `RCE` | — | `R` |
| **SmartMonitor** | `smartMonitorStatus` | `RCUD` | `RCUD` | `R` | `RCUD` | — | `R` | — | `R` |
| **SmartMonitor** | `smartMonitorWebhooks` | `RCUDK` | `RCUD` | — | `RCUDK` | — | — | — | — |
| **SmartTools** | `smartTools` | `RCE` | `RCE` | — | `RCE` | — | `RCE` | — | — |
| **결제 및 요금제** | `billingCredits` | `RCUDX` | — | — | — | `RCUDX` | — | — | — |
| **결제 및 요금제** | `billingSubscriptions` | `RCUD` | — | — | — | `RCUD` | — | — | — |
| **결제 및 요금제** | `billingUsage` | `RCUDX` | `RX` | `R` | `R` | `RCUDX` | — | — | `R` |
| **개발자** | `apiKeys` | `RCDK` | — | — | `RCK` | — | — | — | — |
| **워크스페이스 및 팀** | `team` | `RCUDALM` | `RCUDAM` | — | — | — | — | — | — |
| **워크스페이스 및 팀** | `workspaceSettings` | `RUK` | `R` | `R` | `R` | `R` | `R` | `R` | `R` |

> **INFO: 소유자 전용 적용**
`workspaceSettings.delete`는 정규화 시 제거되며 어떤 Staff 역할(`admin` 포함)도 **절대** 가질 수 없습니다. 워크스페이스 설정을 삭제하려면 **Workspace Owner** 토큰이 필요합니다.

---

## REST API 엔드포인트 빠른 참조

기본 URL: `https://api.verifik.co` (Bearer JWT 사용 시 `/v2/...` 경로가 `https://ai.verifik.co`에서도 동일).

### 직원 및 세션

| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| `GET` | `/v2/staff/me/permissions` | 호출자의 유효 매트릭스, 팀, CECO 정책, 요청 정책 확인 |
| `GET` | `/v2/staff` | 워크스페이스 직원 목록 (`team_manager`는 범위 제한) |
| `POST` | `/v2/staff` | 직원 초대(`role`, `customRole`, `team`, `additionalTeams`) |
| `POST` | `/v2/staff/reinvite` | 직원 초대 이메일 재전송 |
| `GET` | `/v2/staff/:id` | 단일 직원 조회 |
| `PUT` | `/v2/staff/:id` | 역할, `team`, `additionalTeams` 또는 `customPermissions` 업데이트 |
| `POST` | `/v2/staff/:id/revoke-session` | 직원 `JWTPhrase`를 교체하여 모든 활성 토큰 무효화 |
| `DELETE` | `/v2/staff/:id/grants/:grantId` | 직원의 임시 권한 즉시 취소 |
| `DELETE` | `/v2/staff/:id` | 직원 삭제 |

### 사용자 지정 역할 및 시스템 카탈로그

| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| `GET` | `/v2/client-roles/resources` | 27개 리소스 정의와 10개 액션 모두 나열 |
| `GET` | `/v2/client-roles/catalog` | 리소스, 기본 역할 프리셋, 사용자 지정 역할 조회 |
| `GET` | `/v2/client-roles` | 테넌트의 사용자 지정 역할 나열 |
| `POST` | `/v2/client-roles` | 사용자 지정 역할 생성(`permissions`, `endpointPolicy`, `allowAccessRequests`) |
| `POST` | `/v2/client-roles/:id/duplicate` | 기본 프리셋 또는 사용자 지정 역할 복제 |
| `PUT` | `/v2/client-roles/:id` | 사용자 지정 역할 업데이트 |
| `DELETE` | `/v2/client-roles/:id` | 사용자 지정 역할 삭제 (재할당 선택 가능) |

### 하위 팀, 예산, API 키 및 할당

| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| `GET` | `/v2/teams` | Sub-Teams 나열 (`parentTeam`, 지출, 멤버 수) |
| `GET` | `/v2/teams/:id` | Sub-Team 상세 정보 표시 |
| `POST` | `/v2/teams` | 하위 팀 생성(`parentTeam`, `monthlyBudget`, CECO 잠금, `endpointPolicy`) |
| `PUT` | `/v2/teams/:id` | Sub-Team 설정, 멤버 또는 계층 업데이트 |
| `POST` | `/v2/teams/:id/boost` | 일회성 또는 매월 반복 예산 증액 추가 |
| `POST` | `/v2/teams/:id/api-keys` | Sub-Team 범위의 API 키 JWT 발급 (`{ clientId, teamId }`) |
| `POST` | `/v2/teams/:id/assign` | 리소스 일괄 할당 또는 `visibility: "workspace"` 설정 (`team.readAll`) |
| `DELETE` | `/v2/teams/:id` | 하위 팀 삭제(하위 조직 재연결, `additionalTeams` 정리) |

### 접근 요청, 감사 로그, CECO 및 서명된 링크

| 메서드 | 경로 | 설명 |
| --- | --- | --- |
| `POST` | `/v2/staff-access-requests` | JIT 요청 제출 (`resource_access`, `role_upgrade`, `budget_increase`) |
| `GET` | `/v2/staff-access-requests/mine` | 호출자가 제출한 접근 요청 나열 |
| `GET` | `/v2/staff-access-requests` | 워크스페이스/팀의 대기 중 및 과거 요청 나열 |
| `POST` | `/v2/staff-access-requests/:id/approve` | 요청을 승인하고 권한 또는 예산 증액 활성화 |
| `POST` | `/v2/staff-access-requests/:id/reject` | 대기 중인 요청 거부 |
| `POST` | `/v2/staff-access-requests/:id/cancel` | 본인의 대기 중인 요청 취소 |
| `POST` | `/v2/staff-access-requests/:id/revoke` | 승인된 임시 권한 즉시 취소 |
| `GET` | `/v2/staff-audit-logs` | 변경 불가능한 RBAC 및 팀 감사 추적 조회/내보내기 (`json` 또는 `csv`) |
| `PUT` | `/v2/client-settings/:id` | `staffAccessPolicy` 구성(`teamScopedVisibility`, `requireTeamApiKeys`) |
| `GET` / `POST` | `/v2/cost-centers` | 비용 센터(CECO) 나열 또는 생성 |
| `GET` | `/v2/usage/cost-center-statement` | CECO 및 하위 팀별 월간 사용 명세서(`json`, `csv`, `xlsx`) |
| `POST` | `/v2/smart-reports/:id/signed-link` | 단기 HMAC 서명 PDF 다운로드 URL 발급(최대 `86400`초) |
| `GET` | `/v2/smart-reports/:id/download` | PDF 다운로드 (HMAC `sig` + `exp` 쿼리 매개변수 또는 Bearer JWT) |

---

## 구조화된 오류 레퍼런스

| HTTP | 오류 `message` / 사유 | 발생 시점과 해결 방법 |
| --- | --- | --- |
| `403` | `insufficient_staff_permissions` | 호출자에게 `(resource, action)` 권한이 없습니다. `canRequestAccess` 불리언이 포함되어 UI/에이전트가 `POST /v2/staff-access-requests` 허용 여부를 알 수 있습니다 (`false`: `report_builder`). |
| `403` | `owner_only` | Workspace Owner 또는 SuperAdmin이 필요한 작업입니다 (예: `ClientSettings` 삭제). |
| `403` | `cannot_escalate_permissions` | Staff 사용자가 자신의 유효 권한 한도를 넘는 권한을 생성/할당하려 했습니다. |
| `403` | `team_out_of_scope` | 호출자의 `team` + `additionalTeams` + `parentTeam` 하위 범위를 벗어난 팀 간 읽기, 쓰기, 직원 초대 또는 요청 승인입니다. |
| `403` | `team_api_key_required` | 워크스페이스에 `staffAccessPolicy.requireTeamApiKeys: true`가 설정되어 있는데 호출자가 Sub-Team API 키 대신 일반 클라이언트 토큰을 사용했습니다. |
| `403` | `team_paused` | 대상 Sub-Team의 `status`가 `"paused"`입니다. 실행을 다시 활성화하려면 Sub-Team을 재개하세요. |
| `403` | `team_budget_exceeded` | `"hard"` 적용 방식에서 팀의 월 크레딧 한도에 도달했습니다. 페이로드에 `POST /v2/teams/:id/boost` 요청 또는 적용을 위한 메타데이터가 포함됩니다. |
| `403` | `team_feature_budget_exceeded` | 대상 팀의 엔드포인트별 접두사 한도(`featureBudgets`)에 도달했습니다. |
| `400` | `cost_center_not_allowed_for_team` | 요청한 `x-cost-center` 헤더가 Sub-Team의 `allowedCostCenters` / `defaultCostCenter`에 없으며 `enforceCostCenter: true`입니다. |

---

## AI 에이전트 및 MCP 연동 {#ai-agent--mcp-integration}

팀, 역할, Staff, 접근 요청, 감사 로그, 비용 센터, CECO 명세서, 서명된 링크의 모든 작업은 **`https://ai.verifik.co/mcp`** 에서 Bearer 인증 MCP 도구로 제공되므로 Claude, Cursor, Gemini, Grok 같은 에이전트가 여러 국가의 프로비저닝을 안전하게 자동화할 수 있습니다.

> **WARNING: MCP에서 Bearer JWT 필수**
`TeamRBAC` MCP 도구에는 본인의 Verifik Bearer JWT(`VERIFIK_JWT`)가 필요하며, 인증 없이 또는 익명 x402 청구 경로로 노출되지 않습니다.

#### Claude / Cursor / Gemini MCP 구성

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_JWT"
      }
    }
  }
}
```

#### 직접 JSON-RPC 호출

```bash
curl -X POST https://ai.verifik.co/mcp \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "tools/call",
    "params": {
      "name": "usage_cost_center_statement",
      "arguments": { "period": "2026-11", "format": "json" }
    }
  }'
```

### 24개 Team 및 RBAC MCP 도구 전체 카탈로그

| 범주 | MCP 도구 이름 | HTTP 매핑 | 용도 |
| --- | --- | --- | --- |
| **하위 팀** | `teams_list` | `GET /v2/teams` | Sub-Teams, 월 지출, 멤버 나열 |
| **하위 팀** | `teams_create` | `POST /v2/teams` | 하위 팀 생성(`parentTeam`, CECO 잠금, 예산, 정책) |
| **하위 팀** | `teams_update` | `PUT /v2/teams/{id}` | Sub-Team 계층, 예산, CECO 잠금 또는 멤버 업데이트 |
| **하위 팀** | `teams_delete` | `DELETE /v2/teams/{id}` | Sub-Team 삭제 (재할당 선택 가능) |
| **하위 팀** | `teams_assign_resources` | `POST /v2/teams/{id}/assign` | 자산 일괄 할당 또는 `visibility: "workspace"` 설정 |
| **하위 팀** | `teams_create_api_key` | `POST /v2/teams/{id}/api-keys` | `{ clientId, teamId }` Sub-Team API 키 JWT 발급 |
| **역할** | `roles_catalog` | `GET /v2/client-roles/catalog` | 리소스, 8개 시스템 프리셋, 사용자 지정 역할 가져오기 |
| **역할** | `roles_create` | `POST /v2/client-roles` | 테넌트 사용자 지정 역할 생성 |
| **역할** | `roles_update` | `PUT /v2/client-roles/{id}` | 기존 사용자 지정 역할 업데이트 |
| **역할** | `roles_duplicate` | `POST /v2/client-roles/{id}/duplicate` | 기본 프리셋 또는 사용자 지정 역할 복제 |
| **역할** | `roles_delete` | `DELETE /v2/client-roles/{id}` | 사용자 지정 역할 삭제 |
| **직원** | `staff_list` | `GET /v2/staff` | 워크스페이스/팀 직원 나열 |
| **직원** | `staff_invite` | `POST /v2/staff` | 역할, `team`, `additionalTeams`를 지정하여 직원 초대 |
| **직원** | `staff_update` | `PUT /v2/staff/{id}` | 역할, `team`, `additionalTeams` 또는 재정의 업데이트 |
| **직원** | `staff_my_permissions` | `GET /v2/staff/me/permissions` | 호출자의 유효 RBAC 매트릭스와 정책 확인 |
| **접근 요청** | `access_requests_list` | `GET /v2/staff-access-requests` | 대기 중 및 과거 JIT 접근 요청 나열 |
| **접근 요청** | `access_requests_approve` | `POST /v2/staff-access-requests/{id}/approve` | 요청을 승인하고 권한 또는 증액 활성화 |
| **접근 요청** | `access_requests_reject` | `POST /v2/staff-access-requests/{id}/reject` | 대기 중인 접근 요청 거부 |
| **접근 요청** | `access_requests_revoke` | `POST /v2/staff-access-requests/{id}/revoke` | 활성 임시 권한 즉시 취소 |
| **비용 센터** | `cost_centers_list` | `GET /v2/cost-centers` | 활성 CECO 코드 나열 |
| **비용 센터** | `cost_centers_create` | `POST /v2/cost-centers` | 비용 센터 코드 생성 |
| **사용량** | `usage_cost_center_statement` | `GET /v2/usage/cost-center-statement` | 월간 CECO + 하위 팀 명세서 내보내기(`json`/`csv`) |
| **감사** | `staff_audit_logs_list` | `GET /v2/staff-audit-logs` | 팀 범위의 변경 불가능한 RBAC 감사 이벤트 조회 |
| **SmartReports** | `smart_report_create_signed_link` | `POST /v2/smart-reports/{id}/signed-link` | 단기 HMAC 서명 PDF 링크 발급(최대 24시간) |
