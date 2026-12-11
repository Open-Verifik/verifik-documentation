# SDK 및 연동 방법

> 호스팅 웹 리디렉션·Iframe, 셀프 호스팅 REST API, 생체인식 카메라 캡처, SmartAccess OIDC/패스키, Verifik MCP 중 최적의 연동 방식을 선택하세요.
> Canonical docs: https://docs.verifik.co/verifik-ko/sdks/

Verifik은 무거운 전용 SDK에 종속되지 않도록 설계되었습니다. **호스팅 노코드 플로우**, 모든 언어용 **표준 REST API**, **표준 OIDC / WebAuthn**, 또는 **`@verifik/mcp` 기반 AI 에이전트 연동** 중에서 선택하세요.

## 연동 방식 비교

| 연동 방식 | 추천 용도 | 예상 소요 시간 | 프론트엔드 필요 여부 | 핵심 문서 |
| :--- | :--- | :--- | :--- | :--- |
| **호스팅 웹 리디렉션 / Iframe** | 가장 빠른 KYC/KYB 온보딩(`SmartEnroll`) 및 비밀번호 없는 로그인(`SmartAccess`) | 수 분 | 리디렉션 링크 또는 `<iframe>` | [SmartEnroll](/verifik-ko/smartenroll/), [SmartAccess](/verifik-ko/smartaccess/) |
| **셀프 호스팅 REST API** | 240개 이상 국가 엔드포인트(신분증, KYB, 차량, 신원조회) 및 라이브니스에 대한 완전한 UX 제어 | 수 시간 | 커스텀 또는 백엔드 전용 | [API 레퍼런스](/verifik-ko/api-reference/overview/) |
| **생체인식 웹 / 모바일 캡처** | 얼굴 PAD(`iBeta L2`) 및 문서 진위 검증용 커스텀 카메라 캡처 | 1~2일 | WebRTC / iOS / Android 카메라 | [얼굴 이미지 요건](/verifik-ko/biometrics/face-image-requirements/), [문서 진위 검증](/verifik-ko/resources/document-liveness/) |
| **SmartAccess OIDC 및 패스키** | 표준 OAuth 2.0 / OIDC, PKCE(`S256`), 패스키 및 TOTP 기반 드롭인 인증 | 수 시간 | 표준 OIDC 클라이언트 또는 `@verifik/access*` | [SmartAccess SDK](/verifik-ko/access/sdks/), [OIDC & JWKS](/verifik-ko/access/oidc-and-jwks/) |
| **Verifik MCP (`@verifik/mcp`)** | Cursor, Claude Code, VS Code, Codex에서의 자율 탐색 및 연동 | 2분 | 없음(에이전트 주도) | [AI 및 MCP](/verifik-ko/ai/mcp/), [에이전트 스킬](/verifik-ko/ai/skills/) |

---

## 1. 호스팅 웹 플로우 (리디렉션 및 Iframe)

카메라 오버레이, OTP 재시도 로직, 문서 크롭 UI를 직접 구축하지 않고도 완전한 인증 또는 신원 검증 여정을 즉시 시작할 수 있습니다.

