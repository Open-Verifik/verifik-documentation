# 인터랙티브 데모 및 시뮬레이터

> 브라우저에서 실제 Verifik API를 실행하고, 문서 진위 검증 임계값을 테스트하며, SmartCheck 국가별 지원 범위와 SmartEnroll·SmartAccess·SmartReports 흐름을 확인하세요.
> Canonical docs: https://docs.verifik.co/verifik-ko/demos/

연동 코드를 작성하기 전에 브라우저에서 **실제 Verifik API 요청**을 실행해 보세요. `ai.verifik.co` 세션을 한 번 연결하거나 토큰 없이 콜롬비아 ID 무료 마스킹 미리보기를 바로 테스트하고, 문서 진위 검증 시뮬레이터와 실시간 API 모드를 비교할 수 있습니다.

---

## 문서 진위 검증 캘리브레이션 랩 (시뮬레이션 & 실시간)

**시뮬레이션 랩 (0 크레딧)**에서 `SOFT`(`0.35`), `REGULAR`(`0.50`), `HARD`(`0.70`) 임계값을 실험하거나, **실시간 API (실제 검증)**로 전환하여 신분증 이미지를 업로드하고 `POST /v2/document-liveness`를 직접 호출해 보세요.

---

## 제품 워크스루

    - [SmartEnroll](/verifik-ko/smartenroll/): 이메일/SMS OTP, 신분증 OCR, 문서 진위 검증, iBeta Level 2 얼굴 라이브니스, 공식 기관 검증을 하나의 호스팅 플로우로 제공합니다.

    - [SmartAccess](/verifik-ko/smartaccess/): FIDO2/WebAuthn 패스키, ES256 JWKS 기반 OAuth 2.0/OIDC, TOTP MFA, 생체 인증 스텝업, HumanID 로그인을 손쉽게 연동하세요.

    - [SmartReports](/verifik-ko/smart-reports/run-a-smart-report/): POST /v2/smart-reports/run 한 번의 호출로 다단계 검증, 리스크 스코어링, HTML/PDF 리포트 생성 및 이메일 발송을 자동화합니다.

### Smart-Agent 및 MCP 실시간 테스트

    - [SmartCheck API Playground](https://ai.verifik.co/postman): Smart-Agent에서 개별 SmartCheck 엔드포인트를 테스트하고 실제 공식 레지스트리 응답을 확인하세요.

    - [실시간 생체인식 및 HumanID 데모](https://ai.verifik.co/smart-enroll/demos): Smart-Agent에서 패시브 iBeta Level 2 얼굴 라이브니스, 1:1 비교, 1:N 검색 및 영지식 HumanID를 직접 테스트하세요.

    - [Verifik MCP](/verifik-ko/ai/mcp/): Cursor, Claude Code, VS Code를 https://mcp.verifik.co/mcp에 연결해 크레딧 소모 없이 스키마를 탐색하세요.

---

## SmartCheck 실시간 국가 커버리지
