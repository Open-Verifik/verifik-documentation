# SDKs y Métodos de Integración

> Elige la mejor forma de integrar Verifik: flujos hospedados web/iframe, APIs REST autoalojadas, captura biométrica web/móvil, SmartAccess OIDC/Passkeys o Verifik MCP.
> Canonical docs: https://docs.verifik.co/verifik-es/sdks/

Verifik está diseñado para que nunca quedes atado a un SDK propietario pesado. Elige entre **flujos hospedados sin código**, **APIs REST estándar** desde cualquier lenguaje, **OIDC / WebAuthn basado en estándares** o **integración nativa para agentes IA mediante `@verifik/mcp`**.

## Matriz Comparativa de Integración

| Método de Integración | Ideal Para | Esfuerzo | Frontend Requerido | Guías Clave |
| :--- | :--- | :--- | :--- | :--- |
| **Flujos Hospedados (Redirección / Iframe)** | Onboarding KYC/KYB más rápido (`SmartEnroll`) y login sin contraseña (`SmartAccess`) | Minutos | Enlace de redirección o `<iframe>` | [SmartEnroll](/verifik-es/smartenroll/), [SmartAccess](/verifik-es/acceso-inteligente/) |
| **APIs REST Autoalojadas** | Control total de UX sobre 240+ endpoints documentados por país (identidad, KYB, vehículos, antecedentes) más vivacidad | Horas | Propio o solo backend | [Referencia de API](/verifik-es/api-reference/overview/) |
| **Captura Biométrica Web / Móvil** | Cámara propia para vitalidad facial (`iBeta L2`) y Vivacidad de Documentos | 1–2 días | Cámara WebRTC / iOS / Android | [Requisitos Faciales](/verifik-es/requisitos-imagen-facial/), [Vivacidad de Documentos](/verifik-es/resources/vivacidad-documentos/) |
| **SmartAccess OIDC y Passkeys** | Autenticación estándar OAuth 2.0 / OIDC, PKCE (`S256`), Passkeys y TOTP | Horas | Cualquier cliente OIDC | [OIDC y JWKS](/verifik-es/acceso/oidc-y-jwks/), [Passkeys y MFA](/verifik-es/acceso/passkeys-magic-links-mfa/) |
| **Verifik MCP (`@verifik/mcp`)** | Descubrimiento e integración autónoma en Cursor, Claude Code, VS Code y Codex | 2 minutos | Ninguno (guiado por agente) | [IA y MCP](/verifik-es/ai/mcp/), [Agent Skills](/verifik-es/ai/skills/) |

---

## 1. Flujos Web Hospedados (Redirección e Iframe)

Lanza un recorrido completo de verificación o autenticación sin construir interfaces de cámara, reintentos de OTP ni recorte de documentos.

- **SmartEnroll** gestiona formularios de registro, OTP por correo/SMS/WhatsApp, escaneo de documentos, Vivacidad de Documentos, Vitalidad Facial y validación oficial, redirigiendo a tu `redirectUrl` y enviando webhooks firmados a tu backend.
- **SmartAccess** entrega autenticación sin contraseña con Passkeys, Magic Links, TOTP MFA y verificación biométrica Step-Up.
- **API Companion** te permite precrear sesiones y consultar puntajes desde servidor: revisa la [Guía API de SmartEnroll](/verifik-es/smartenroll/guia-api/).

```html
<!-- Embebe un flujo hospedado de SmartEnroll o SmartAccess con permisos de cámara -->
<iframe
  src="https://access.verifik.co/sign-in/TU_PROJECT_ID"
  allow="camera; microphone; publickey-credentials-get"
  style="width: 100%; min-height: 680px; border: 0; border-radius: 14px;"
  title="Flujo de Verificación Verifik"
></iframe>
```

> **INFO: Mantén los tokens en el servidor**
Las URLs de proyectos hospedados usan identificadores públicos. Nunca expongas tu JWT `VERIFIK_TOKEN` o `VERIFIK_API_TOKEN` en JavaScript de navegador ni en binarios móviles.

