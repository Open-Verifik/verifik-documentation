# SDKs e métodos de integração

> Escolha a forma ideal de integrar a Verifik — fluxos Web hospedados (redirecionamento e iframe), APIs REST próprias, captura biométrica, SmartAccess OIDC/Passkeys ou Verifik MCP.
> Canonical docs: https://docs.verifik.co/verifik-pt/sdks/

A Verifik foi projetada para evitar aprisionamento em SDKs proprietários pesados. Escolha entre **fluxos hospedados sem código**, **APIs REST padrão** em qualquer linguagem, **OIDC / WebAuthn padrão** ou **integração nativa para agentes de IA via `@verifik/mcp`**.

## Matriz comparativa de integração

| Método de integração | Ideal para | Esforço | Frontend necessário | Docs principais |
| :--- | :--- | :--- | :--- | :--- |
| **Fluxos Web hospedados (Redirect / Iframe)** | Onboarding KYC/KYB mais rápido (`SmartEnroll`) e login sem senha (`SmartAccess`) | Minutos | Link de redirecionamento ou `<iframe>` | [SmartEnroll](/verifik-pt/smartenroll/), [SmartAccess](/verifik-pt/smartaccess/) |
| **APIs REST próprias** | Controle total de UX sobre mais de 240 consultas de ID, KYB, Veículos, Liveness e Antecedentes | Horas | Personalizado ou apenas backend | [Referência da API](/verifik-pt/api-reference/overview/) |
| **Captura biométrica Web / Mobile** | Interface de câmera personalizada para PAD facial (`iBeta N2`) e Document Liveness | 1–2 dias | Câmera WebRTC / iOS / Android | [Requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements/), [Document Liveness](/verifik-pt/resources/document-liveness/) |
| **SmartAccess OIDC e Passkeys** | Autenticação pronta com OAuth 2.0 / OIDC, PKCE (`S256`), Passkeys e TOTP | Horas | Qualquer biblioteca OIDC ou `@verifik/access*` | [SDKs do SmartAccess](/verifik-pt/access/sdks/), [OIDC e JWKS](/verifik-pt/access/oidc-and-jwks/) |
| **MCP da Verifik (`@verifik/mcp`)** | Descoberta e integração autônomas no Cursor, Claude Code, VS Code e Codex | 2 minutos | Nenhum (orientado por agente) | [IA e MCP](/verifik-pt/ai/mcp/), [Agent Skills](/verifik-pt/ai/skills/) |

---

## 1. Fluxos Web hospedados (Redirect e Iframe)

Inicie jornadas completas de verificação ou autenticação sem precisar construir sobreposições de câmera, reenvio de OTP ou recorte de documentos.

- **SmartEnroll** gerencia formulários, OTP por e-mail/SMS/WhatsApp, OCR de documentos, Document Liveness, prova de vida facial e consultas oficiais, redirecionando de volta para sua `redirectUrl` e disparando webhooks assinados para seu backend.
- **SmartAccess** entrega autenticação sem senha hospedada com Passkeys, Magic Links, MFA TOTP e step-up biométrico.
- **APIs complementares** permitem pré-criar sessões e consultar resultados no servidor: veja [API Companion do SmartEnroll](/verifik-pt/smartenroll/smartenroll-api-companion/).

| Fluxo hospedado (`access.verifik.co`) | Padrão de URL | Caso de uso |
| :--- | :--- | :--- |
| **Login com SmartAccess** | `https://access.verifik.co/sign-in/{projectId}` | OTP sem senha, Passkeys, Magic Links, MFA TOTP, OIDC |
| **SmartEnroll (KYC v2)** | `https://access.verifik.co/verify/{projectId}` | Onboarding de identidade (formulário, OCR, Document Liveness, prova de vida facial) |
| **Retomada de sessão** | `https://access.verifik.co/s/{code}` | Link curto de continuação para cadastros em andamento |
| **Step-Up Auth vinculado à ação** | `https://access.verifik.co/step-up/{challengeId}` | Desafio AAL2 fail-closed (Passkey, TOTP, prova de vida facial, HumanID, KYC) com provas JWKS ES256 |
| **Portal de segurança hospedado** | `https://access.verifik.co/account/security` | Autoatendimento de Passkeys, sessões ativas e MFA TOTP |
| **Verificação empresarial (KYB)** | `https://access.verifik.co/verify-business` · `/k/{code}` | Dossiê corporativo, documentos e KYC do representante legal |
| **SmartLink v3** | `https://access.verifik.co/l/{code}` | Link compartilhável de verificação hospedada em um clique |

```html
<!-- Incorporar um fluxo hospedado SmartEnroll v2 (verify) ou SmartAccess (sign-in) com permissões de câmera e Passkey -->
<iframe
  src="https://access.verifik.co/verify/YOUR_PROJECT_ID"
  allow="camera; microphone; publickey-credentials-get"
  style="width: 100%; min-height: 680px; border: 0; border-radius: 14px;"
  title="Fluxo de verificação Verifik"
></iframe>
```

> **INFO: Mantenha tokens apenas no servidor**
As URLs hospedadas usam identificadores públicos de projeto. Nunca exponha seu JWT `VERIFIK_TOKEN` ou `VERIFIK_API_TOKEN` no JavaScript do navegador ou em binários mobile.

---

## 2. APIs REST próprias

Todos os endpoints da Verifik operam em `https://api.verifik.co/v2/` (ou `/v3/`) com autenticação padrão via cabeçalho `Authorization: Bearer `. Use o cliente HTTP nativo da sua stack.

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

