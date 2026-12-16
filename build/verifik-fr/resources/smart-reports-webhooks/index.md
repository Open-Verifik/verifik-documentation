# Webhooks SmartReports

> Catalogue des événements webhook, résolution de l'URL cible, calendrier des tentatives et schémas de payload pour le cycle de vie SmartReports et SmartBatch.

> Canonical docs: https://docs.verifik.co/verifik-fr/resources/smart-reports-webhooks/
### Vue d'ensemble

SmartReports et SmartBatch livrent des notifications de cycle de vie via le pipeline partagé **Webhook** et **Smart Monitor** de Verifik (`WebhookEvents`). Dès qu'une ligne de lot se termine, qu'un lot s'achève, que le rendu PDF d'un rapport réussit (ou échoue) ou qu'un envoi par e-mail aboutit (ou rebondit), Verifik envoie un événement typé `smart_batch_*` via HTTP `POST`.

> **INFO: Format de livraison HTTP et sécurité**

Chaque livraison est une requête HTTP **`POST`** vers votre URL cible avec un délai d'expiration de **`5000 ms` (`5` secondes)** et une enveloppe JSON :

```json
{
  "type": "smart_batch_report_generated",
  "object": { }
}
```

- **`type`** — Identifiant exact de l'événement `smart_batch_*` (`smart_batch_report_generated`, `smart_batch_report_sent`, etc.).
- **`object`** — Payload spécifique à l'événement. Les champs internes sensibles (`encryptedOcr` et `prompt`) sont retirés s'ils sont présents.
- **Pas d'en-tête de signature HMAC** : Les livraisons produit `smart_batch_*` n'envoient **pas** actuellement d'en-tête `x-verifik-signature`. Utilisez toujours **HTTPS**, protégez votre URL d'écoute avec un jeton secret dans le chemin ou un secret en paramètre de requête / en-tête sur votre URL configurée, et validez `object.reportId` / `object.batchId` ainsi que `object.externalRefId` auprès de `GET https://api.verifik.co/v2/smart-reports/{id}` (avec `Authorization: Bearer `) avant de déclencher des actions en aval irréversibles.

Traitez les nouveaux champs facultatifs ajoutés à `object` comme additifs.

---

### Choix de l'URL cible

La résolution de l'URL cible dépend de l'origine de l'événement, selon qu'il provient d'une opération **SmartReport** ou d'une exécution **SmartBatch** :

> **TIP: Ordre de résolution de l'URL cible**

1. **Événements de rapport** (`smart_batch_report_generated`, `smart_batch_report_generation_failed`, `smart_batch_report_sent`, `smart_batch_report_delivery_failed`) :
   1. Surcharge **`report.webhookUrl`** par rapport / par exécution (transmise dans `POST /v2/smart-reports/run` ou `POST /v2/smart-reports`).
   2. **`batchConfiguration.notification.webhookUrl`** sur la `BatchConfiguration` du lot.
   3. Si aucune des deux n'existe, **aucun webhook n'est envoyé**.
2. **Événements d'exécution de lot et de ligne** (`smart_batch_row_completed`, `smart_batch_batch_completed`) :
   - Utilise `options.webhookUrl` lorsqu'il est transmis explicitement, ou **`batchConfiguration.notification.webhook`** / **`batchConfiguration.notification.webhookUrl`**.
   - *Note* : Les exécutions asynchrones `FeatureRunner` (`smart-batch-run-sync`) émettent `smart_batch_batch_completed` en utilisant **`batchConfiguration.notification.webhookUrl`** et incluent `runId` et `creditsSpent` dans `object`.

Lorsqu'une `webhookUrl` est résolue, Verifik recherche ou crée automatiquement un enregistrement `Webhook` client actif (`Smart Batch — <name>`) et y associe la `BatchConfiguration` afin que l'historique des livraisons apparaisse dans **Smart Monitor**.

---

### Garanties de livraison et calendrier des tentatives

