# 촬영 가이드라인, 요금, 샌드박스 및 안정성

> 문서 라이브니스의 이미지 입력 규칙, 촬영 UX 모범 사례, 품질 권고 경고, 요금제별 가격, 샌드박스 모드 테스트, 25초 fail-fast 보장, 데이터 보관 안내.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/document-liveness/capture-pricing-and-reliability/

엔지니어링, 제품, 규정 준수 팀이 높은 통과율, 예측 가능한 청구, 안정적인 프로덕션 동작을 위해 문서 라이브니스를 설정하는 데 필요한 모든 내용입니다.

---

## 1. 이미지 입력 요구 사항 및 전처리

| 규칙 | 사양 | 위반 시 오류 |
| :--- | :--- | :--- |
| **입력 유형** | 원시 Base64 문자열, `data:image/...;base64,...` 데이터 URI 또는 허용 목록에 있는 Verifik HTTPS URL(`cdn.verifik.co`, `storage.verifik.co`, Verifik DigitalOcean Spaces) | `400:invalid_image_url` (SSRF 방지를 위해 허용 목록에 없거나 HTTPS가 아닌 URL은 거부됨) |
| **지원 형식** | `JPEG`, `PNG`, `WebP`, `HEIC` / `HEIF` | `400:INVALID_IMAGE_FORMAT` |
| **최대 페이로드 크기** | 디코딩된 원본 이미지 바이트 기준 **`8 MB`** | `413:IMAGE_TOO_LARGE` |
| **해상도 처리** | 가장 긴 변이 `<= 1536 px`인 이미지는 미세한 무아레, 하프톤, 접합부 디테일이 흐려지지 않도록 원본 그대로 유지되며, 더 큰 사진은 자동으로 `<= 1536 px`로 축소됩니다 | 자동 처리 |
| **URL 다운로드 제한 시간** | 연결, 헤더, 전체 응답 본문을 포함하는 엄격한 **10초** 제한(리디렉션 0회) | `400:image_fetch_failed` |

### 촬영 UX 모범 사례

촬영 품질이 높으면 사기 적발률을 높게 유지하면서 오거부를 최소화할 수 있습니다:

- 평평하고 무광이며 대비가 뚜렷한 표면에 문서를 놓고 **프레임의 65~85%를 채우세요**(흰색 카드 뒤에 흰 종이를 두지 마세요).
- **네 모서리가 모두 프레임 안에 들어오게 하세요**. 가장자리가 지나치게 잘리면 `DOCUMENT_CROPPED`가 발생하고 인쇄 사본 감지에 필요한 가장자리 두께 단서가 가려집니다.
- **고르고 은은한 조명을 사용하세요**. 사진이나 홀로그램 영역에 카메라 플래시를 직접 비추지 마세요.
- **메신저 앱 압축을 피하세요** — 미세 질감을 흐리게 하는 WhatsApp/Telegram 재압축 사본 대신 카메라 원본 JPEG를 직접 전송하세요.
- **사용자에게 모니터에 띄운 스크린샷이나 PDF를 촬영하도록 안내하지 마세요**. 화면 재촬영 감지는 바로 그런 경우를 잡아내도록 보정되어 있습니다.

---

## 2. 참고용 품질 경고 및 무시 플래그

네 가지 사기 검사와 함께 문서 라이브니스는 두 가지 촬영 품질 항목을 평가합니다:

| 경고 코드 | 의미 | 숨김 플래그 |
| :--- | :--- | :--- |
| `DOCUMENT_CROPPED` | 신분증의 모서리나 가장자리가 하나 이상 잘리거나 지나치게 꽉 차게 촬영된 것으로 보임 | `ignoreDocumentCroppedValidation: true` |
| `COLORLESS_DOCUMENT` | 이미지가 단색 또는 회색조로 보임(흑백 복사본이나 채도가 낮은 스캔에서 흔함) | `ignoreColourLessValidation: true` |
| `FORENSIC_REPORT_UNAVAILABLE` | `includeForensicReport: true`를 요청했고 라이브니스 판정은 성공했으나, 포렌식 보고서 단계가 요청을 중단하지 않고 실패함 | 해당 없음(정보용) |

