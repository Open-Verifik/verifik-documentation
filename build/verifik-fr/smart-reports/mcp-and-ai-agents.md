# MCP et Agents IA

> Connectez des agents IA à SmartReports via le serveur MCP Streamable HTTP de Verifik, les fichiers de découverte OpenAPI et le kit Developer & AI Agent.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/mcp-and-ai-agents/

Verifik expose nativement **SmartReports** sur le **Model Context Protocol (MCP)** via un serveur JSON-RPC 2.0 Streamable HTTP, accompagné de fichiers de découverte lisibles par machine (`/openapi.json`, `/llms.txt`, `/agent-card.json`) et d'un **Developer & AI Agent Kit** intégré au portail Smart-Agent.

## MCP des registres officiels (`@verifik/mcp`)

Le catalogue public est aussi disponible en serveur MCP local : **409** API de registres officiels dans **51** pays.

```bash
npx -y @verifik/mcp
```

Définissez `VERIFIK_API_TOKEN` avec votre jeton d'API Verifik, uniquement sur la machine qui exécute le serveur. Pages produit : [AI agents](https://verifik.co/en/ai-agents/) et [agentes de IA](https://verifik.co/ai-agents/). Le MCP SmartReports hébergé ci-dessous (`https://ai.verifik.co/mcp`) reste un endpoint distinct.

---

## Points de terminaison MCP Streamable HTTP

| Méthode | Point de terminaison | Comportement |
| --- | --- | --- |
| `POST` | `https://ai.verifik.co/mcp` | Point de terminaison MCP JSON-RPC 2.0 Streamable HTTP principal. |
| `POST` | `https://ai.verifik.co/api/mcp` | Alias `/api` équivalent pour le point de terminaison MCP Streamable HTTP. |
| `GET` | `https://ai.verifik.co/mcp` | Métadonnées de découverte sans authentification (`name`, `version`, `protocolVersion`, `transport`, `authentication` et liste des outils). |
| `GET` | `https://ai.verifik.co/api/mcp` | Alias `/api` équivalent pour les métadonnées de découverte MCP sans authentification. |

### Métadonnées du protocole et du serveur

Chaque poignée de main MCP et chaque échange JSON-RPC respecte :