// Exemplo: verificação de CPF no Brasil
const person = await verifikGet("/v2/br/cpf", {
  documentType: "CPF",
  documentNumber: "12345678909",
  dateOfBirth: "01/01/1990",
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

person = verifik_get("/v2/br/cpf", {
    "documentType": "CPF",
    "documentNumber": "12345678909",
    "dateOfBirth": "01/01/1990",
})
```

#### Go (net/http)

```go
req, err := http.NewRequest("GET", "https://api.verifik.co/v2/br/cpf?documentType=CPF&documentNumber=12345678909&dateOfBirth=01/01/1990", nil)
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
$ch = curl_init("https://api.verifik.co/v2/br/cpf?documentType=CPF&documentNumber=12345678909&dateOfBirth=01/01/1990");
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

## 3. Padrões de captura biométrica Web e Mobile

Ao construir sua própria interface de câmera na Web (WebRTC `getUserMedia`), iOS (`AVFoundation`) ou Android (`CameraX`) para alimentar as APIs biométricas e de antifraude documental da Verifik:

### Prova de vida e comparação facial (`POST /v2/face-recognition/liveness`)
- **PAD passivo iBeta Nível 2 em quadro único** — sem exigir movimentos de cabeça ou piscadas.
- Capture um retrato bem iluminado com caixa facial mínima de **`224×224` px**, margem mínima de **`25` px**, distância interpupilar **`≥ 80` px** e inclinação máxima de **`±30°`**.
- Informe `os: "IOS" | "ANDROID" | "DESKTOP"` corretamente para alinhar os limiares de qualidade à plataforma.
- Veja os códigos de rejeição e orientações em [Requisitos de imagem facial](/verifik-pt/biometrics/face-image-requirements/).

### Vivacidade de documentos (`POST /v2/document-liveness`)
- Fotografe o documento completo sobre uma superfície fosca e contrastada sem reflexo de flash.
- Envie Base64 puro, `data:image/...;base64,...` ou URL HTTPS Verifik permitida (`JPEG`, `PNG`, `WebP`, `HEIC`, máx. **`8 MB`**).
- Ajuste calibrações `SOFT` / `REGULAR` / `HARD` por verificação — teste no [Simulador Document Liveness](/verifik-pt/demos/).

---

## 4. SDKs do SmartAccess e autenticação baseada em padrões (OIDC e Passkeys)

Use nossos SDKs oficiais sem dependências (`@verifik/access`, `@verifik/access-react`, `@verifik/access-nextjs`, `@verifik/access-angular`) ou conecte qualquer biblioteca OIDC padrão (`next-auth`, `openid-client`, `passport-openidconnect`, `AppAuth` em iOS/Android):

- **Pacotes npm oficiais**:
  - [`@verifik/access`](/verifik-pt/access/sdks/core/) — Core SDK em TypeScript sem dependências (~9,2 KB gzipped; Navegador, Node.js 18+, Edge)
  - [`@verifik/access-react`](/verifik-pt/access/sdks/react/) — React 18+/19+ Context, Hooks, `SignInButton` e `StepUpGuard`
  - [`@verifik/access-nextjs`](/verifik-pt/access/sdks/nextjs/) — Route Handlers BFF no Next.js App Router, Edge Middleware e cookies selados AES-GCM `__Host-`
  - [`@verifik/access-angular`](/verifik-pt/access/sdks/angular/) — Provedor Standalone Angular 17+, Signals, guards funcionais e interceptor restrito por origem
  - Veja a **[visão geral completa dos SDKs do SmartAccess](/verifik-pt/access/sdks/)**
- **Endpoint de descoberta**: `/.well-known/openid-configuration`
- **Chaves públicas de assinatura**: `/.well-known/jwks.json`
- **Segurança**: Authorization Code + PKCE (`S256`), rotação de refresh tokens com detecção de reutilização, Passkeys FIDO2/WebAuthn (`acr: "aal2"`), Step-Up Auth em 5 fatores, [portal hospedado `/account/security`](/verifik-pt/access/security-portal/) e webhooks `auth.*` assinados com HMAC-SHA256.

    - [Provedor OIDC e JWKS ES256](/verifik-pt/access/oidc-and-jwks/): Configure Authorization Code + PKCE, valide tokens de ID com JWKS rotativos e renove sessões com segurança.

    - [Passkeys, Magic Links e TOTP](/verifik-pt/access/passkeys-magic-links-mfa/): Adicione Passkeys WebAuthn em hardware, links mágicos de uso único e MFA TOTP RFC 6238.

---

## 5. Agentes de IA e `@verifik/mcp`

Equipe Cursor, Claude Code, VS Code Copilot ou OpenAI Codex com ferramentas Verifik sincronizadas ao vivo por meio do nosso servidor MCP oficial e pacote npm:

#### MCP hospedado (HTTP)

```bash
# Claude Code — transporte Streamable HTTP
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### CLI local (@verifik/mcp)

```bash
# Transporte stdio local via npx
VERIFIK_API_TOKEN="YOUR_TOKEN" npx -y @verifik/mcp
```

- **Guia completo de MCP**: [Configuração de IA e MCP](/verifik-pt/ai/mcp/)
- **Skills modulares**: [Agent Skills](/verifik-pt/ai/skills/) · [`skill.md` bruto ↗](/skill.md)
- **Documentação para máquinas**: [`llms.txt` ↗](/llms.txt) · [`openapi.json` ↗](/openapi.json)
