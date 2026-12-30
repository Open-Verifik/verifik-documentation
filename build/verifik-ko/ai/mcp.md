# AI 및 MCP

> OAuth 2.1 또는 Bearer MCP를 통해 Antigravity, Claude Code, Cursor, VS Code Copilot, Claude Desktop, Windsurf, Codex, ChatGPT, Zed를 Verifik의 검증 카탈로그, SmartEnroll, SmartScan, 문서 라이브니스, 웹훅, MCP Apps에 연결하세요.
> Canonical docs: https://docs.verifik.co/verifik-ko/ai/mcp/

Verifik은 실제 운영 중인 검증 플랫폼을 **Model Context Protocol(MCP)** 으로 제공합니다. 신원, 기업, 교통·차량, 신원 조회, OCR을 위한 **51개국 240개 이상의 문서화된 국가별 엔드포인트**와 함께 SmartEnroll + HumanID, 문서 라이브니스, SmartScan, 웹훅, SmartFleet, 통합 요금제, 글로벌 부정적 언론 보도, Reports B2C, 대화형 MCP Apps를 위한 **40개 이상의 선별 도구 및 플랫폼 도구**가 포함됩니다.

MCP 서버는 계정에 활성화된 API를 정확히 찾아내고, **OAuth 2.1 브라우저 로그인(PKCE + Dynamic Client Registration)** 과 **Bearer API 토큰**을 모두 지원하며, 도구 인수를 로컬에서 검증하고 기밀성 및 안전 가드레일을 자동으로 적용합니다.

