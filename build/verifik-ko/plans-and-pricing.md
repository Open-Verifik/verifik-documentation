# 요금제 및 가격

> SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan, 문서 라이브니스를 포함하는 Verifik의 통합 글로벌 구독 요금제(Pay-as-you-go, SmartBasic, SmartPlus, SmartBusiness, SmartEnterprise)입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/plans-and-pricing/

Verifik은 **통합 글로벌 구독** 모델을 사용합니다. 워크스페이스 요금제 하나로 **모든 Verifik 제품**에서 호출당 할인이 적용되며, SmartCheck, SmartEnroll, SmartAccess, SmartFleet의 요금제를 따로 가입할 필요가 없습니다.

---

## 통합 글로벌 구독 등급

| 요금제 | 월간 | 연간 *(2개월 무료)* | 포함된 제품 | 추천 대상 |
| --- | ---: | ---: | --- | --- |
| **종량제** | **$0 / 월** | — | 모든 API를 정가로 이용(최소 크레딧 충전: `$10`) | 프로토타입, 소량 사용 팀, 테스트 |
| **SmartBasic** | **$129 / 월** | **$1,290 / 년** | SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan, 문서 라이브니스 | 성장 중인 앱과 초기 단계의 KYC/KYB |
| **SmartPlus** | **$299 / 월** | **$2,990 / 년** | 모든 제품, 더 큰 호출당 할인 및 우선 지원 | 확장 중인 핀테크, 모빌리티, 마켓플레이스 플랫폼 |
| **SmartBusiness** | **$649 / 월** | **$6,490 / 년** | 모든 제품, 대량 사용 단가 할인 및 전담 계정 지원 | 처리량이 많은 기업 검증 팀 |
| **SmartEnterprise** | **$1,300 / 월** | **$13,000 / 년** | 최대 호출당 할인(예: 문서 라이브니스 문서당 `$0.04`), 맞춤 SLA 및 기업 규정 준수 | 규제 대상 금융기관과 글로벌 차량 운영사 |