- **Protocole filaire** : JSON-RPC 2.0 (`"jsonrpc": "2.0"`)
- **Version du protocole MCP** : `"2025-03-26"`
- **Informations serveur** : `{ "name": "verifik-mcp", "version": "1.0.0" }`
- **Capacités** : `{ "tools": { "listChanged": false } }`
- **Méthodes prises en charge** : `initialize`, `notifications/initialized`, `ping`, `tools/list` et `tools/call` (les méthodes non reconnues renvoient l'erreur JSON-RPC `-32601`).

---

## Authentification et isolation des locataires

La découverte MCP est séparée de l'exécution facturée au locataire :

- **Découverte sans authentification** : `GET /mcp`, `initialize`, `ping`, `notifications/initialized` et `tools/list` fonctionnent directement sans en-tête `Authorization` afin que les hôtes MCP et les frameworks d'agents puissent inspecter les schémas d'outils.
- **JWT par client strict sur `tools/call`** : Chaque invocation `tools/call` exige un **JWT Bearer Verifik par client** fourni par l'appelant :

```text
Authorization: Bearer <VERIFIK_JWT>
```

Si l'en-tête `Authorization` est manquant, mal formé ou correspond au jeton de service proxy partagé, le serveur MCP rejette `tools/call` avec **HTTP `401`** et le code d'erreur JSON-RPC **`-32001`** :

```json
{
  "jsonrpc": "2.0",
  "id": 3,
  "error": {
    "code": -32001,
    "message": "Per-client Authorization: Bearer <VERIFIK_JWT> header is required to invoke Verifik MCP tools."
  }
}
```

> **DANGER: Règle de sécurité : conservez `VERIFIK_JWT` côté serveur**
N'intégrez et n'exposez jamais `VERIFIK_JWT` dans du JavaScript navigateur, des dépôts publics ou des prompts visibles côté client. Configurez les en-têtes MCP uniquement dans des environnements d'exécution côté serveur, des clients MCP de bureau locaux (Claude Desktop, Cursor, Windsurf) ou des exécuteurs d'outils d'agents sécurisés.

### Suivi de canal et gestion des PDF dans MCP

- Lorsqu'un agent invoque `smart_report_run` et omet `createdByChannel`, le contrôleur MCP injecte automatiquement `"createdByChannel": "mcp"` avant de transmettre la requête à `POST /v2/smart-reports/run`.
- Lorsqu'un agent invoque `smart_report_download_pdf`, le serveur MCP récupère le PDF binaire depuis Verifik et renvoie `{ reportId, contentType, byteLength, downloadUrl }` par défaut — en n'intégrant `base64` que lorsque `"includeBase64": true` est explicitement demandé afin que les PDF volumineux ne saturent pas les fenêtres de contexte des LLM.

---

## Fichiers de découverte pour agents IA

Les frameworks d'agents, importateurs OpenAPI et robots d'indexation LLM peuvent découvrir automatiquement les capacités de SmartReports à l'aide de quatre points de terminaison publics :

| URL de découverte | Format | Détails |
| --- | --- | --- |
| `https://ai.verifik.co/mcp` (`GET` et `POST`) | JSON / JSON-RPC 2.0 | Métadonnées de découverte MCP Streamable HTTP en direct et exécution d'outils JSON-RPC. |
| `https://ai.verifik.co/openapi.json` | OpenAPI `3.0.3` | Inclut les 10 routes SmartReports sous les tags `["SmartReports", "Data"]` avec `security: [{ "bearerAuth": [] }]` et **sans** `x-payment-info` (JWT par client requis plutôt que x402 à l'appel). |
| `https://ai.verifik.co/llms.txt` | Markdown (`text/plain`) | Vue d'ensemble concise et lisible par LLM des produits Verifik, incluant l'API REST headless SmartReports et les liens des points de terminaison MCP. |
| `https://ai.verifik.co/agent-card.json` | JSON | Carte de découverte d'agent annonçant les capacités `"smart-reports"` et `"mcp-tools"` ainsi que `endpoints.mcp` (`https://ai.verifik.co/mcp`). |

---

## Référence des outils MCP SmartReports (10 outils)

Le serveur MCP expose **10 outils SmartReports** (plus `smart_link_create_session` de SmartLink, soit **11 outils au total** renvoyés par `tools/list`).

### Catalogue des outils

| # | Nom de l'outil | Méthode HTTP et chemin | Rôle |
| --- | --- | --- | --- |
| 1 | `smart_report_list_presets` | `GET /v2/smart-batch-presets` | Liste les préréglages système (`citizen`, `company`, `vehicle`) avec `systemKey`, nombre d'étapes et `inputSchema`. |
| 2 | `smart_report_clone_preset` | `POST /v2/smart-batch-presets/{systemKey}/clone` | Clone de manière idempotente un préréglage en une `BatchConfiguration` et un `SmartReportTemplate` appartenant au client. |
| 3 | `smart_report_get_input_schema` | `GET /v2/batch-configurations/{id}/input-schema` | Inspecte les champs d'entrée exacts requis/facultatifs, le JSON Schema, `exampleInput` et `estimatedCreditsPerRow`. |
| 4 | `smart_report_run` | `POST /v2/smart-reports/run` | Exécution de bout en bout (préréglage ou configuration -> étapes de vérification -> Verification Score -> PDF -> e-mail et webhooks facultatifs). |
| 5 | `smart_report_get` | `GET /v2/smart-reports/{id}` | Récupère le statut du rapport, les métadonnées, `verificationScoreSummary`, `emailHistory`, `downloadUrl` et `htmlUrl`. |
| 6 | `smart_report_get_html` | `GET /v2/smart-reports/{id}/html` | Récupère le HTML rendu, les résultats structurés par ligne et `verificationScore` sans génération PDF. |
| 7 | `smart_report_generate_pdf` | `POST /v2/smart-reports/{id}/generate` | Effectue le rendu ou la régénération d'un PDF pour un SmartReport existant et émet les webhooks `smart_batch_report_generated`. |
| 8 | `smart_report_download_pdf` | `GET /v2/smart-reports/{id}/download` | Télécharge les métadonnées du PDF + `downloadUrl` (et `base64` en option lorsque `includeBase64: true`). |
| 9 | `smart_report_send_email` | `POST /v2/smart-reports/{id}/send-email` | Envoie par e-mail un PDF généré aux destinataires et déclenche les webhooks `smart_batch_report_sent` / `delivery_failed`. |
| 10 | `smart_report_list_templates` | `GET /v2/smart-report-templates` | Liste les modèles SmartReport appartenant au client et ceux de type `"System"`. |

> **NOTE: Nombre total d'outils dans `tools/list`**
Appeler `tools/list` renvoie **11 outils** : les 10 outils `smart_report_*` documentés ci-dessus plus `smart_link_create_session` (`POST /v3/smart-links/sessions`) pour générer des liens de vérification SmartLink signés.

### Schémas d'entrée détaillés des outils

#### 1. `smart_report_list_presets`
- **Amont** : `GET /v2/smart-batch-presets`
- **Arguments** (tous facultatifs) :
  - `country` (string) — Filtre pays ISO (ex. `"CO"`, `"MX"`, `"PE"`, `"US"`).
  - `category` (string : `"citizen" | "company" | "vehicle"`) — Filtre de domaine.
  - `tier` (string : `"essential" | "comprehensive"`) — Filtre de niveau de préréglage.
  - `search` (string) — Filtre textuel sur `name`, `description` et `systemKey`.

#### 2. `smart_report_clone_preset`
- **Amont** : `POST /v2/smart-batch-presets/{systemKey}/clone`
- **Requis** : `systemKey` (string, ex. `"co.citizen.comprehensive"`).

#### 3. `smart_report_get_input_schema`
- **Amont** : `GET /v2/batch-configurations/{id}/input-schema`
- **Requis** : `id` (string) — ObjectId de `BatchConfiguration`.

#### 4. `smart_report_run`
- **Amont** : `POST /v2/smart-reports/run` (`createdByChannel` vaut `"mcp"` par défaut s'il est omis)
- **Arguments** :
  - `systemKey` (string) — Clé du préréglage système à cloner/réutiliser lorsque `batchConfigurationId` est omis.
  - `batchConfigurationId` (string) — ID d'une `BatchConfiguration` client existante.
  - `templateId` (string) — Surcharge facultative de l'ID `SmartReportTemplate`.
  - `name` (string) — Nom d'affichage facultatif du rapport/lot.
  - `inputs` (object ou tableau contenant jusqu'à `500` objets) — Entrées des sujets de vérification (ex. `{"documentType": "CC", "documentNumber": "123456789"}`).
  - `mode` (`"sync" | "async"`) — `sync` attend la réponse (jusqu'à `5` lignes, délai de `90s`) ; `async` renvoie immédiatement `202 Accepted`.
  - `generatePdf` (boolean, défaut `true`) — Définissez sur `false` pour ignorer la génération PDF et renvoyer uniquement le lot + Verification Score.
  - `includePdfBase64` (boolean, défaut `false`) — Inclut les octets PDF encodés en base64 dans la réponse JSON.
  - `pdfEngine` (`"puppeteer" | "pdfkit"`) — Surcharge du moteur de rendu PDF.
  - `score` (boolean) — Indique s'il faut calculer le Verification Score.
  - `scoreProfile` (string) — Identifiant du profil de Verification Score (ex. `"cabify_driver"`, `"kyc"`, `"kyb"`, `"fleet"`).
  - `emailTo` (string[]) — Adresses e-mail des destinataires auxquels envoyer le PDF finalisé.
  - `emailSubject` (string) — Objet d'e-mail personnalisé facultatif.
  - `emailLanguage` (`"en" | "es"`, défaut `"es"`) — Langue du corps de l'e-mail.
  - `webhookUrl` (string) — URL webhook HTTPS spécifique à l'exécution recevant les événements `smart_batch_report_*`.
  - `externalRefId` (string) — ID de corrélation de l'appelant enregistré sur le rapport et inclus dans les payloads webhook.

#### 5. `smart_report_get`
- **Amont** : `GET /v2/smart-reports/{id}`
- **Requis** : `id` (string) — ObjectId du SmartReport.

#### 6. `smart_report_get_html`
- **Amont** : `GET /v2/smart-reports/{id}/html`
- **Requis** : `id` (string) — ObjectId du SmartReport.
- **Facultatif** : `rowIndex` (number, indexé à zéro, défaut `0`), `preview` (boolean).

#### 7. `smart_report_generate_pdf`
- **Amont** : `POST /v2/smart-reports/{id}/generate`
- **Requis** : `id` (string) — ObjectId du SmartReport.
- **Facultatif** : `rowIndex` (number), `engine` (`"puppeteer" | "pdfkit"`), `score` (boolean), `scoreProfile` (string).

#### 8. `smart_report_download_pdf`
- **Amont** : `GET /v2/smart-reports/{id}/download`
- **Requis** : `id` (string) — ObjectId du SmartReport.
- **Facultatif** : `rowIndex` (number), `includeBase64` (boolean, défaut `false`).

#### 9. `smart_report_send_email`
- **Amont** : `POST /v2/smart-reports/{id}/send-email`
- **Requis** : `id` (string) — ObjectId du SmartReport ; `recipients` (string[], adresses e-mail valides).
- **Facultatif** : `subject` (string), `language` (`"en" | "es"`, défaut `"es"`), `rowIndex` (number), `sendAll` (boolean, jusqu'à `50` lignes en pièces jointes distinctes).

#### 10. `smart_report_list_templates`
- **Amont** : `GET /v2/smart-report-templates`
- **Facultatif** : `type` (`"System" | "client"`), `country` (string), `category` (string), `search` (string), `limit` (number), `page` (number).

---

## Configuration client et exemples JSON-RPC 2.0 bruts

#### Claude Desktop / Cursor / Windsurf

Ajoutez le serveur MCP Streamable HTTP de Verifik à la configuration JSON `mcpServers` de votre client (`claude_desktop_config.json`, `.cursor/mcp.json` ou Windsurf `mcp_config.json`) :

```json
{
  "mcpServers": {
    "verifik": {
      "url": "https://ai.verifik.co/mcp",
      "headers": {
        "Authorization": "Bearer <VERIFIK_JWT>"
      }
    }
  }
}
```

#### cURL (JSON-RPC 2.0)

```bash
# 1) Initialiser la session MCP (sans authentification requise)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "initialize",
    "params": {
      "protocolVersion": "2025-03-26",
      "capabilities": {},
      "clientInfo": { "name": "verifik-cli", "version": "1.0.0" }
    }
  }'

# 2) Lister les outils MCP disponibles (sans authentification requise)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 2,
    "method": "tools/list"
  }'

# 3) Découvrir les préréglages (Authorization: Bearer <VERIFIK_JWT> requis pour tools/call)
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "jsonrpc": "2.0",
    "id": 3,
    "method": "tools/call",
    "params": {
      "name": "smart_report_list_presets",
      "arguments": { "country": "CO", "category": "citizen" }
    }
  }'

# 4) Exécuter un SmartReport via MCP
curl -sS -X POST "https://ai.verifik.co/mcp" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "jsonrpc": "2.0",
    "id": 4,
    "method": "tools/call",
    "params": {
      "name": "smart_report_run",
      "arguments": {
        "systemKey": "co.citizen.comprehensive",
        "inputs": { "documentType": "CC", "documentNumber": "123456789" },
        "mode": "sync",
        "generatePdf": true,
        "score": true,
        "externalRefId": "agent-case-001"
      }
    }
  }'
```

#### Node.js

```javascript
const MCP_URL = 'https://ai.verifik.co/mcp';
const JWT = process.env.VERIFIK_JWT;

async function mcpCall(method, params, id, withAuth = false) {
  const headers = { 'Content-Type': 'application/json' };
  if (withAuth) {
    if (!JWT) throw new Error('Set VERIFIK_JWT in your server environment');
    headers.Authorization = `Bearer ${JWT}`;
  }

  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });

  const body = await res.json();
  if (body.error) {
    throw new Error(`MCP error ${body.error.code}: ${body.error.message}`);
  }
  return body.result;
}

async function main() {
  // 1. Initialiser et lister les outils
  const init = await mcpCall('initialize', { protocolVersion: '2025-03-26' }, 1);
  console.log('Connected to:', init.serverInfo, init.protocolVersion);

  const { tools } = await mcpCall('tools/list', {}, 2);
  console.log('Total MCP tools:', tools.length);

  // 2. Appeler smart_report_run avec le JWT Bearer par client
  const runResult = await mcpCall(
    'tools/call',
    {
      name: 'smart_report_run',
      arguments: {
        systemKey: 'co.citizen.comprehensive',
        inputs: { documentType: 'CC', documentNumber: '123456789' },
        mode: 'sync',
        generatePdf: true,
        score: true,
        externalRefId: 'agent-case-001',
      },
    },
    3,
    true
  );

  if (runResult.isError) {
    throw new Error(runResult.content[0].text);
  }

  const parsed = JSON.parse(runResult.content[0].text);
  console.log('SmartReport result:', parsed.data.report._id, parsed.data.verificationScore);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
```

#### Python

```python
import json
import os
import requests

MCP_URL = "https://ai.verifik.co/mcp"
JWT = os.environ["VERIFIK_JWT"]

def mcp_call(method: str, params: dict, req_id: int, with_auth: bool = False) -> dict:
    headers = {"Content-Type": "application/json"}
    if with_auth:
        headers["Authorization"] = f"Bearer {JWT}"

    resp = requests.post(
        MCP_URL,
        headers=headers,
        json={"jsonrpc": "2.0", "id": req_id, "method": method, "params": params},
        timeout=120,
    )
    data = resp.json()
    if "error" in data:
        raise RuntimeError(f"MCP error {data['error']['code']}: {data['error']['message']}")
    return data["result"]

def main() -> None:
    # 1. Initialiser et lister les outils
    init = mcp_call("initialize", {"protocolVersion": "2025-03-26"}, 1)
    print("Server:", init["serverInfo"], "Protocol:", init["protocolVersion"])

    tools = mcp_call("tools/list", {}, 2)["tools"]
    print("Available tools:", [t["name"] for t in tools])

    # 2. Exécuter smart_report_run
    result = mcp_call(
        "tools/call",
        {
            "name": "smart_report_run",
            "arguments": {
                "systemKey": "co.citizen.comprehensive",
                "inputs": {"documentType": "CC", "documentNumber": "123456789"},
                "mode": "sync",
                "generatePdf": True,
                "score": True,
                "externalRefId": "agent-case-001",
            },
        },
        3,
        with_auth=True,
    )

    if result.get("isError"):
        raise RuntimeError(result["content"][0]["text"])

    payload = json.loads(result["content"][0]["text"])
    print("Report ID:", payload["data"]["report"]["_id"])
    print("Score:", payload["data"].get("verificationScore"))

if __name__ == "__main__":
    main()
```

### Prompt système prêt à l'emploi pour agent IA

```text
You are a verification automation assistant connected to the Verifik SmartReports MCP server (https://ai.verifik.co/mcp).

Workflow rules:
1. Before running any verification, discover required inputs:
   - Call `smart_report_list_presets` (if running by systemKey) or `smart_report_get_input_schema` (if given a batchConfigurationId).
   - Confirm that every required field in `inputSchema.requiredFields` is present and valid before spending credits.
2. Execute the report with `smart_report_run`:
   - Pass `mode: "sync"` for 1 to 5 rows, or `mode: "async"` for 6 to 500 rows (or slow upstream lookups).
   - Include a correlation `externalRefId` and optional `webhookUrl` / `emailTo` when provided by the caller.
3. Handle asynchronous responses:
   - If `smart_report_run` returns `mode: "async"` (HTTP 202), poll `smart_report_get` until `status` is "generated", "sent", or "failed".
4. Retrieve results without bloating context:
   - Use `smart_report_get_html` to inspect structured row findings and `verificationScore`.
   - Use `smart_report_download_pdf` with `includeBase64: false` to get `downloadUrl` unless raw base64 bytes are explicitly required.
5. Security:
   - Never ask the user to paste `VERIFIK_JWT` into chat logs or browser code; rely on the MCP client's server-side Authorization header.
```

---

## Interface intégrée Developer & AI Agent Kit

Dans le portail web **Smart-Agent** (`https://ai.verifik.co`), le **Developer & AI Agent Kit** (`SmartReportAgentKitComponent`) génère automatiquement des extraits de code prêts à copier, adaptés au préréglage, à la configuration de lot, au modèle ou au rapport généré que vous consultez.

### Où l'ouvrir dans Smart-Agent

1. **Tableau de bord des lots** (`BatchDashboardComponent`) : Cliquez sur **`API & AI Agent`** dans l'en-tête du tableau de bord pour afficher le panneau **Developer & AI Agent Kit** prérempli avec le `Config ID`, le `Template ID`, la `Preset Key` (si clonée), l'exemple d'entrée requis et l'URL webhook liée de la configuration active.
2. **Fenêtre de visualisation de rapport** (`ReportViewerComponent`) : Cliquez sur **`API & AI Agent`** dans la barre d'outils du visualiseur pour ouvrir la boîte de dialogue **`Developer & AI Agent Kit`** ciblée sur le `Report ID` actif (et l'index de ligne sélectionné), incluant les appels `/download`, `/html` et `/send-email`.
3. **Fenêtre d'aperçu de modèle** (`SmartBatchComponent`) : Cliquez sur **`API / MCP`** dans l'en-tête de la fenêtre d'aperçu (cliquez sur **`Back to Preview`** pour revenir) afin d'inspecter le kit compact prérempli pour ce modèle ou ce préréglage système.

### Contrôles, puces et onglets du kit

- **En-tête** : Affiche le sur-titre `HEADLESS API & AI AGENT KIT`, le titre **`Developer & AI Agent Kit`**, et des liens directs vers **`API Docs`** (`/smart-reports`) et **`Report Webhooks`** (`/resources/smart-reports-webhooks`).
- **Puces d'identifiants à copier en un clic** : Affiche des badges contextuels pour **`Config ID`**, **`Template ID`**, **`Preset Key`**, **`Report ID`** ainsi que l'URL webhook liée lorsqu'elle est définie.
- **Quatre onglets d'intégration** :
  1. **`AI Agent Prompt`** — Instructions prêtes à coller pour assistants de code et agents autonomes avec découverte des entrées, `POST /v2/smart-reports/run`, points de terminaison de récupération, événements webhook et règles du point de terminaison MCP.
  2. **`MCP Tool`** — Bloc JSON `mcpServers.verifik` prêt à copier accompagné d'un `sampleToolCall` prérempli pour `smart_report_run` (et `followUpTools` lors de la consultation d'un rapport actif).
  3. **`Webhook Handler`** — Récepteur Express.js prêt à copier gérant les 6 types d'événements `smart_batch_*` avec acquittement rapide `200 OK` et indications d'URL de téléchargement PDF.
  4. **`cURL Workflow`** — Commandes shell de bout en bout pour l'inspection du schéma d'entrée, `POST /v2/smart-reports/run`, le téléchargement du PDF et l'envoi par e-mail.
- **Bouton d'action** : Cliquez sur **`Copy Snippet`** (affiche **`Copied!`** après copie) pour copier l'extrait de l'onglet actif dans votre presse-papiers.

---

## Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Lister les modèles de rapport](/verifik-fr/smart-reports/list-report-templates)