- **SmartEnroll**은 가입 폼, 이메일/SMS/WhatsApp OTP, 신분증 스캔, 문서 진위 검증, 얼굴 라이브니스, 공공 레지스트리 조회를 처리한 뒤 `redirectUrl`로 리디렉션하고 백엔드로 서명된 웹훅을 전송합니다.
- **SmartAccess**는 패스키, 매직 링크, TOTP MFA 및 작업 바인딩 Step-Up 인증이 포함된 호스팅 비밀번호 없는 인증을 제공합니다.
- **오픈소스 호스팅 웹 SDK**: 모든 호스팅 `access.verifik.co` 플로우는 [`Open-Verifik/web-sdk`](https://github.com/Open-Verifik/web-sdk)(카메라 캡처, WebAuthn 및 PDF417 바코드 스캔을 지원하는 10개 언어 UI)로 구동됩니다.
- **컴패니언 API**를 사용하면 서버 측에서 세션을 사전 생성하고 검증 결과를 조회할 수 있습니다. [SmartEnroll API 가이드](/verifik-ko/smartenroll/smartenroll-api-companion/)를 참고하세요.

| 호스팅 플로우 (`access.verifik.co`) | URL 패턴 | 활용 사례 |
| :--- | :--- | :--- |
| **SmartAccess 로그인** | `https://access.verifik.co/sign-in/{projectId}` | 비밀번호 없는 OTP, 패스키, 매직 링크, TOTP MFA, OIDC |
| **SmartEnroll (KYC v2)** | `https://access.verifik.co/verify/{projectId}` | 최종 사용자 신원 온보딩(폼, OCR, 문서 진위 검증, 얼굴 라이브니스) |
| **세션 이어하기 / 재개** | `https://access.verifik.co/s/{code}` | 중단된 등록을 이어서 진행하기 위한 단축 코드 링크 |
| **작업 바인딩 Step-Up 인증** | `https://access.verifik.co/step-up/{challengeId}` | ES256 JWKS 증명을 반환하는 fail-closed AAL2 챌린지(Passkey, TOTP, Face Liveness, HumanID, KYC) |
| **호스팅 보안 포털** | `https://access.verifik.co/account/security` | 최종 사용자 셀프 서비스 패스키, 활성 세션 및 TOTP MFA 관리 |
| **기업 인증 (KYB)** | `https://access.verifik.co/verify-business` · `/k/{code}` | 기업 서류철, 문서 및 법정대리인 KYC |
| **SmartLink v3** | `https://access.verifik.co/l/{code}` | 공유 가능한 원클릭 호스팅 검증 링크 |

```html
<!-- 카메라 및 패스키 권한을 포함하여 호스팅 SmartEnroll v2(verify) 또는 SmartAccess(sign-in) 플로우 임베드 -->
<iframe
  src="https://access.verifik.co/verify/YOUR_PROJECT_ID"
  allow="camera; microphone; publickey-credentials-get"
  style="width: 100%; min-height: 680px; border: 0; border-radius: 14px;"
  title="Verifik Verification Flow"
></iframe>
```

> **INFO: 토큰은 서버 측에 보관하세요**
호스팅 프로젝트 URL에는 공개 프로젝트 식별자가 사용됩니다. 브라우저 JavaScript나 모바일 앱 바이너리에 `VERIFIK_TOKEN` 또는 `VERIFIK_API_TOKEN` JWT를 절대 노출하지 마세요.

---

## 2. 셀프 호스팅 REST API

모든 Verifik 엔드포인트는 `https://api.verifik.co`(`/v2/...` 및 `/v3/...`) 아래에서 동작하며 표준 `Authorization: Bearer ` 헤더로 인증합니다. 무거운 래퍼 라이브러리 없이 사용 중인 기술 스택의 기본 HTTP 클라이언트를 그대로 사용할 수 있습니다.

#### Node.js (fetch)

```javascript
export async function verifikGet(path, params = {}) {
  const url = new URL(path, "https://api.verifik.co");
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, String(v));
  }

  const res = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
    signal: AbortSignal.timeout(25_000),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(`Verifik ${res.status}: ${err.code || "ERROR"} - ${err.message || res.statusText}`);
  }
  return res.json();
}

// 예시: 콜롬비아 Cédula 검증
const person = await verifikGet("/v2/co/cedula", {
  documentType: "CC",
  documentNumber: "123456789",
});
```

#### Python (requests)

```python
import os
import requests

SESSION = requests.Session()
SESSION.headers.update({
    "Accept": "application/json",
    "Authorization": f"Bearer {os.environ['VERIFIK_TOKEN']}",
})

def verifik_get(path: str, params: dict) -> dict:
    resp = SESSION.get(f"https://api.verifik.co{path}", params=params, timeout=25)
    resp.raise_for_status()
    return resp.json()

person = verifik_get("/v2/co/cedula", {"documentType": "CC", "documentNumber": "123456789"})
```

#### Go (net/http)

```go
req, err := http.NewRequest("GET", "https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789", nil)
if err != nil {
	return err
}
req.Header.Set("Accept", "application/json")
req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_TOKEN"))

client := &http.Client{Timeout: 25 * time.Second}
resp, err := client.Do(req)
```

#### PHP (cURL)

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/co/cedula?documentType=CC&documentNumber=123456789");
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 25,
    CURLOPT_HTTPHEADER => [
        "Accept: application/json",
        "Authorization: Bearer " . getenv("VERIFIK_TOKEN"),
    ],
]);
$result = json_decode(curl_exec($ch), true);
curl_close($ch);
```

---

## 3. 생체인식 웹 및 모바일 캡처 패턴

웹(WebRTC `getUserMedia`), iOS(`AVFoundation`), 또는 Android(`CameraX`)에서 커스텀 카메라 UI를 구축하여 Verifik의 생체인식 및 문서 위변조 방지 API에 전달할 때의 권장 기준입니다.

### 얼굴 라이브니스 및 비교 (`POST /v2/face-recognition/liveness`)
- **단일 프레임 iBeta Level 2 PAD** — 고개를 돌리거나 눈을 깜빡이는 번거로운 동작이 필요하지 않습니다.
- 조명이 고른 정면 사진에서 최소 **`224×224` px** 이상의 얼굴 바운딩 박스, **`25` px** 이상의 테두리 여백, **`≥ 80` px** 동공 간 거리, **`±30°`** 이내의 상하/좌우 각도로 캡처하세요.
- 캡처 플랫폼에 맞는 품질 임계값이 적용되도록 `os: "IOS" | "ANDROID" | "DESKTOP"`을 정확하게 전달하세요.
- 거부 사유 코드와 사용자 안내는 [얼굴 이미지 요건](/verifik-ko/biometrics/face-image-requirements/)에서 확인할 수 있습니다.

### 문서 진위 검증 (`POST /v2/document-liveness`)
- 빛 반사가 심하지 않은 무광·고대비 표면 위에서 신분증 전체를 촬영하세요.
- 원시 Base64, `data:image/...;base64,...`, 또는 허용된 Verifik HTTPS URL(`JPEG`, `PNG`, `WebP`, `HEIC`, 최대 **`8 MB`**)을 전송하세요.
- 검사 항목별로 `SOFT` / `REGULAR` / `HARD` 민감도를 독립적으로 조정할 수 있으며, [인터랙티브 데모](/verifik-ko/demos/)에서 직접 테스트할 수 있습니다.

---

## 4. SmartAccess SDK 및 표준 기반 인증 (OIDC 및 패스키)

공식 무의존성 SDK(`@verifik/access`, `@verifik/access-react`, `@verifik/access-nextjs`, `@verifik/access-angular`)를 사용하거나 표준 OIDC 라이브러리(`next-auth`, `openid-client`, `passport-openidconnect`, iOS/Android용 `AppAuth`)를 연결하세요.

- **공식 npm 패키지**:
  - [`@verifik/access`](/verifik-ko/access/sdks/core/) — 무의존성 Core TypeScript SDK (`~9.2 KB` gzipped; 브라우저, Node.js 18+, Edge)
  - [`@verifik/access-react`](/verifik-ko/access/sdks/react/) — React 18+/19+ Context, Hooks, `SignInButton`, `StepUpGuard`
  - [`@verifik/access-nextjs`](/verifik-ko/access/sdks/nextjs/) — Next.js App Router BFF 라우트 핸들러, Edge 미들웨어, `__Host-` AES-GCM 봉인 쿠키
  - [`@verifik/access-angular`](/verifik-ko/access/sdks/angular/) — Angular 17+ Standalone Provider, Signals, 함수형 가드, 출처 제한 인터셉터
  - 전체 **[SmartAccess SDK 개요](/verifik-ko/access/sdks/)** 보기
- **디스커버리 엔드포인트**: `/.well-known/openid-configuration`
- **공개 서명 키**: `/.well-known/jwks.json`
- **보안**: Authorization Code + PKCE(`S256`), 재사용 탐지 기능이 포함된 리프레시 토큰 순환, FIDO2/WebAuthn 패스키(`acr: "aal2"`), 5가지 수단 Step-Up 인증, [호스팅 `/account/security` 포털](/verifik-ko/access/security-portal/), HMAC-SHA256 서명된 `auth.*` 웹훅.

    - [OIDC 공급자 및 ES256 JWKS](/verifik-ko/access/oidc-and-jwks/): Authorization Code + PKCE를 구성하고, 순환형 JWKS로 ID 토큰을 검증하며, 리프레시 토큰을 안전하게 순환하세요.

    - [패스키, 매직 링크 및 TOTP](/verifik-ko/access/passkeys-magic-links-mfa/): 하드웨어 기반 WebAuthn 패스키, 일회용 매직 링크, RFC 6238 인증 앱 MFA를 추가하세요.

---

## 5. AI 에이전트 및 `@verifik/mcp`

공식 MCP 서버와 npm 패키지를 통해 Cursor, Claude Code, VS Code Copilot 또는 OpenAI Codex에 실시간으로 스키마가 정확한 Verifik 도구를 연결하세요.

#### 호스팅 MCP (HTTP)

```bash
# Claude Code — Streamable HTTP 전송
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### 로컬 CLI (@verifik/mcp)

```bash
# npx를 통한 로컬 stdio 전송
VERIFIK_API_TOKEN="YOUR_TOKEN" npx -y @verifik/mcp
```

- **전체 MCP 가이드**: [AI 및 MCP 설정](/verifik-ko/ai/mcp/)
- **모듈형 에이전트 스킬**: [에이전트 스킬](/verifik-ko/ai/skills/) · [원본 `skill.md` ↗](/skill.md)
- **기계 판독 가능 문서**: [`llms.txt` ↗](/llms.txt) · [`openapi.json` ↗](/openapi.json)