- **Critère de succès** : Votre point de terminaison doit renvoyer une réponse HTTP **`2xx`** en moins de **`5000 ms`**. Renvoyez `200 OK` immédiatement et déportez les téléchargements de PDF ou les écritures en base de données vers un worker en arrière-plan.
- **Calendrier des tentatives** : En cas de réponse non-2xx, de délai d'attente dépassé ou d'erreur de connexion, Verifik programme jusqu'à **`6` nouvelles tentatives** selon les intervalles de temporisation **`[60, 60, 120, 120, 360, 720]` minutes** (1 h, 1 h, 2 h, 2 h, 6 h, 12 h), arrondis au palier de 10 minutes le plus proche.
- **E-mails de notification facultatifs en cas d'échec/succès** : Si l'enregistrement `Webhook` lié configure `notification.email` et active `notification.success` ou `notification.fail`, Verifik envoie une alerte par e-mail dès la **tentative 1**.

---

### Cycle de vie des événements

```mermaid
flowchart TD
    B["Lot en cours"] -->|"smart_batch_row_completed\n(mode ligne par ligne)"| R["Lignes terminées"]
    B -->|"smart_batch_batch_completed"| F["Lot finalisé"]
    R --> F
    F -->|"Rendu PDF + score"| G{"Résultat PDF"}
    G -->|"succès"| EV1["smart_batch_report_generated"]
    G -->|"erreur"| EV2["smart_batch_report_generation_failed"]
    EV1 -->|"emailTo / send-email facultatif"| E{"Résultat e-mail"}
    E -->|"envoyé"| EV3["smart_batch_report_sent"]
    E -->|"échoué"| EV4["smart_batch_report_delivery_failed"]
```

---

### Catalogue des événements

Cliquez sur n'importe quel événement `smart_batch_*` ci-dessous pour inspecter son payload JSON complet, son contrat de livraison et de tentatives, le schéma des champs et des exemples de récepteur prêts à copier :

