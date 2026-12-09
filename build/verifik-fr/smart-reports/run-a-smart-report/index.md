# Exécuter un Smart Report

> Exécutez des étapes de vérification, créez un SmartBatch et un SmartReport, calculez un score facultatif, effectuez le rendu PDF/HTML, envoyez des e-mails et déclenchez des webhooks en un seul appel API headless.

> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/run-a-smart-report/
Exécutez un pipeline complet de vérification et de génération de rapport en une seule requête. `POST /v2/smart-reports/run` est le **point de terminaison d'exécution headless tout-en-un** principal pour les rapports : il résout un préréglage (`systemKey`) ou une `BatchConfiguration` existante (`batchConfigurationId`), valide vos entrées selon le schéma d'entrée de la configuration, vérifie les droits d'accès aux fonctionnalités du compte, exécute chaque étape de vérification dans `FeatureRunner`, crée à la fois le `SmartBatch` (`headlessRun: true`) et le `SmartReport`, calcule éventuellement `verificationScore`, génère la sortie PDF/HTML, envoie des e-mails en option et déclenche les webhooks.

Pour les petites exécutions (jusqu'à 5 lignes), l'exécution est synchrone par défaut (`mode: "sync"`) et renvoie `200 OK` une fois terminée dans la fenêtre synchrone de 90 secondes. Les lots plus importants ou les exécutions qui dépassent le délai synchrone de 90 secondes basculent automatiquement en exécution asynchrone et renvoient `202 Accepted` avec des URL de polling et de téléchargement.

### Point de terminaison

```
POST https://api.verifik.co/v2/smart-reports/run
```

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse `https://ai.verifik.co/v2/smart-reports/run` en vous authentifiant avec votre propre en-tête par client `Authorization: Bearer `. L'exécution partagée x402 est bloquée avec `403 Forbidden`.

### En-têtes

| Nom             | Valeur                 | Description                                                |
| --------------- | ---------------------- | ---------------------------------------------------------- |
| `Content-Type`  | `application/json`     | Format du payload de la requête.                           |
| `Authorization` | `Bearer ` | JWT limité au client (`authUser.clientId`).                |

Un JWT limité au client (`authUser.clientId`) est requis. Les jetons sans `clientId` renvoient `409 Conflict` (`client_context_required`). Les JWT manquants ou invalides renvoient `401 Unauthorized`.

### Corps de la requête

| Nom                    | Type               | Requis       | Description |
| ---------------------- | ------------------ | ------------ | ----------- |
| `systemKey`            | string             | Conditionnel | Identifiant du préréglage. Espaces rognés, max `120` caractères, motif `/^[a-z0-9][a-z0-9._-]{1,118}$/i`. Au moins `systemKey` ou `batchConfigurationId` est requis. |
| `batchConfigurationId` | string             | Conditionnel | ObjectId d'une `BatchConfiguration` existante. Au moins `systemKey` ou `batchConfigurationId` est requis. |
| `templateId`           | string             | Non          | ObjectId d'un modèle de rapport. Remplace le modèle préféré défini sur la configuration ou le préréglage. |
| `name`                 | string             | Non          | Nom d'affichage personnalisé pour le rapport et le lot générés. Max `150` caractères. |
| `inputs`               | object ou object[] | Conditionnel | Objet d'entrée unique ou tableau d'objets d'entrée (`min 1`, `max 500`). Au moins `inputs` ou `rows` est requis ; `inputs` est prioritaire si les deux sont envoyés. |
| `rows`                 | object[]           | Conditionnel | Tableau de `1` à `500` entrées de lignes, formatées en objets plats (`{ ... }`) ou structurés (`{ rowIndex, inputData }`). Au moins `inputs` ou `rows` est requis. |
| `mode`                 | string             | Non          | `"sync"` ou `"async"`. Vaut `"sync"` par défaut lorsque le nombre de lignes est `<= 5`, et `"async"` au-delà (`> 5`). Passer `mode: "sync"` avec `> 5` lignes renvoie `409 Conflict` (`sync_row_limit_exceeded`). |
| `generatePdf`          | boolean            | Non          | Indique s'il faut générer un PDF durant l'exécution. Défaut `true`. Note : si `emailTo` est fourni, un PDF est généré même si `generatePdf` vaut `false`. |
| `includePdfBase64`     | boolean            | Non          | Indique s'il faut inclure le PDF encodé en base64 dans `data.pdf.buffer`. Défaut `false`. |
| `pdfEngine`            | string             | Non          | Moteur de rendu PDF : `"puppeteer"` ou `"pdfkit"`. Utilise par défaut le réglage du modèle ou `"puppeteer"`. |
| `score`                | boolean            | Non          | Indique s'il faut calculer et joindre `verificationScore`. |
| `scoreProfile`         | string             | Non          | Identifiant du profil de notation utilisé lorsque `score` est activé. Max `64` caractères. |
| `rowIndex`             | integer            | Non          | Index de ligne basé sur zéro (`>= 0`) utilisé pour la sortie PDF/HTML/score. Défaut `0`. |
| `emailTo`              | string[]           | Non          | Tableau d'adresses e-mail de destinataires valides (max `20`) auxquelles envoyer le rapport. |
| `emailSubject`         | string             | Non          | Objet d'e-mail personnalisé. Max `250` caractères. |
| `emailLanguage`        | string             | Non          | Langue du modèle d'e-mail : `"en"` ou `"es"`. Défaut `"es"`. |
| `webhookUrl`           | string             | Non          | URL de surcharge webhook `http` ou `https` spécifique au rapport. Max `2048` caractères. |
| `externalRefId`        | string             | Non          | Identifiant de corrélation fourni par l'appelant (max `200` caractères), repris dans le rapport et les payloads webhook. |
| `createdByChannel`     | string             | Non          | Canal d'origine : `"portal"`, `"api"`, `"mcp"`, `"x402"` ou `"webhook"`. Défaut `"api"`. |

#### Comportement d'exécution et règles des paramètres

- **Résolution de la cible (`systemKey` vs `batchConfigurationId`)** : Fournissez soit un `systemKey` de préréglage, soit un `batchConfigurationId` existant. Les identifiants ou préréglages inconnus renvoient `404 Not Found` (`batch_configuration_not_found`, `preset_not_found` ou `template_not_found`). Les configurations ou préréglages sans étapes renvoient `409 Conflict` (`preset_has_no_steps` ou `batch_configuration_has_no_steps`).
- **Droits d'accès aux fonctionnalités du compte** : Chaque étape du préréglage ou de la configuration de lot résolue est vérifiée par rapport aux autorisations actives de votre compte client avant exécution. Les étapes non autorisées échouent avec `409 Conflict` (`endpoints_not_in_account`).
- **Délai synchrone et repli automatique** : Les exécutions synchrones attendent jusqu'à `90000` ms (`SYNC_DEADLINE_MS = 90s`). Si la vérification ou le rendu ne se termine pas dans les 90 secondes, l'API renvoie automatiquement `202 Accepted` avec `mode: "async"` et un champ `pollUrl` afin que votre intégration puisse appeler [Récupérer un Smart Report](/verifik-fr/smart-reports/retrieve-a-smart-report) ou attendre les webhooks.
- **L'e-mail déclenche la génération du PDF** : Définir `emailTo` garantit la génération du PDF pour la livraison même si vous passez explicitement `generatePdf: false`.

### Requête

#### Node.js

```javascript
import axios from "axios";

const run = async () => {
  const { data } = await axios.post(
    "https://api.verifik.co/v2/smart-reports/run",
    {
      systemKey: "example-preset",
      name: "Background Check - Applicant 42",
      inputs: {
        documentType: "CC",
        documentNumber: "1032386359",
      },
      mode: "sync",
      generatePdf: true,
      includePdfBase64: false,
      pdfEngine: "puppeteer",
      score: true,
      emailTo: ["compliance@example.com"],
      emailLanguage: "en",
      webhookUrl: "https://webhooks.example.com/verifik",
      externalRefId: "applicant-42",
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.VERIFIK_JWT}`,
      },
    }
  );

  console.log(data);
};

