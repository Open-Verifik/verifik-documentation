# Récupérer le rapport d'une ligne de Smart Batch

> Récupérer un modèle de rapport de ligne composé intégré (colombia_vehicle) avec Score de vérification facultatif pour une ligne de lot.
> Canonical docs: https://docs.verifik.co/verifik-fr/smart-reports/retrieve-batch-row-report/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report`

Ce point de terminaison est également accessible via le proxy Smart-Agent à l'adresse https://ai.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report avec votre propre en-tête Authorization: Bearer . L'exécution partagée x402 est bloquée avec 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId SmartBatch. |
| `rowIndex` | `number` | Yes | — | Index basé sur 0 de la ligne dans le lot. |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `score` | `boolean ou string` | No | — | Passez true ou "1" pour calculer et inclure verificationScore dans la réponse. |
| `scoreProfile` | `string` | No | — | Identifiant du profil de notation. Fournir scoreProfile active également score. Example: `fleet_standard`. |

### Example Path Parameters

```json
{
  "id": "id_123456",
  "rowIndex": "rowIndex_123456"
}
```

### Example Query

```json
{
  "score": true,
  "scoreProfile": "fleet_standard"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "reportType": "colombia_vehicle",
    "meta": {
      "plate": "ABC123",
      "documentType": "CC",
      "documentNumber": "123456789",
      "vin": "9FB4SRAC2NM123456",
      "batchName": "Colombia Fleet Inspection",
      "rowIndex": 0,
      "generatedAt": "2026-11-24T20:30:00.000Z"
    },
    "summary": {
      "soatVigente": "VIGENTE",
      "soatVencimiento": "2027-03-15",
      "rtmVigente": "SI",
      "rtmVencimiento": "2027-04-01",
      "tieneGravamenes": "NO",
      "blindado": "NO",
      "pazSalvo": "SI",
      "comparendoCount": 0,
      "sinisterCount": 0
    },
    "blocks": {
      "runt_vehicle_by_plate": {
        "featureCode": "colombia_api_vehicle_complete_by_plate",
        "title": "RUNT — Vehículo",
        "status": "ok",
        "sequence": 1,
        "sections": [
          {
            "id": "identity",
            "title": "Identificación",
            "priority": "high"
          }
        ],
        "displayRows": [],
        "tables": []
      }
    },
    "blockOrder": [
      "runt_vehicle_by_plate"
    ],
    "verificationScore": {
      "version": 1,
      "profile": "fleet_standard",
      "profileLabel": "Fleet Standard",
      "score": 0.96,
      "score100": 96,
      "decision": "approve",
      "band": "low_risk",
      "coverage": 1,
      "coveragePercent": 100
    }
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

#### 404 (Lot)

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 404 (Ligne)

```json
{
  "message": "batch_row_not_found",
  "code": "NotFound"
}
```

Composez le modèle de rapport structuré pour une seule ligne (`rowIndex`) d'un `SmartBatch`. Ce point de terminaison exécute le compositeur de rapport intégré de Verifik (`colombia_vehicle`) sur les sorties d'étapes enregistrées de la ligne et joint facultativement un `verificationScore` lorsque `score` ou `scoreProfile` est transmis.

Si la `BatchConfiguration` du lot ne correspond pas à un compositeur intégré, ce point de terminaison renvoie `409 Conflict` (`no_report_composer_for_configuration`). Pour des modèles de rapport personnalisés quelconques, utilisez plutôt `POST /v2/smart-reports/run`, `GET /v2/smart-reports/{id}/html` ou `/generate`. La lecture de ce point de terminaison ne consomme pas de crédits.

### Remarques

- Ce point de terminaison sert uniquement les rapports de ligne composés intégrés (`colombia_vehicle`). Toute autre configuration renvoie `409 Conflict` (`no_report_composer_for_configuration`).
- Pour les modèles personnalisés, le rendu HTML thématisé ou les dossiers PDF sur n'importe quelle configuration, utilisez `POST /v2/smart-reports/run`, `GET /v2/smart-reports/{id}/html` ou `/generate` (voir [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)).
- `verificationScore` est omis sauf si `score=true`, `score=1` ou `scoreProfile` est fourni.

### Voir aussi

- [Présentation de SmartReports](/verifik-fr/smart-reports)
- [Guide de l'API Headless](/verifik-fr/smart-reports/headless-api-guide)
- [Webhooks SmartReports](/verifik-fr/resources/smart-reports-webhooks)
- [Exécuter un Smart Report](/verifik-fr/smart-reports/run-a-smart-report)
- [Récupérer un Smart Batch](/verifik-fr/smart-reports/retrieve-a-smart-batch)
- [Générer le PDF d'un Smart Report](/verifik-fr/smart-reports/generate-smart-report-pdf)

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/rows/{rowIndex}/report
```

- Paramètres de chemin : `id`, `rowIndex`
- Paramètres de requête : `score`, `scoreProfile`
