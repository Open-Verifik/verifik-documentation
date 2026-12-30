# SDKs et méthodes d'intégration

> Choisissez le mode d'intégration Verifik adapté à votre architecture — flux Web hébergés (redirection et iframe), API REST auto-hébergées, capture biométrique, SmartAccess OIDC/Passkeys ou Verifik MCP.
> Canonical docs: https://docs.verifik.co/verifik-fr/sdks/

Verifik est conçu pour éviter tout verrouillage dans un SDK propriétaire lourd. Choisissez entre **flux hébergés sans code**, **API REST standard** dans n'importe quel langage, **OIDC / WebAuthn standard** ou **intégration native pour agents IA via `@verifik/mcp`**.

## Matrice comparative des intégrations

| Méthode d'intégration | Idéal pour | Effort | Frontend requis | Documentation clé |
| :--- | :--- | :--- | :--- | :--- |
| **Flux Web hébergés (Redirection / Iframe)** | Onboarding KYC/KYB le plus rapide (`SmartEnroll`) et connexion sans mot de passe (`SmartAccess`) | Quelques minutes | Lien de redirection ou `<iframe>` | [SmartEnroll](/verifik-fr/smartenroll/), [SmartAccess](/verifik-fr/smartaccess/) |
| **API REST auto-hébergées** | Contrôle UX total sur plus de 240 contrôles ID, KYB, Véhicules, Vivacité et Antécédents | Quelques heures | Personnalisé ou backend uniquement | [Référence API](/verifik-fr/api-reference/overview/) |
| **Capture biométrique Web / Mobile** | Interface caméra sur mesure pour PAD facial (`iBeta N2`) et Document Liveness | 1 à 2 jours | Caméra WebRTC / iOS / Android | [Exigences d'image faciale](/verifik-fr/biometrics/face-image-requirements/), [Document Liveness](/verifik-fr/resources/document-liveness/) |
| **SmartAccess OIDC et Passkeys** | Authentification prête à l'emploi via OAuth 2.0 / OIDC, PKCE (`S256`), Passkeys et TOTP | Quelques heures | N'importe quelle bibliothèque OIDC | [OIDC et JWKS](/verifik-fr/access/oidc-and-jwks/), [Passkeys et MFA](/verifik-fr/access/passkeys-magic-links-mfa/) |
| **MCP Verifik (`@verifik/mcp`)** | Découverte et intégration autonomes dans Cursor, Claude Code, VS Code et Codex | 2 minutes | Aucun (piloté par agent) | [IA et MCP](/verifik-fr/ai/mcp/), [Agent Skills](/verifik-fr/ai/skills/) |

---

## 1. Flux Web hébergés (Redirection et Iframe)

Lancez un parcours complet de vérification ou d'authentification sans développer d'interface caméra, de logique de renvoi OTP ou de recadrage documentaire.

- **SmartEnroll** gère formulaires d'inscription, OTP e-mail/SMS/WhatsApp, OCR de pièce, Document Liveness, vivacité faciale et contrôles officiels, puis redirige vers votre `redirectUrl` et déclenche des webhooks signés vers votre backend.
- **SmartAccess** fournit une authentification sans mot de passe hébergée avec Passkeys, liens magiques, MFA TOTP et renforcement biométrique.
- **API compagnons** pour pré-créer les sessions et consulter les résultats côté serveur : voir [API compagnon SmartEnroll](/verifik-fr/smartenroll/smartenroll-api-companion/).

| Parcours hébergé (`access.verifik.co`) | Format d'URL | Cas d'usage |
| :--- | :--- | :--- |
| **Connexion SmartAccess** | `https://access.verifik.co/sign-in/{projectId}` | OTP sans mot de passe, Passkeys, liens magiques, MFA TOTP, OIDC |
| **SmartEnroll (KYC v2)** | `https://access.verifik.co/verify/{projectId}` | Parcours d'inscription d'identité (formulaire, OCR, Document Liveness, vivacité faciale) |
| **Reprise de session** | `https://access.verifik.co/s/{code}` | Lien court de continuité pour les dossiers en pause |
| **Step-Up Auth lié à l'action** | `https://access.verifik.co/step-up/{challengeId}` | Défi AAL2 fail-closed (Passkey, TOTP, vivacité faciale, HumanID, KYC) avec preuves JWKS ES256 |
| **Portail de sécurité hébergé** | `https://access.verifik.co/account/security` | Gestion libre-service des Passkeys, sessions actives et MFA TOTP |
| **Vérification d'entreprise (KYB)** | `https://access.verifik.co/verify-business` · `/k/{code}` | Dossier société, documents et KYC du représentant légal |
| **SmartLink v3** | `https://access.verifik.co/l/{code}` | Lien hébergé partageable en un clic |

```html
<!-- Intégrer un flux hébergé SmartEnroll v2 (verify) ou SmartAccess (sign-in) avec permissions caméra et Passkey -->
<iframe
  src="https://access.verifik.co/verify/YOUR_PROJECT_ID"
  allow="camera; microphone; publickey-credentials-get"
  style="width: 100%; min-height: 680px; border: 0; border-radius: 14px;"
  title="Flux de vérification Verifik"
></iframe>
```

> **INFO: Conservez vos jetons côté serveur**
Les URL de projet hébergé utilisent des identifiants publics de projet. N'exposez jamais votre JWT `VERIFIK_TOKEN` ou `VERIFIK_API_TOKEN` dans le code JavaScript navigateur ou dans une application mobile.

---

## 2. API REST auto-hébergées

Tous les endpoints Verifik résident sous `https://api.verifik.co/v2/` (ou `/v3/`) et s'authentifient avec un en-tête standard `Authorization: Bearer `. Utilisez directement le client HTTP natif de votre langage.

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

// Exemple : vérification de cédula colombienne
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

## 3. Capture biométrique Web et Mobile

Lorsque vous construisez une interface caméra personnalisée sur Web (WebRTC `getUserMedia`), iOS (`AVFoundation`) ou Android (`CameraX`) pour alimenter les API biométriques et anti-usurpation Verifik :

### Vivacité faciale et comparaison (`POST /v2/face-recognition/liveness`)
- **PAD passif iBeta Niveau 2 sur image unique** — aucun mouvement de tête ni clignement requis.
- Capturez un portrait bien éclairé avec un cadre facial d'au moins **`224×224` px**, une marge minimale de **`25` px**, une distance interpupillaire **`≥ 80` px** et une inclinaison maximale de **`±30°`**.
- Renseignez précisément `os: "IOS" | "ANDROID" | "DESKTOP"` pour adapter les seuils de qualité à la plateforme.
- Consultez les codes de rejet et recommandations dans [Exigences d'image faciale](/verifik-fr/biometrics/face-image-requirements/).

### Vivacité des documents (`POST /v2/document-liveness`)
- Photographiez la pièce complète sur une surface mate et contrastée sans reflet de flash.
- Envoyez du Base64 brut, un URI `data:image/...;base64,...` ou une URL HTTPS Verifik autorisée (`JPEG`, `PNG`, `WebP`, `HEIC`, max **`8 Mo`**).
- Ajustez indépendamment les calibrations `SOFT` / `REGULAR` / `HARD` — testez en direct dans le [Simulateur Document Liveness](/verifik-fr/demos/).

---

## 4. SDKs SmartAccess et authentification standard (OIDC et Passkeys)

Utilisez nos SDK officiels sans dépendance (`@verifik/access`, `@verifik/access-react`, `@verifik/access-nextjs`, `@verifik/access-angular`) ou branchez n'importe quelle bibliothèque OIDC standard (`next-auth`, `openid-client`, `passport-openidconnect`, `AppAuth` sur iOS/Android) :

- **Packages npm officiels** :
  - [`@verifik/access`](/verifik-fr/access/sdks/core/) — SDK Core TypeScript sans dépendance (`~9,2 Ko` gzippé ; Navigateur, Node.js 18+, Edge)
  - [`@verifik/access-react`](/verifik-fr/access/sdks/react/) — React 18+/19+ Context, Hooks, `SignInButton` et `StepUpGuard`
  - [`@verifik/access-nextjs`](/verifik-fr/access/sdks/nextjs/) — Gestionnaires BFF Next.js App Router, Edge Middleware et cookies scellés `__Host-` AES-GCM
  - [`@verifik/access-angular`](/verifik-fr/access/sdks/angular/) — Fournisseur autonome Angular 17+, Signals, gardes fonctionnels et intercepteur restreint par origine
  - Consultez la **[Vue d'ensemble des SDKs SmartAccess](/verifik-fr/access/sdks/)**
- **Découverte OIDC** : `/.well-known/openid-configuration`
- **Clés publiques de signature** : `/.well-known/jwks.json`
- **Sécurité** : Authorization Code + PKCE (`S256`), rotation des jetons de rafraîchissement avec détection de réutilisation, Passkeys FIDO2/WebAuthn (`acr: "aal2"`), authentification Step-Up à 5 facteurs, [portail hébergé `/account/security`](/verifik-fr/access/security-portal/) et webhooks `auth.*` signés HMAC-SHA256.

    - [Fournisseur OIDC et JWKS ES256](/verifik-fr/access/oidc-and-jwks/): Configurez Authorization Code + PKCE, vérifiez les jetons d'identité via JWKS tournants et renouvelez vos jetons en toute sécurité.

    - [Passkeys, liens magiques et TOTP](/verifik-fr/access/passkeys-magic-links-mfa/): Ajoutez des Passkeys WebAuthn matérielles, des liens magiques à usage unique et une MFA TOTP RFC 6238.

---

## 5. Agents IA et `@verifik/mcp`

Équipez Cursor, Claude Code, VS Code Copilot ou OpenAI Codex d'outils Verifik synchronisés avec votre catalogue via notre serveur MCP officiel et le package npm :

#### MCP hébergé (HTTP)

```bash
# Claude Code — transport Streamable HTTP
claude mcp add --transport http verifik https://mcp.verifik.co/mcp \
  --header "Authorization: Bearer $VERIFIK_API_TOKEN"
```

#### CLI local (@verifik/mcp)

```bash
# Transport stdio local via npx
VERIFIK_API_TOKEN="YOUR_TOKEN" npx -y @verifik/mcp
```

- **Guide MCP complet** : [Configuration IA et MCP](/verifik-fr/ai/mcp/)
- **Skills modulaires** : [Agent Skills](/verifik-fr/ai/skills/) · [`skill.md` brut ↗](/skill.md)
- **Documentation machine** : [`llms.txt` ↗](/llms.txt) · [`openapi.json` ↗](/openapi.json)