run();
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/smart-reports/run");
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Content-Type: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_JWT"),
]);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    "systemKey" => "example-preset",
    "name" => "Background Check - Applicant 42",
    "inputs" => [
        "documentType" => "CC",
        "documentNumber" => "1032386359",
    ],
    "mode" => "sync",
    "generatePdf" => true,
    "includePdfBase64" => false,
    "pdfEngine" => "puppeteer",
    "score" => true,
    "emailTo" => ["compliance@example.com"],
    "emailLanguage" => "en",
    "webhookUrl" => "https://webhooks.example.com/verifik",
    "externalRefId" => "applicant-42",
]));
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v2/smart-reports/run"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_JWT')}",
}
payload = {
    "systemKey": "example-preset",
    "name": "Background Check - Applicant 42",
    "inputs": {
        "documentType": "CC",
        "documentNumber": "1032386359",
    },
    "mode": "sync",
    "generatePdf": True,
    "includePdfBase64": False,
    "pdfEngine": "puppeteer",
    "score": True,
    "emailTo": ["compliance@example.com"],
    "emailLanguage": "en",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "externalRefId": "applicant-42",
}

response = requests.post(url, json=payload, headers=headers)
print(response.json())
```

#### Go

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

func main() {
	body, _ := json.Marshal(map[string]interface{}{
		"systemKey": "example-preset",
		"name":      "Background Check - Applicant 42",
		"inputs": map[string]interface{}{
			"documentType":   "CC",
			"documentNumber": "1032386359",
		},
		"mode":             "sync",
		"generatePdf":      true,
		"includePdfBase64": false,
		"pdfEngine":        "puppeteer",
		"score":            true,
		"emailTo":          []string{"compliance@example.com"},
		"emailLanguage":    "en",
		"webhookUrl":       "https://webhooks.example.com/verifik",
		"externalRefId":    "applicant-42",
	})

	req, _ := http.NewRequest("POST", "https://api.verifik.co/v2/smart-reports/run", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer "+os.Getenv("VERIFIK_JWT"))

	resp, _ := http.DefaultClient.Do(req)
	defer resp.Body.Close()

	var out map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&out)
	fmt.Println(out)
}
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/smart-reports/run" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $VERIFIK_JWT" \
  -d '{
    "systemKey": "example-preset",
    "name": "Background Check - Applicant 42",
    "inputs": {
      "documentType": "CC",
      "documentNumber": "1032386359"
    },
    "mode": "sync",
    "generatePdf": true,
    "includePdfBase64": false,
    "pdfEngine": "puppeteer",
    "score": true,
    "emailTo": ["compliance@example.com"],
    "emailLanguage": "en",
    "webhookUrl": "https://webhooks.example.com/verifik",
    "externalRefId": "applicant-42"
  }'
```