> **TIP: 이식 가능한 Agent Skills와 원본 Markdown 문서도 필요하신가요?**
[Agent Skills 가이드](/verifik-ko/ai/skills)(`https://docs.verifik.co/skill.md`)를 읽거나 [`/llms.txt`](https://docs.verifik.co/llms.txt), [`/llms-api.txt`](https://docs.verifik.co/llms-api.txt), [`/openapi.json`](https://docs.verifik.co/openapi.json)을 가져오세요. 모든 문서 페이지에는 원본 `.md` 사본도 있습니다(예: [`/ai/mcp.md`](https://docs.verifik.co/ai/mcp.md)).

## 원클릭 설치 및 대화형 구성 도구

**OAuth 2.1 브라우저 로그인** 또는 **Bearer 토큰**으로 호스팅형 Streamable HTTP(`https://mcp.verifik.co/mcp`)를 구성하거나, 로컬 stdio(`npx -y @verifik/mcp`)를 구성하세요. 구성을 복사하거나 원클릭 설정을 시작하기 전에 **읽기 전용 모드**를 켜고 국가 또는 `base_category`로 도구 목록을 좁힐 수 있습니다:

## 빠른 시작 연동 프롬프트

이 프롬프트를 **Antigravity**, **Cursor**, **Claude Code**, **VS Code Copilot** 또는 **Codex**에 붙여넣으면 에이전트가 Verifik의 무료 카탈로그 탐색 및 사람 승인 규칙을 자동으로 따릅니다:

---

## Authentication: OAuth 2.1 (PKCE + DCR) & Bearer Tokens

호스팅형 MCP 엔드포인트(`https://mcp.verifik.co/mcp`)는 두 가지 인증 방식을 지원합니다:

### 1. OAuth 2.1 브라우저 로그인(대화형 클라이언트에 권장)
최신 MCP 클라이언트(Antigravity, Claude Code, Cursor, VS Code, ChatGPT, Zed)는 **API 토큰을 직접 붙여넣지 않고도** `https://mcp.verifik.co/mcp`에 바로 연결할 수 있습니다. Verifik은 PKCE(`S256`)와 Dynamic Client Registration(DCR)을 지원하는 표준 OAuth 2.1 검색 메타데이터를 게시합니다:

- **보호된 리소스 메타데이터**: `GET https://mcp.verifik.co/.well-known/oauth-protected-resource`
- **인가 서버 메타데이터**: `GET https://mcp.verifik.co/.well-known/oauth-authorization-server`
- **OAuth 엔드포인트**: `/oauth/register`(DCR), `/oauth/authorize`(PKCE 브라우저 동의), `/oauth/token`(코드 교환 및 갱신)
- **범위**:
  - `mcp:read` — 읽기 전용 접근(카탈로그 탐색, 계정 상태, 프로젝트/스캔/웹훅/요금제 목록 조회, 데이터를 변경하는 도구는 차단)
  - `mcp:verify` — 전체 검증 및 관리 접근(실제 KYC/KYB 조회, 문서 라이브니스, SmartEnroll/웹훅 관리)
  - `mcp:sandbox` — 지원되는 경우 실행을 샌드박스/비과금 테스트 모드로 제한

### 2. Bearer API 토큰(헤드리스, CI 및 로컬 stdio)
서버 간 에이전트, CI 작업 또는 로컬 stdio(`npx -y @verifik/mcp`)의 경우:
1. [Smart-Agent API 토큰](https://ai.verifik.co/settings/api-key)(**Settings → API Tokens**)을 열고 토큰을 만드세요.
2. 호스팅형 HTTP 요청에는 `Authorization: Bearer `(또는 `x-api-key: `)을 전달하고, 로컬 stdio에서는 `VERIFIK_API_TOKEN`을 환경 변수로 내보내세요.
3. [결제 및 크레딧](https://ai.verifik.co/add-credits)에서 크레딧을 충전하거나 [비용 센터](https://ai.verifik.co/settings/cost-centers)로 지출 범위를 지정하세요.

> **WARNING: 유료 호출 전 사람의 승인**
먼저 무료 계정 및 카탈로그 확인(`verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature`)부터 시작하고, 크레딧을 소모하는 프로덕션 검증을 실행하기 전에 사람의 명시적 승인(`AWAITING_HUMAN`)을 받으세요. `VERIFIK_API_TOKEN`은 절대 커밋하거나 출력하지 마세요.

---

## AI 클라이언트 연결(9개 클라이언트)

#### Antigravity 플러그인

별도 구성 없이 설정하려면 **Antigravity Marketplace**에서 공식 **Verifik** 플러그인을 설치하세요:
- 원클릭 **OAuth 2.1 브라우저 로그인**을 지원하는 사전 구성된 호스팅형 MCP(`https://mcp.verifik.co/mcp`)
- KYC/KYB, 문서 라이브니스, SDK 연동용 **Agent Skills** 내장
- 두 가지 대화형 **Verifik MCP Apps**(`ui://verifik/workbench.html` 및 `ui://reports/vehicle-report.html`) 기본 렌더링 지원

또는 Antigravity MCP 구성에 직접 추가하세요:

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp"
    }
  }
}
```

#### Claude Code

명령어 하나로 OAuth 2.1 브라우저 로그인을 통해 연결하세요:

```bash
claude mcp add --transport http verifik https://mcp.verifik.co/mcp
```

또는 선택적인 국가/카테고리 필터와 함께 Bearer API 토큰을 전달하세요:

```bash
export VERIFIK_API_TOKEN="YOUR_API_TOKEN"
claude mcp add --transport http verifik "https://mcp.verifik.co/mcp?country=Colombia,Mexico&base_category=identity,business" \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### Cursor

위의 구성 생성기에서 **Install in Cursor**를 클릭하거나 `~/.cursor/mcp.json`(또는 `.cursor/mcp.json`)에 Verifik을 추가하세요:

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

OAuth 2.1 대신 Bearer 토큰을 사용하려면 `"headers": { "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN" }`를 포함하거나 로컬 stdio(`"command": "npx"`, `"args": ["-y", "@verifik/mcp"]`)로 전환하세요.

#### VS Code Copilot

위의 **Install in VS Code**를 클릭하거나 `.vscode/mcp.json`을 저장하세요(OAuth 2.1은 비밀 값을 입력하지 않아도 바로 작동합니다):

```json
{
  "servers": {
    "verifik": {
      "type": "http",
      "url": "https://mcp.verifik.co/mcp"
    }
  }
}
```