| Type d'événement | Déclenchement | Référence (.md) |
| --- | --- | --- |
| `smart_batch_report_generated` | Fired when a SmartReport PDF finishes rendering (`status: "generated"`), providing download paths and optional `verificationScore`. | [smart_batch_report_generated](https://docs.verifik.co/verifik-fr/resources/webhooks/events/smart-batch-report-generated.md) |
| `smart_batch_report_generation_failed` | Fired when SmartReport PDF rendering aborts (`status: "failed"`), including the failure reason in `object.error`. | [smart_batch_report_generation_failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/smart-batch-report-generation-failed.md) |
| `smart_batch_report_sent` | Fired when email delivery of a generated SmartReport PDF succeeds (`status: "sent"`). | [smart_batch_report_sent](https://docs.verifik.co/verifik-fr/resources/webhooks/events/smart-batch-report-sent.md) |
| `smart_batch_report_delivery_failed` | Fired when email delivery of a SmartReport PDF fails or bounces (`status: "failed"`). | [smart_batch_report_delivery_failed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/smart-batch-report-delivery-failed.md) |
| `smart_batch_batch_completed` | Fired once when all rows in a `SmartBatch` reach a terminal state (`completed` or `failed`), including aggregate row stats and credits spent. | [smart_batch_batch_completed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/smart-batch-batch-completed.md) |
| `smart_batch_row_completed` | Fired in row-by-row batch mode when an individual row reaches a terminal state (`completed`, `failed`, or `partial`). | [smart_batch_row_completed](https://docs.verifik.co/verifik-fr/resources/webhooks/events/smart-batch-row-completed.md) |

---

### Schémas d'événements et exemples de payload

#### 1. `smart_batch_report_generated`

Déclenché lorsque le rendu PDF d'un SmartReport est terminé (`status: "generated"`).

| Champ | Type | Description |
| --- | --- | --- |
| `object.event` | string | Toujours `"report.generated"`. |
| `object.reportId` | string | ObjectId du SmartReport. |
| `object.batchId` | string | ObjectId du SmartBatch associé. |
| `object.templateId` | string | ObjectId du SmartReportTemplate utilisé pour le rendu PDF. |
| `object.status` | string | `"generated"`. |
| `object.rowIndex` | number | Index de ligne (base zéro) du lot rendu dans le rapport. |
| `object.pdfSize` | number | Taille du fichier PDF généré en octets. |
| `object.pdfEngine` | string | Moteur utilisé (`"puppeteer"` ou `"pdfkit"`). |
| `object.generationDurationMs` | number | Durée du rendu PDF en millisecondes. |
| `object.downloadUrl` | string | Chemin API relatif `/v2/smart-reports/{reportId}/download` pour récupérer le PDF binaire. |
| `object.htmlUrl` | string | Chemin API relatif `/v2/smart-reports/{reportId}/html` pour récupérer le JSON HTML + Verification Score. |
| `object.verificationScore` | object *(facultatif)* | Résumé du score (`score`, `verdict`, `coverage`, `profile`) lorsque le scoring est activé. |
| `object.externalRefId` | string *(facultatif)* | ID de corrélation de l'appelant transmis sur `/run` ou lors de la création du rapport. |
| `object.generatedAt` | string (ISO 8601) | Horodatage de fin de génération. |

```json
{
  "type": "smart_batch_report_generated",
  "object": {
    "event": "report.generated",
    "reportId": "6740a1b2c3d4e5f678901234",
    "batchId": "6740a1b2c3d4e5f678901111",
    "templateId": "6740a1b2c3d4e5f678902222",
    "status": "generated",
    "rowIndex": 0,
    "pdfSize": 184320,
    "pdfEngine": "puppeteer",
    "generationDurationMs": 1420,
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html",
    "verificationScore": {
      "score": 0.9625,
      "verdict": "approve",
      "coverage": 1,
      "profile": "cabify_driver"
    },
    "externalRefId": "case-12345",
    "generatedAt": "2026-11-24T20:15:30.120Z"
  }
}
```

#### 2. `smart_batch_report_generation_failed`

Déclenché lorsque la génération du PDF échoue (`status: "failed"`).

| Champ | Type | Description |
| --- | --- | --- |
| `object.event` | string | Toujours `"report.generation_failed"`. |
| `object.reportId` | string | ObjectId du SmartReport. |
| `object.batchId` | string | ObjectId du SmartBatch associé. |
| `object.templateId` | string | ObjectId du SmartReportTemplate. |
| `object.status` | string | `"failed"`. |
| `object.error` | string | Message d'erreur décrivant la cause de l'interruption du rendu. |
| `object.externalRefId` | string *(facultatif)* | ID de corrélation de l'appelant s'il est présent sur le rapport. |
| `object.failedAt` | string (ISO 8601) | Horodatage de l'échec. |

```json
{
  "type": "smart_batch_report_generation_failed",
  "object": {
    "event": "report.generation_failed",
    "reportId": "6740a1b2c3d4e5f678901234",
    "batchId": "6740a1b2c3d4e5f678901111",
    "templateId": "6740a1b2c3d4e5f678902222",
    "status": "failed",
    "error": "Chromium page timeout while rendering custom font asset",
    "externalRefId": "case-12345",
    "failedAt": "2026-11-24T20:16:02.450Z"
  }
}
```

#### 3. `smart_batch_report_sent`

Déclenché lorsque l'envoi par e-mail du rapport réussit (`status: "sent"`).

| Champ | Type | Description |
| --- | --- | --- |
| `object.event` | string | Toujours `"report.sent"`. |
| `object.reportId` | string | ObjectId du SmartReport. |
| `object.batchId` | string | ObjectId du SmartBatch associé. |
| `object.templateId` | string | ObjectId du SmartReportTemplate. |
| `object.status` | string | `"sent"`. |
| `object.recipients` | string[] | Adresses e-mail des destinataires. |
| `object.subject` | string | Objet de l'e-mail envoyé. |
| `object.messageId` | string | Identifiant du message chez le fournisseur d'e-mail. |
| `object.downloadUrl` | string | Chemin API relatif `/v2/smart-reports/{reportId}/download`. |
| `object.htmlUrl` | string | Chemin API relatif `/v2/smart-reports/{reportId}/html`. |
| `object.externalRefId` | string *(facultatif)* | ID de corrélation de l'appelant s'il est présent sur le rapport. |
| `object.sentAt` | string (ISO 8601) | Horodatage de fin d'envoi de l'e-mail. |

```json
{
  "type": "smart_batch_report_sent",
  "object": {
    "event": "report.sent",
    "reportId": "6740a1b2c3d4e5f678901234",
    "batchId": "6740a1b2c3d4e5f678901111",
    "templateId": "6740a1b2c3d4e5f678902222",
    "status": "sent",
    "recipients": ["compliance@yourcompany.com"],
    "subject": "SmartReport: Colombia Citizen Comprehensive — 2026-11-24",
    "messageId": "<20261124201535.1.abc123@mg.verifik.co>",
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html",
    "externalRefId": "case-12345",
    "sentAt": "2026-11-24T20:15:35.800Z"
  }
}
```

#### 4. `smart_batch_report_delivery_failed`

Déclenché lorsque l'envoi par e-mail du rapport échoue (`status: "failed"`), afin que votre intégration puisse distinguer un envoi échoué d'un envoi jamais tenté.

| Champ | Type | Description |
| --- | --- | --- |
| `object.event` | string | Toujours `"report.delivery_failed"`. |
| `object.reportId` | string | ObjectId du SmartReport. |
| `object.batchId` | string | ObjectId du SmartBatch associé. |
| `object.templateId` | string | ObjectId du SmartReportTemplate. |
| `object.status` | string | `"failed"`. |
| `object.recipients` | string[] | Adresses e-mail des destinataires. |
| `object.subject` | string | Objet de l'e-mail tenté. |
| `object.messageId` | string *(facultatif)* | Identifiant du message chez le fournisseur d'e-mail s'il a été émis avant l'échec. |
| `object.error` | string | Message d'erreur de livraison de l'e-mail. |
| `object.downloadUrl` | string | Chemin API relatif `/v2/smart-reports/{reportId}/download`. |
| `object.htmlUrl` | string | Chemin API relatif `/v2/smart-reports/{reportId}/html`. |
| `object.externalRefId` | string *(facultatif)* | ID de corrélation de l'appelant s'il est présent sur le rapport. |
| `object.sentAt` | string (ISO 8601) | Horodatage de fin de la tentative d'envoi échouée. |

```json
{
  "type": "smart_batch_report_delivery_failed",
  "object": {
    "event": "report.delivery_failed",
    "reportId": "6740a1b2c3d4e5f678901234",
    "batchId": "6740a1b2c3d4e5f678901111",
    "templateId": "6740a1b2c3d4e5f678902222",
    "status": "failed",
    "recipients": ["invalid@nonexistent-domain.test"],
    "subject": "SmartReport: Colombia Citizen Comprehensive — 2026-11-24",
    "messageId": null,
    "error": "Email delivery error 400: invalid recipient domain",
    "downloadUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/download",
    "htmlUrl": "/v2/smart-reports/6740a1b2c3d4e5f678901234/html",
    "externalRefId": "case-12345",
    "sentAt": "2026-11-24T20:15:36.210Z"
  }
}
```

#### 5. `smart_batch_batch_completed`

Déclenché une fois lorsqu'un `SmartBatch` passe à un état terminal (`"completed"` ou `"failed"`).

| Champ | Type | Description |
| --- | --- | --- |
| `object.event` | string | Toujours `"batch.completed"`. |
| `object.batchId` | string | ObjectId du SmartBatch. |
| `object.runId` | string *(facultatif)* | ObjectId de l'exécution `FeatureRunner` (présent sur les synchronisations `FeatureRunner` asynchrones). |
| `object.status` | string | `"completed"` ou `"failed"`. |
| `object.creditsSpent` | number *(facultatif)* | Total des crédits Verifik consommés par l'exécution (présent sur les synchronisations `FeatureRunner` asynchrones). |
| `object.stats` | object | Compteurs agrégés : `{ totalRows, completedRows, failedRows, partialRows }`. |

```json
{
  "type": "smart_batch_batch_completed",
  "object": {
    "event": "batch.completed",
    "batchId": "6740a1b2c3d4e5f678901111",
    "runId": "6740a1b2c3d4e5f678903333",
    "status": "completed",
    "creditsSpent": 12,
    "stats": {
      "totalRows": 2,
      "completedRows": 2,
      "failedRows": 0,
      "partialRows": 0
    }
  }
}
```

#### 6. `smart_batch_row_completed`

Déclenché dans les flux de mise à jour de lot ligne par ligne lorsqu'une ligne atteint un état terminal (`"completed"`, `"failed"` ou `"partial"`) avant que toutes les lignes du lot soient terminées.

| Champ | Type | Description |
| --- | --- | --- |
| `object.event` | string | Toujours `"row.completed"`. |
| `object.batchId` | string | ObjectId du SmartBatch. |
| `object.rowIndex` | number | Index de ligne (base zéro) au sein du lot. |
| `object.status` | string | `"completed"`, `"failed"` ou `"partial"`. |
| `object.results` | object | Table de correspondance des sorties d'étapes de vérification indexée par numéro de séquence. |
| `object.errors` | array | Liste des erreurs `{ step, message, code }` enregistrées pour les étapes échouées. |

```json
{
  "type": "smart_batch_row_completed",
  "object": {
    "event": "row.completed",
    "batchId": "6740a1b2c3d4e5f678901111",
    "rowIndex": 0,
    "status": "completed",
    "results": {
      "1": {
        "fullName": "JUAN CARLOS PEREZ GOMEZ",
        "documentNumber": "123456789"
      }
    },
    "errors": []
  }
}
```

---

### Exemples de récepteurs webhook

Les implémentations de récepteurs ci-dessous acquittent immédiatement les requêtes en moins de `5` secondes (`200 OK`), dédupliquent les livraisons répétées de manière idempotente, vérifient le rapport via `GET /v2/smart-reports/{id}` et téléchargent le PDF à l'aide de `Authorization: Bearer `.

#### Node.js (Express)

```javascript
import express from 'express';
import fs from 'node:fs/promises';

const app = express();
app.use(express.json({ limit: '2mb' }));

const VERIFIK_API_URL = 'https://api.verifik.co';
const VERIFIK_JWT = process.env.VERIFIK_JWT;

// À remplacer par Redis ou un index unique en base de données en production
const processedEvents = new Set();

async function verifyAndDownloadPdf(obj) {
  // Vérifier l'événement directement auprès de l'API Verifik avant de faire confiance aux champs du payload
  const metaRes = await fetch(`${VERIFIK_API_URL}/v2/smart-reports/${obj.reportId}`, {
    headers: { Authorization: `Bearer ${VERIFIK_JWT}` },
  });
  if (!metaRes.ok) {
    throw new Error(`Report lookup failed: HTTP ${metaRes.status}`);
  }
  const { data: report } = await metaRes.json();

  const pdfRes = await fetch(`${VERIFIK_API_URL}${obj.downloadUrl}`, {
    headers: { Authorization: `Bearer ${VERIFIK_JWT}` },
  });
  if (!pdfRes.ok) {
    throw new Error(`PDF download failed: HTTP ${pdfRes.status}`);
  }

  const pdfBuffer = Buffer.from(await pdfRes.arrayBuffer());
  const outPath = `./reports/${report.externalRefId || obj.reportId}.pdf`;
  await fs.mkdir('./reports', { recursive: true });
  await fs.writeFile(outPath, pdfBuffer);
  console.log(`Saved ${outPath} (${pdfBuffer.length} bytes), score:`, report.verificationScoreSummary);
}

app.post('/webhooks/verifik-reports', (req, res) => {
  const { type, object: obj } = req.body ?? {};
  if (!type || !obj) {
    return res.status(400).json({ error: 'Invalid webhook payload' });
  }

  const idempotencyKey = `${type}:${obj.reportId || obj.batchId}:${obj.rowIndex ?? ''}:${obj.status || ''}`;
  if (processedEvents.has(idempotencyKey)) {
    return res.status(200).json({ received: true, duplicate: true });
  }
  processedEvents.add(idempotencyKey);

  // Acquitter en moins de 5 secondes avant de télécharger les PDF ou de mettre à jour les systèmes en aval
  res.status(200).json({ received: true });

  setImmediate(async () => {
    try {
      switch (type) {
        case 'smart_batch_report_generated':
          await verifyAndDownloadPdf(obj);
          break;
        case 'smart_batch_report_generation_failed':
          console.error('Report generation failed:', obj.reportId, obj.externalRefId, obj.error);
          break;
        case 'smart_batch_report_sent':
          console.log('Report emailed:', obj.reportId, obj.recipients, obj.messageId);
          break;
        case 'smart_batch_report_delivery_failed':
          console.error('Email delivery failed:', obj.reportId, obj.recipients, obj.error);
          break;
        case 'smart_batch_batch_completed':
          console.log('Batch settled:', obj.batchId, obj.status, obj.stats, 'credits:', obj.creditsSpent);
          break;
        case 'smart_batch_row_completed':
          console.log('Row completed:', obj.batchId, obj.rowIndex, obj.status);
          break;
        default:
          console.log('Unhandled SmartBatch event:', type);
      }
    } catch (err) {
      console.error('Async webhook handler failed:', err);
    }
  });
});

app.listen(3000, () => console.log('SmartReports webhook listener on :3000'));
```

#### Python (FastAPI)

```python
import os
from pathlib import Path
import requests
from fastapi import BackgroundTasks, FastAPI, HTTPException, Request

app = FastAPI()

VERIFIK_API_URL = "https://api.verifik.co"
VERIFIK_JWT = os.environ["VERIFIK_JWT"]
PROCESSED_EVENTS: set[str] = set()

def process_smart_report_event(event_type: str, obj: dict) -> None:
    headers = {"Authorization": f"Bearer {VERIFIK_JWT}"}

    if event_type == "smart_batch_report_generated":
        report_id = obj["reportId"]
        # Confirmer l'état authentique du rapport via l'API
        meta = requests.get(f"{VERIFIK_API_URL}/v2/smart-reports/{report_id}", headers=headers, timeout=30)
        meta.raise_for_status()
        report = meta.json()["data"]

        pdf_resp = requests.get(f"{VERIFIK_API_URL}{obj['downloadUrl']}", headers=headers, timeout=60)
        pdf_resp.raise_for_status()

        out_dir = Path("./reports")
        out_dir.mkdir(parents=True, exist_ok=True)
        filename = f"{report.get('externalRefId') or report_id}.pdf"
        (out_dir / filename).write_bytes(pdf_resp.content)
        print(f"Downloaded {filename} ({len(pdf_resp.content)} bytes)")
    elif event_type == "smart_batch_report_generation_failed":
        print(f"Generation failed for {obj.get('reportId')}: {obj.get('error')}")
    elif event_type == "smart_batch_report_sent":
        print(f"Report {obj.get('reportId')} emailed to {obj.get('recipients')}")
    elif event_type == "smart_batch_report_delivery_failed":
        print(f"Email delivery failed for {obj.get('reportId')}: {obj.get('error')}")
    elif event_type == "smart_batch_batch_completed":
        print(f"Batch {obj.get('batchId')} {obj.get('status')}: {obj.get('stats')}")
    elif event_type == "smart_batch_row_completed":
        print(f"Batch {obj.get('batchId')} row {obj.get('rowIndex')}: {obj.get('status')}")

@app.post("/webhooks/verifik-reports")
async def receive_webhook(request: Request, background_tasks: BackgroundTasks):
    payload = await request.json()
    event_type = payload.get("type")
    obj = payload.get("object")
    if not event_type or not isinstance(obj, dict):
        raise HTTPException(status_code=400, detail="Invalid webhook envelope")

    key = f"{event_type}:{obj.get('reportId') or obj.get('batchId')}:{obj.get('rowIndex', '')}:{obj.get('status', '')}"
    if key in PROCESSED_EVENTS:
        return {"received": True, "duplicate": True}

    PROCESSED_EVENTS.add(key)
    background_tasks.add_task(process_smart_report_event, event_type, obj)
    return {"received": True}
```

#### PHP

```php
<?php
// webhook-verifik-reports.php
declare(strict_types=1);

$rawBody = file_get_contents('php://input');
$payload = json_decode($rawBody ?: '', true);

if (!is_array($payload) || empty($payload['type']) || !is_array($payload['object'] ?? null)) {
    http_response_code(400);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Invalid webhook payload']);
    exit;
}

$type = (string) $payload['type'];
$obj = $payload['object'];

// Dédupliquer avec Redis/base de données en production
$idempotencyKey = implode(':', [
    $type,
    $obj['reportId'] ?? $obj['batchId'] ?? 'unknown',
    $obj['rowIndex'] ?? '',
    $obj['status'] ?? '',
]);
$lockFile = sys_get_temp_dir() . '/verifik_evt_' . sha1($idempotencyKey) . '.lock';
if (file_exists($lockFile)) {
    http_response_code(200);
    header('Content-Type: application/json');
    echo json_encode(['received' => true, 'duplicate' => true]);
    exit;
}
file_put_contents($lockFile, (string) time());

// Renvoyer 200 OK rapidement (moins de 5s) avant de télécharger des fichiers
http_response_code(200);
header('Content-Type: application/json');
echo json_encode(['received' => true]);
if (function_exists('fastcgi_finish_request')) {
    fastcgi_finish_request();
}

$jwt = getenv('VERIFIK_JWT') ?: '';
$apiUrl = 'https://api.verifik.co';

if ($type === 'smart_batch_report_generated' && !empty($obj['downloadUrl']) && $jwt !== '') {
    $ch = curl_init($apiUrl . $obj['downloadUrl']);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_TIMEOUT => 30,
        CURLOPT_HTTPHEADER => ["Authorization: Bearer {$jwt}"],
    ]);
    $pdfBytes = curl_exec($ch);
    $statusCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($statusCode === 200 && $pdfBytes !== false) {
        $ref = preg_replace('/[^a-zA-Z0-9_-]/', '_', (string) ($obj['externalRefId'] ?? $obj['reportId']));
        file_put_contents(__DIR__ . "/report_{$ref}.pdf", $pdfBytes);
    }
}
```

#### Go

```go
package main

import (
	"encoding/json"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"sync"
	"time"
)

type WebhookEnvelope struct {
	Type   string                 `json:"type"`
	Object map[string]interface{} `json:"object"`
}

var (
	seenMu sync.Mutex
	seen   = map[string]bool{}
)

func stringField(m map[string]interface{}, key string) string {
	if v, ok := m[key].(string); ok {
		return v
	}
	return ""
}

func downloadReportPDF(reportID, downloadPath, externalRefID string) {
	jwt := os.Getenv("VERIFIK_JWT")
	client := &http.Client{Timeout: 45 * time.Second}

	req, err := http.NewRequest(http.MethodGet, "https://api.verifik.co"+downloadPath, nil)
	if err != nil {
		log.Printf("request error: %v", err)
		return
	}
	req.Header.Set("Authorization", "Bearer "+jwt)

	resp, err := client.Do(req)
	if err != nil {
		log.Printf("download failed for %s: %v", reportID, err)
		return
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		log.Printf("unexpected download status %d for %s", resp.StatusCode, reportID)
		return
	}

	pdfBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		log.Printf("read error for %s: %v", reportID, err)
		return
	}

	name := externalRefID
	if name == "" {
		name = reportID
	}
	outPath := fmt.Sprintf("report-%s.pdf", name)
	if err := os.WriteFile(outPath, pdfBytes, 0o600); err != nil {
		log.Printf("write error: %v", err)
		return
	}
	log.Printf("saved %s (%d bytes)", outPath, len(pdfBytes))
}

func webhookHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var env WebhookEnvelope
	if err := json.NewDecoder(r.Body).Decode(&env); err != nil || env.Type == "" || env.Object == nil {
		http.Error(w, "invalid payload", http.StatusBadRequest)
		return
	}

	id := stringField(env.Object, "reportId")
	if id == "" {
		id = stringField(env.Object, "batchId")
	}
	key := fmt.Sprintf("%s:%s:%v:%s", env.Type, id, env.Object["rowIndex"], stringField(env.Object, "status"))

	seenMu.Lock()
	if seen[key] {
		seenMu.Unlock()
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte(`{"received":true,"duplicate":true}`))
		return
	}
	seen[key] = true
	seenMu.Unlock()

	// Répondre 200 OK immédiatement en moins de 5 secondes
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	_, _ = w.Write([]byte(`{"received":true}`))

	go func(evt WebhookEnvelope) {
		switch evt.Type {
		case "smart_batch_report_generated":
			downloadReportPDF(
				stringField(evt.Object, "reportId"),
				stringField(evt.Object, "downloadUrl"),
				stringField(evt.Object, "externalRefId"),
			)
		case "smart_batch_report_generation_failed":
			log.Printf("generation failed: report=%s err=%s", stringField(evt.Object, "reportId"), stringField(evt.Object, "error"))
		case "smart_batch_report_sent":
			log.Printf("email sent: report=%s msg=%s", stringField(evt.Object, "reportId"), stringField(evt.Object, "messageId"))
		case "smart_batch_report_delivery_failed":
			log.Printf("email failed: report=%s err=%s", stringField(evt.Object, "reportId"), stringField(evt.Object, "error"))
		case "smart_batch_batch_completed":
			log.Printf("batch completed: batch=%s status=%s", stringField(evt.Object, "batchId"), stringField(evt.Object, "status"))
		case "smart_batch_row_completed":
			log.Printf("row completed: batch=%s row=%v status=%s", stringField(evt.Object, "batchId"), evt.Object["rowIndex"], stringField(evt.Object, "status"))
		}
	}(env)
}

func main() {
	http.HandleFunc("/webhooks/verifik-reports", webhookHandler)
	log.Fatal(http.ListenAndServe(":3000", nil))
}
```

---

### Voir aussi

- [Événements pris en charge](/resources/supported-events)
- [Vue d'ensemble des Webhooks](/resources/webhooks)
- [Intégration de webhooks](/resources/webhook-integration)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