### Réponse

#### 200 OK (Synchrone)

```json
{
  "data": {
    "mode": "sync",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "sent",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "rowIndex": 0,
      "externalRefId": "applicant-42",
      "createdByChannel": "api",
      "createdAt": "2026-11-24T20:00:00.000Z",
      "updatedAt": "2026-11-24T20:00:04.000Z"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "completed",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 1,
      "completedRows": 1,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 2,
      "rows": [
        {
          "rowIndex": 0,
          "status": "completed",
          "inputData": {
            "documentType": "CC",
            "documentNumber": "1032386359"
          },
          "results": {},
          "errors": []
        }
      ]
    },
    "verificationScore": {},
    "pdf": {
      "size": 148320,
      "engine": "puppeteer",
      "generationDurationMs": 1840,
      "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
      "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
    },
    "email": {
      "success": true,
      "recipients": ["compliance@example.com"],
      "subject": "Verification Report",
      "messageId": "<message-id@example.com>"
    }
  }
}
```

#### 202 Accepted (Asynchrone)

```json
{
  "data": {
    "mode": "async",
    "report": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d1",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "template": "6801a2b3c4d5e6f7a8b9c0d2",
      "smartBatch": "6801a2b3c4d5e6f7a8b9c0d3",
      "externalRefId": "applicant-42",
      "createdByChannel": "api"
    },
    "batch": {
      "_id": "6801a2b3c4d5e6f7a8b9c0d3",
      "name": "Background Check - Applicant 42",
      "status": "pending",
      "batchConfiguration": "6801a2b3c4d5e6f7a8b9c0d4",
      "totalRows": 10,
      "completedRows": 0,
      "failedRows": 0,
      "partialRows": 0,
      "creditsSpent": 0,
      "rows": []
    },
    "pollUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1",
    "downloadUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/download",
    "htmlUrl": "/v2/smart-reports/6801a2b3c4d5e6f7a8b9c0d1/html"
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "preset_not_found",
  "code": "preset_not_found"
}
```