대신 Bearer 토큰으로 인증하려면 `verifikToken`용 `"promptString"` 입력과 `"headers": { "Authorization": "Bearer ${input:verifikToken}" }`를 추가하세요.

#### Claude Desktop

**Settings → Connectors**에서 `https://mcp.verifik.co/mcp`를 사용해 원격 MCP(OAuth 2.1)로 연결하거나, `claude_desktop_config.json`에서 로컬 stdio 서버를 구성하세요:

```json
{
  "mcpServers": {
    "verifik": {
      "command": "npx",
      "args": ["-y", "@verifik/mcp"],
      "env": {
        "VERIFIK_API_TOKEN": "YOUR_API_TOKEN",
        "VERIFIK_API_BASE": "https://api.verifik.co"
      }
    }
  }
}
```

#### Windsurf

**Settings → Cascade → MCP Servers**를 열고 `mcp_config.json`에 Verifik을 추가하세요:

```json
{
  "mcpServers": {
    "verifik": {
      "serverUrl": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

#### Codex

`~/.codex/config.toml`에 Verifik MCP를 등록하세요:

```toml
[mcp_servers.verifik]
url = "https://mcp.verifik.co/mcp"
bearer_token_env_var = "VERIFIK_API_TOKEN"
```

또는 stdio를 통해 로컬에서 실행하세요:

```toml
[mcp_servers.verifik]
command = "npx"
args = ["-y", "@verifik/mcp"]