> **INFO: 플랫폼 전체를 위한 하나의 요금제**
통합 구독을 업그레이드하면 다음 제품의 호출당 단가가 자동으로 낮아집니다:
- **SmartCheck**: 51개국의 신원, 기업(KYB), 차량/교통, 신원 조회 엔드포인트 240개 이상(문서화됨)
- **SmartEnroll + HumanID**: 통합 영지식 HumanID 자격 증명을 사용하는 호스팅형 및 자체 호스팅형 KYC/KYB 등록
- **SmartAccess**: 비밀번호 없는 인증, 패스키, 매직 링크, MFA, OIDC 세션. **모든 요금제에서 매월 처음 50,000명은 무료**입니다([SmartAccess 가격](#smartaccess-pricing))
- **SmartFleet**: 차량과 운전자에 대한 지속적인 모니터링 규칙 및 알림
- **SmartScan (Scan Agent 및 Scan Prompt)**: AI 문서 OCR 및 검증 기록
- **문서 라이브니스**: 4가지 검사로 문서 위조 방지(Pay-as-you-go `$0.24`부터 SmartEnterprise 문서당 `$0.04`까지, 선택 사항인 AI 포렌식 보고서는 추가 비용 `$0`)

---

## 단가 예시: 문서 라이브니스

| 요금제 | 문서당 가격 | 검사 1개 | 검사 2개 | 검사 3개 | 검사 4개 전체 |
| --- | ---: | ---: | ---: | ---: | ---: |
| **종량제** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

SmartCheck의 공식 등록기관 데이터 조회는 호출당 **$0.05**부터 시작합니다(정가 중앙값 **$0.30**). 일부 전문 제3자 등록기관은 모든 등급에서 고정 요금을 유지하므로, 대량 작업을 실행하기 전에 워크스페이스의 엔드포인트별 실시간 가격을 확인하세요.

---

## SmartAccess 가격 {#smartaccess-pricing}

**Pay-as-you-go를 포함한 모든 요금제에서 매월 처음 로그인하는 50,000명은 무료입니다.** 패스키와 매직 링크 로그인에는 로그인당 요금이 없습니다. 이메일, SMS, WhatsApp 코드는 크레딧으로 결제됩니다. 실제로 검증된 사람이 로그인한다는 증거가 필요하면 **HumanID**를 추가하고, 활성 사용자당 또는 확인당으로 결제하세요.

| 요금제 | 월 무료 인원 | 50,000명 초과 1인당 | 월 활성 사용자당 HumanID | 확인당 HumanID | HumanID 할인 |
| --- | ---: | ---: | ---: | ---: | ---: |
| **종량제** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015` (25% 할인) | `$0.19` | `$0.095` | 5% 할인 |
| **SmartPlus** | 50,000 | `$0.012` (40% 할인) | `$0.17` | `$0.085` | 15% 할인 |
| **SmartBusiness** | 50,000 | `$0.009` (55% 할인) | `$0.15` | `$0.075` | 25% 할인 |
| **SmartEnterprise** | 50,000 | `$0.005` (75% 할인) | `$0.14` | `$0.07` | 30% 할인 |

- **활성 사용자당(권장):** 한 사람당 달력 기준 월 1회 청구되며, 그 달의 HumanID 로그인은 무제한입니다.
- **확인당:** HumanID 로그인에 성공할 때마다 1회 청구됩니다.

활성 사용자 요금은 항상 확인 2회와 같으므로, **모든 요금제에서 그 달의 세 번째 로그인부터는 활성 사용자당이 더 저렴합니다**.

> **TIP: 예시**
1,000명이 각각 한 달에 8번 HumanID로 로그인하면 Pay-as-you-go에서 활성 사용자당은 **$200**, 확인당은 **$800**입니다. SmartBusiness에서는 같은 달이 활성 사용자당 **$150**입니다.

유료 요금제의 월 요금은 모든 Verifik 제품에 쓸 수 있는 크레딧으로도 돌아옵니다. 무엇을 한 사람으로 계산하는지, `humanIdBilling` 프로젝트 설정과 청구 규칙은 [SmartAccess 가격 상세](/verifik-ko/smartaccess#pricing)를 참고하세요.

---

## 활성 요금제와 엔드포인트 실시간 가격 확인

### REST API로 확인
- **통합 구독 요금제 목록**: `GET https://api.verifik.co/v2/subscription-plans`
- **활성 요금제 확인**: `GET https://api.verifik.co/v2/client-subscription-plans/current`
- **지원되는 API 호출의 호출당 비용 확인**: `?includeCost=true`를 전달하면 응답 메타데이터에서 청구된 정확한 크레딧을 받을 수 있습니다.

### Verifik MCP로 확인(무료 조회)
`https://mcp.verifik.co/mcp`에 연결된 AI 에이전트는 **$0**로 정확한 등급과 엔드포인트 가격을 확인할 수 있습니다:
- `verifik_account_status`: 활성 구독 등급, 크레딧 잔액, 샌드박스 모드를 반환합니다.
- `verifik_list_subscription_plans` / `verifik_get_my_subscription`: 통합 등급과 활성 구독의 할인을 나열합니다.
- `verifik_get_feature`: 현재 등급에서 카탈로그 엔드포인트의 정확한 크레딧 가격을 반환합니다.

---

## 청구 규칙 및 비용 관리

- **샌드박스 모드(`$0.00`)**: 계정이나 토큰이 샌드박스 모드이면 크레딧 차감 없이 연동을 테스트할 수 있습니다.
- **실행되지 않은 검증은 무료**: 사전 검증 거부(`400`, `409`, `413`, `422`)와 원본 소스 사용 불가(`503`)는 크레딧을 자동으로 돌려줍니다. 전체 약관은 [청구 정책](/verifik-ko/legal/billing-policy)을 참고하세요.
- **비용 센터 및 하위 팀 예산**: [Smart-Agent 비용 센터](https://ai.verifik.co/settings/cost-centers)에서 부서나 연동별 지출 한도를 설정하세요.
- **실시간 가격 페이지**: 현재 판매 가격은 [verifik.co/en/pricing](https://verifik.co/en/pricing/)에서 확인하세요.

## 관련 리소스

- [청구 정책](/verifik-ko/legal/billing-policy): 크레딧, 동적 쿼리, 환불에 대한 상세 규칙
- [문서 라이브니스 가격 및 안정성](/verifik-ko/resources/document-liveness/capture-pricing-and-reliability)
- [AI 및 MCP 설정](/verifik-ko/ai/mcp): AI 에이전트를 위한 무료 계정 및 가격 조회