#### 409

```json
{
  "message": "sync_row_limit_exceeded",
  "code": "sync_row_limit_exceeded"
}
```

#### 422

```json
{
  "message": "UnprocessableEntity",
  "code": "UnprocessableEntity"
}
```

#### 500

```json
{
  "message": "InternalServerError",
  "code": "InternalServerError"
}
```

#### Codes d'erreur

| Statut | Code / Type d'erreur | Cause |
| ------ | -------------------- | ----- |
| `401` | `Unauthorized` | JWT manquant ou invalide dans l'en-tête `Authorization`. |
| `403` | `Forbidden` | Exécution partagée x402 tentée ; fournissez votre propre JWT par client. |
| `404` | `batch_configuration_not_found` | Le `batchConfigurationId` spécifié n'existe pas pour votre client. |
| `404` | `preset_not_found` | Le préréglage `systemKey` spécifié n'a pas pu être résolu. |
| `404` | `template_not_found` | Le `templateId` spécifié ou le modèle de rapport configuré est introuvable. |
| `409` | `MissingParameter` | La validation du schéma Joi a échoué sur un ou plusieurs champs de la requête. |
| `409` | `client_context_required` | Le JWT ne comporte pas de `authUser.clientId` valide. |
| `409` | `missing_inputs` | Ni `inputs` ni `rows` n'a été fourni. |
| `409` | `max_rows_exceeded` | Plus de `500` lignes/entrées ont été fournies. |
| `409` | `sync_row_limit_exceeded` | `mode: "sync"` a été demandé avec plus de `5` lignes. |
| `409` | `missing_required_inputs` | Une ou plusieurs entrées requises par le schéma de la configuration de lot sont manquantes. |
| `409` | `preset_has_no_steps` | Le préréglage résolu ne comporte aucune étape de vérification configurée. |
| `409` | `batch_configuration_has_no_steps` | La `BatchConfiguration` cible ne comporte aucune étape de vérification configurée. |
| `409` | `endpoints_not_in_account` | Votre compte client ne dispose pas des droits d'accès pour une ou plusieurs étapes configurées. |
| `409` | `row_not_found` | Le `rowIndex` demandé n'existe pas dans le lot. |
| `409` | `unknown_score_profile` | Le `scoreProfile` fourni n'est pas reconnu. |
| `422` | `UnprocessableEntity` | Échec de validation Mongoose ou conflit de clé dupliquée. |
| `500` | `InternalServerError` | Erreur serveur inattendue lors de l'exécution ou du rendu. |

### Intégration Webhooks et MCP

- **Webhooks** : Lorsque `webhookUrl` est fourni (ou configuré sur le préréglage/la `BatchConfiguration`), Verifik émet `smart_batch_report_generated` ou `smart_batch_report_generation_failed` pour la génération du rapport, et `smart_batch_report_sent` ou `smart_batch_report_delivery_failed` lors de l'envoi via `emailTo`. Votre `externalRefId` est repris à la fois dans le document du rapport et dans les événements webhook. Consultez [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks).
- **Équivalent MCP** : Les agents IA connectés via MCP peuvent invoquer l'outil `smart_report_run` avec les mêmes paramètres headless. Consultez [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents).

### Notes

- `data.pdf` n'est inclus que lorsque `generatePdf` vaut `true` (ou que `emailTo` déclenche le rendu PDF) ; `data.pdf.buffer` n'est inclus que lorsque `includePdfBase64` vaut `true`.
- `data.email` n'est inclus que lorsque `emailTo` est fourni ; si l'envoi échoue, `data.email.error` contient le motif de l'échec.
- `data.verificationScore` est renseigné lorsque `score` est activé.

### Voir aussi

- [Vue d'ensemble de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [MCP et Agents IA](/verifik-fr/smart-reports/mcp-and-ai-agents)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Récupérer un Smart Report](/verifik-fr/smart-reports/retrieve-a-smart-report)
- [Télécharger le PDF d'un Smart Report](/verifik-fr/smart-reports/download-smart-report-pdf)