[mcp_servers.verifik.env]
VERIFIK_API_TOKEN = "YOUR_API_TOKEN"
VERIFIK_API_BASE = "https://api.verifik.co"
```

#### ChatGPT

1. ChatGPT의 **Settings → Connectors / Apps**(Developer Mode)에서 **Create Connector**를 클릭하세요.
2. Streamable HTTP MCP 서버 URL을 입력하세요:
   ```text
   https://mcp.verifik.co/mcp
   ```
3. **OAuth**(PKCE + DCR을 통한 자동 브라우저 로그인)를 선택하거나 `VERIFIK_API_TOKEN`으로 **Bearer** 인증을 구성하세요.

#### Zed

Zed `settings.json`의 `context_servers` 아래에 Verifik을 추가하세요:

```json
{
  "context_servers": {
    "verifik": {
      "url": "https://mcp.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_VERIFIK_API_TOKEN"
      }
    }
  }
}
```

또는 `"command": { "path": "npx", "args": ["-y", "@verifik/mcp"], "env": { "VERIFIK_API_TOKEN": "YOUR_API_TOKEN" } }`를 설정하여 stdio로 로컬에서 실행하세요.

---

## 선별 도구 모음 및 플랫폼 도메인별 도구 모음

`mcp.verifik.co/mcp`는 계정의 **51개국 240개 이상의 문서화된 국가별 엔드포인트**를 동적으로 프록시할 뿐 아니라, 선별된 전용 도구 모음과 도메인별 도구 모음도 제공합니다:

| 도메인 | 제공 도구 | 주요 내용 |
| --- | --- | --- |
| **계정 및 카탈로그 탐색(무료)** | `verifik_account_status`, `verifik_list_catalog`, `verifik_get_feature` | 활성 통합 구독 등급, 크레딧 잔액, 샌드박스 모드, 정확한 스키마, 실시간 크레딧 비용 확인 |
| **신원, 기업 및 부정적 보도** | `verifik_verify_citizen`, `verifik_verify_company`, `verifik_adverse_media`, `verifik_compliance_brief` | 안내형 KYC/KYB 심사 + 글로벌 부정적 보도(`GET /v2/media/google-rss` 및 콜롬비아 `GET /v2/co/media/adverse`) |
| **문서 라이브니스 및 포렌식** | `verifik_document_liveness`, `verifik_list_document_liveness`, `verifik_get_document_liveness`, `verifik_delete_document_liveness` | 표준 `screenReplayCalibration`, 파이프라인별 보정(`printedCopy`, `portraitSubstitution`, `digitalManipulation`), 품질 플래그, `documentValidationId`를 통한 SmartScan 재실행 |
| **SmartEnroll 및 HumanID** | `verifik_list_projects`, `verifik_get_project`, `verifik_create_project`, `verifik_update_project`, `verifik_seed_demo_project`, `verifik_list_project_flows`, `verifik_get_project_flow`, `verifik_update_project_flow`, `verifik_list_app_registrations`, `verifik_get_app_registration`, `verifik_app_registration_stats`, `verifik_sync_app_registration`, `verifik_resend_enrollment_link` | SmartEnroll 플로우(`documents.documentLiveness`, `humanAuthn`, `liveness.kycType`, `storage.provider`, `onboardingSettings`)의 완전한 프로그래밍 방식 설정, `adminOverride`, 등록 링크 재전송 |
| **SmartScan 문서 기록** | `verifik_list_document_scans`, `verifik_document_scans_summary`, `verifik_get_document_scan`, `verifik_manual_verify_scan`, `verifik_manual_name_review` | `status`, `documentType`, `hasDocumentLiveness`, `livenessStatus`(`live`/`spoof`/`none`)로 스캔을 검색 및 필터링하고, KPI를 확인하고, 수동 검토를 처리 |
| **핵심 웹훅 및 전송 로그** | `verifik_list_webhooks`, `verifik_get_webhook`, `verifik_create_webhook`, `verifik_update_webhook`, `verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_test_webhook`, `verifik_list_webhook_events`, `verifik_get_webhook_event`, `verifik_resend_webhook_event` | `/v2/webhooks`, 이벤트 필터, 서명된 `POST /v2/webhooks/test`, 무중단 시크릿 교체, 전송 재시도 관리 |
| **통합 요금제 및 SmartFleet** | `verifik_list_subscription_plans`, `verifik_get_my_subscription`, `verifik_fleet_list_assets`, `verifik_fleet_list_alerts`, `verifik_fleet_list_watch_rules` | 통합 글로벌 요금제(`SmartBasic`–`SmartEnterprise`), 적용 중인 할인, SmartFleet 자산/알림/규칙 확인 |
| **Reports B2C** | 모델용 도구 15개 + 앱 전용 UI 도우미 4개 | B2C 차량/개인 보고서 상품 검색, 주문 생성, 상태 확인, PDF 내보내기, 대화형 보고서 렌더링 |

### 대화형 MCP Apps

**MCP Apps UI** 사양을 지원하는 MCP 호스트(Antigravity, Claude Desktop 등)는 Verifik 도구가 반환하는 대화형 시각 화면을 자동으로 렌더링합니다:

- **Verifik Verification Workbench(`ui://verifik/workbench.html`)**: KYC/KYB 검증 카드, 문서 라이브니스 포렌식 파이프라인 점수, 계정 상태를 확인하는 대화형 검사 패널입니다.
- **Vehicle Report Viewer(`ui://reports/vehicle-report.html`)**: Reports B2C 조회를 위한 풍부한 대화형 차량 종합 자료입니다(등록, 보험, 검사, 벌금, 공유 가능한 PDF 내보내기).

---

## 안전한 탐색 플로우

모든 에이전트가 다음 6단계 순서를 따르도록 지시하세요:

1. **`verifik_account_status`**(무료)를 호출하여 요금제 등급, 크레딧 잔액, 샌드박스 모드를 확인하세요.
2. **`verifik_list_catalog`**(무료)를 호출하고 `country`, `baseCategory`, `code` 또는 `smartCheckOnly`로 필터링하세요.
3. 선택한 기능 코드로 **`verifik_get_feature`**(무료)를 호출하세요.
4. 정확한 HTTP 메서드, 입력 JSON Schema, 크레딧 비용을 확인하세요.
5. 크레딧을 소모하는 첫 요청 전에 사람의 명시적 승인(`AWAITING_HUMAN`)을 요청하세요.
6. 검증된 도구 호출을 실행하고, 원본 문서나 토큰을 로그에 남기지 않으면서 개인정보를 안전하게 처리하세요.