---

## 2. APIs REST Autoalojadas

Todos los endpoints de Verifik viven bajo `https://api.verifik.co/v2/` y autentican mediante un encabezado estándar `Authorization: Bearer `. Usa el cliente HTTP nativo de tu lenguaje.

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

// Ejemplo: verificación de cédula en Colombia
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

## 3. Patrones de Captura Biométrica Web y Móvil

Cuando construyes tu propia cámara en Web (`getUserMedia`), iOS (`AVFoundation`) o Android (`CameraX`) para consumir las APIs biométricas y antisuplantación de Verifik:

### Vitalidad Facial y Comparación (`POST /v2/face-recognition/liveness`)
- **PAD pasivo iBeta Nivel 2 en una sola imagen** — sin retos incómodos de girar la cabeza ni parpadear.
- Captura un retrato bien iluminado con rostro mínimo de **`224×224` px**, margen mínimo de **`25` px** respecto a los bordes, **`≥ 80` px** entre pupilas y inclinación máxima de **`±30°`**.
- Envía `os: "IOS" | "ANDROID" | "DESKTOP"` según el dispositivo de captura.
- Consulta todos los códigos de rechazo en [Requisitos de la imagen facial](/verifik-es/requisitos-imagen-facial/).

### Vivacidad de Documentos (`POST /v2/document-liveness`)
- Captura la tarjeta completa sobre una superficie mate y contrastante evitando reflejos de flash.
- Envía Base64 crudo, `data:image/...;base64,...` o una URL HTTPS permitida de Verifik (`JPEG`, `PNG`, `WebP`, `HEIC`, máx. **`8 MB`**).
- Ajusta calibraciones `SOFT` / `REGULAR` / `HARD` por pipeline en el [Simulador de Vivacidad de Documentos](/verifik-es/demos/).

---

## 4. Autenticación Basada en Estándares (SmartAccess OIDC y Passkeys)

SmartAccess implementa **OAuth 2.0 / OpenID Connect** estándar con rotación de claves **ES256 JWKS**, compatible con cualquier librería OIDC (`next-auth`, `openid-client`, `passport-openidconnect`, `AppAuth`):

- **Descubrimiento**: `/.well-known/openid-configuration`
- **Claves públicas de firma**: `/.well-known/jwks.json`
- **Seguridad**: Authorization Code + PKCE (`S256`), rotación de refresh tokens con detección de reuso, Passkeys FIDO2/WebAuthn (`acr: "aal2"`) y webhooks `auth.*` firmados con HMAC-SHA256.

    - [Proveedor OIDC y JWKS ES256](/verifik-es/acceso/oidc-y-jwks/): Configura Authorization Code + PKCE, valida ID tokens con JWKS rotativos y administra sesiones seguras.

    - [Passkeys, Magic Links y TOTP](/verifik-es/acceso/passkeys-magic-links-mfa/): Agrega Passkeys WebAuthn respaldados por hardware, enlaces mágicos de un solo uso y MFA RFC 6238.

---

## 5. Agentes IA y `@verifik/mcp`

Conecta Cursor, Claude Code, VS Code Copilot o Codex al catálogo oficial de Verifik mediante nuestro servidor MCP y paquete npm:

#### MCP Hospedado (HTTP)

```bash
# Claude Code — Transporte Streamable HTTP
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### CLI Local (@verifik/mcp)

```bash
# Transporte stdio local vía npx
VERIFIK_API_TOKEN="TU_TOKEN" npx -y @verifik/mcp
```

- **Guía completa de MCP**: [IA y MCP](/verifik-es/ai/mcp/)
- **Skills modulares para agentes**: [Agent Skills](/verifik-es/ai/skills/) · [`skill.md` ↗](/skill.md)
- **Documentación legible por máquinas**: [`llms.txt` ↗](/llms.txt) · [`openapi.json` ↗](/openapi.json)