> **INFO: 경고는 권고용입니다**
`DOCUMENT_CROPPED`와 `COLORLESS_DOCUMENT`는 `aggregateWarnings`와 파이프라인별 경고 배열에 나타나며, **그 자체만으로 `isLive`를 `false`로 바꾸지는 않습니다**. UI에서 재촬영을 부드럽게 안내하거나 검토자에게 애매한 사례를 표시하는 데 활용하세요.

---

## 3. 문서별 및 요금제별 가격

문서 라이브니스는 네 가지 검증 파이프라인을 모두 포함하는 **문서당 단일 가격**을 적용합니다. 활성화한 파이프라인마다 이 가격의 4분의 1이 부과됩니다(`chargesCount` = `1`~`4`). 가격은 현재 이용 중인 Verifik Smart 요금제에 맞춰 자동으로 조정됩니다:

| 요금제 | 문서당 가격 | 검사 1개 | 검사 2개 | 검사 3개 | 검사 4개 전체 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **종량제(정가)** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** *(월간 / 연간)* | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** *(월간 / 연간)* | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** *(월간 / 연간)* | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** *(월간 / 연간)* | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

### 과금 규칙

- **`includeForensicReport: true`에는 별도 요금이 없습니다**. 활성화한 파이프라인에 대해서만 지불합니다.
- **사전 잔액 확인**: 평가를 실행하기 전에 API는 더 적은 파이프라인을 활성화한 경우에도 계정 크레딧(해당하는 경우 하위 팀 예산 한도 포함)이 전체 문서 한 건의 가격을 충당하는지 확인합니다. 요금은 활성화한 파이프라인에 대해서만 부과됩니다. 부족하면 `409:insufficient_credits`로 즉시 거부됩니다(`$0` 부과).
- **검사를 실행할 수 없는 경우 크레딧 반환**: Verifik이 주 출처를 조회할 수 없거나(예: `503` 또는 25초 시간 초과) 요청이 출처에 도달하기 전에 거부되면(`400`, `409`, `413`, `422`) 크레딧이 반환되므로 해당 호출의 비용은 `$0`입니다. 출처에 검사를 요청한 후에는 크레딧이 차감됩니다.
- **최소 하나의 파이프라인 필요**: 네 개의 `validate*` 불리언을 모두 `false`로 설정하고 엔드포인트를 호출하면 `409:At least one validation must be selected`가 반환됩니다.

---

## 4. 샌드박스 모드(무료 연동 테스트)

계정이나 토큰이 **샌드박스 모드**(`sandboxMode` / `mode: "sandbox"`)로 작동하면 `POST /v2/document-liveness`는 실제 처리를 건너뛰고 항상 결정적인 결과를 반환합니다:

- **`$0.00` 크레딧 차감** — 잔액이 필요 없고 크레딧 원장 항목도 생성되지 않습니다.
- **데이터베이스 및 객체 스토리지 쓰기 없음** — `DocumentLiveness` 문서가 저장되지 않고 이미지도 업로드되지 않습니다.
- **실제 API 규격과 완전히 동일** — 현실적인 `200 OK` 점수, 보정 값, `chargesCount`, `decisionConfidence`, `rawResponse.sandbox: true`를 반환하며, `includeForensicReport: true`를 전달하면 완전한 구조의 `forensicAnalysis` 페이로드도 반환합니다.
- 필수 매개변수(`image`, 최소 하나의 `validate*` 플래그, HTTP/HTTPS URL 제공 시 허용 목록 URL 형식)는 그대로 검증하므로 CI 테스트에서 실제 연동 버그를 잡아낼 수 있습니다.

---

## 5. 지연 시간, 빠른 실패 한도 및 재시도 전략

문서 라이브니스는 엄격한 실제 경과 시간 제한을 적용하므로 업스트림 성능이 저하되어도 결제나 온보딩 화면이 멈추지 않습니다:

| 지표 / 한도 | 값 | 동작 |
| :--- | :--- | :--- |
| **일반적인 지연 시간(판정만)** | `~0.5–1.5 s` | 활성화된 모든 파이프라인을 한 번의 요청으로 평가 |
| **일반적인 지연 시간(포렌식 보고서 포함)** | `~5.0–6.5 s` | 판정 호출 후 구조화된 포렌식 분석 수행 |
| **이미지 URL 가져오기 한도** | `10 s` 후 강제 중단 | 연결, 헤더, 느리게 조금씩 전송되는 응답 본문까지 포함 |
| **전체 검사 제한 시간** | 최대 `25 s` 제한 | 엣지 프록시 시간 제한보다 훨씬 짧게 유지되며, `503:document_liveness_unavailable`로 깔끔하게 실패합니다 |
| **클라이언트 연결 끊김 보호** | 즉시 중단 | 완료 전에 클라이언트가 HTTP 연결을 닫으면 저장과 크레딧 차감이 수행되지 않습니다 |

### 권장 클라이언트 재시도 정책

- `503`(`document_liveness_unavailable`)에는 지터를 적용한 지수 백오프로 **재시도하세요**(예: 1초/3초 후 1~2회 재시도). 실패한 호출은 청구되지 않으므로 `503`을 재시도해도 이중 청구될 염려가 없습니다.
- `400`, `401`, `403`, `409`, `413`, `422`에는 **재시도하지 마세요**. 먼저 입력값, 이미지 크기, 토큰 또는 크레딧 잔액을 수정하세요.
- HTTP 클라이언트 시간 제한을 표준 검사는 최소 **`15 s`**, `includeForensicReport: true`인 경우 최소 **`30 s`**로 설정하세요.

---

## 6. 개인정보 보호, 데이터 보관 및 이미지 저장

- **`saveImage: false`(기본값)**: 문서 이미지는 메모리에서만 분석되며 객체 스토리지에 **절대 업로드되지 않습니다**.
- **`saveImage: true`**: 이미지는 **평가가 성공한 후에만** 비공개 객체 스토리지에 업로드되며(오류 시 개인 식별 정보가 남는 것을 방지), 계정의 [데이터 보관](/verifik-ko/smartenroll/data-retention) 정책이 적용됩니다.
- **비공개 사전 서명 URL**: 저장된 `imageUrl` 값은 `GET /v2/document-liveness`와 `GET /v2/document-liveness/{id}`에서 유효 시간이 제한된 사전 서명 URL로 제공됩니다.
- **삭제권**: [`DELETE /v2/document-liveness/{id}`](/verifik-ko/resources/delete-a-document-liveness)를 호출하면 데이터베이스 레코드와 저장된 이미지 객체가 모두 스토리지에서 삭제됩니다.
- **테넌트 및 RBAC 격리**: 레코드는 소유 클라이언트(또는 활성 플로우의 `appRegistration`)로 엄격히 제한됩니다. 직원이 검사를 실행하려면 `document-liveness` / SmartEnroll / SmartCheck 권한이 필요합니다.

---

## 7. AI 에이전트(MCP)로 문서 라이브니스 사용하기

Verifik의 호스팅 MCP 서버(`https://mcp.verifik.co/mcp`, OAuth 2.1 또는 Bearer 인증)와 로컬 패키지(`npx -y @verifik/mcp`)는 전체 스키마 검증과 계정별 가격 메타데이터를 갖춘 엄선된 문서 라이브니스 도구를 제공합니다:

- **`verifik_document_liveness`**: 표준 `screenReplayCalibration`, 파이프라인별 보정(`printedCopyCalibration`, `portraitSubstitutionCalibration`, `digitalManipulationCalibration`), 품질 플래그(`ignoreDocumentCroppedValidation`, `ignoreColourLessValidation`), `saveImage`, 선택적 `includeForensicReport`, 기존 SmartScan 레코드에 라이브니스를 다시 실행하기 위한 `documentValidationId`로 문서 라이브니스를 실행합니다.
- **`verifik_list_document_liveness`**, **`verifik_get_document_liveness`**, **`verifik_delete_document_liveness`**: 과거 검사를 나열하거나, 상세 점수와 포렌식 결과를 확인하거나, 레코드를 영구 삭제합니다(`confirm: true`).
- 실제 호출을 실행하기 전에 먼저 `verifik_account_status`와 `verifik_get_feature`(`code: "document-liveness"`)를 무료로 호출하여 현재 요금제의 문서당 가격을 확인하고 사람의 승인을 받으세요.

Antigravity, Cursor, Claude Code, VS Code 또는 Zed를 연결하려면 [AI 및 MCP 설정 가이드](/verifik-ko/ai/mcp)를 참조하세요.