## 안전 플래그 및 요청별 범위 필터

**호스팅형 Streamable HTTP**와 **로컬 stdio** 모두 노출되는 도구 범위를 좁혀 더 빠르고 정확하게 도구를 선택할 수 있습니다:

| 필터 | 로컬 stdio 환경 변수 | 호스팅 HTTP 쿼리 / 헤더 | 유효한 값 / 효과 |
| :--- | :--- | :--- | :--- |
| **읽기 전용 모드** | `VERIFIK_MCP_READ_ONLY=true` | `?read_only=1` or `x-verifik-read-only: true` | 데이터를 변경하는 모든 도구(`POST`, `PUT`, `PATCH`, `DELETE`) 비활성화 |
| **국가 필터** | `VERIFIK_MCP_COUNTRY=Colombia,Mexico` | `?country=Colombia,Mexico` or `x-verifik-country` | 카탈로그 도구를 선택한 국가로 제한 |
| **카테고리 필터** | `VERIFIK_MCP_BASE_CATEGORY=identity,transit` | `?base_category=identity,transit` or `x-verifik-base-category` | 정확한 카탈로그 카테고리: `identity`, `business`, `transit`, `background_check`, `verification`, `OCR` |
| **기능 허용 목록** | `VERIFIK_MCP_CODES=code_1,code_2` | `?codes=code_1,code_2` or `x-verifik-codes` | 명시적으로 승인된 기능 코드만 노출 |
| **SmartCheck 전용** | `VERIFIK_MCP_SMARTCHECK_ONLY=true` | `?smartcheck_only=1` or `x-verifik-smartcheck-only: true` | 카탈로그 도구를 SmartCheck 지원 출처로 제한 |

- **파괴적 작업 보호**: 파괴적 도구(`verifik_delete_webhook`, `verifik_rotate_webhook_secret`, `verifik_delete_document_liveness`, `face_recognition_persons_delete`)는 `confirm: true`와 사용자의 명시적 승인이 필요합니다.
- **압축된 출력**: 에이전트의 컨텍스트 창을 보호하기 위해 너무 큰 base64 blob과 바이너리 페이로드는 자동으로 압축됩니다.

---

## Verifik MCP 제공 영역

Verifik은 서로 다른 두 가지 MCP 엔드포인트를 제공합니다. 작업 흐름에 맞는 것을 선택하세요:

| 서버 | 엔드포인트 | 범위 |
| :--- | :--- | :--- |
| **Verifik 플랫폼 및 공개 카탈로그 MCP** | `https://mcp.verifik.co/mcp` | OAuth 2.1 + Bearer, 51개국 240개 이상의 문서화된 국가별 엔드포인트 + SmartEnroll/HumanID, SmartScan, 문서 라이브니스, 웹훅, SmartFleet, 통합 요금제, Reports B2C, MCP Apps |
| **SmartReports MCP** | `https://ai.verifik.co/mcp` | SmartReports 및 Smart-Agent의 배치/PDF 보고서 오케스트레이션 워크플로 전용(도구 11개) |

[SmartReports MCP 및 AI 에이전트](/verifik-ko/smart-reports/mcp-and-ai-agents)는 SmartReports 워크플로에만 사용하세요. 한 엔드포인트를 다른 엔드포인트로 대체하지 마세요.

## 다음 단계

- [Verifik Agent Skills 설치(`skill.md` + 도메인별 모듈형 스킬)](/verifik-ko/ai/skills)
- [Smart-Agent에서 프로덕션 API 토큰 만들기](https://ai.verifik.co/settings/api-key)
- [SmartCheck Playground에서 엔드포인트를 대화형으로 테스트하기](https://ai.verifik.co/postman)
- [SmartReports MCP 가이드 보기](/verifik-ko/smart-reports/mcp-and-ai-agents)
- [OpenAPI 3.1.0 사양 확인하기](https://docs.verifik.co/openapi.json)
- [GitHub에서 `@verifik/mcp` 살펴보기](https://github.com/Open-Verifik/verifik-mcp)
