# Effacer des données en masse

> Déclencher l'effacement asynchrone en masse des médias et enregistrements KYC stockés dans les projets
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/data-retention/erase-data-bulk/

### Endpoint

**POST** `https://api.verifik.co/v2/data-retention/erase`

Lance une opération asynchrone d'effacement en masse. Supprime définitivement les clés DigitalOcean Spaces stockées sous le préfixe cible et retire les champs de données personnelles dans MongoDB.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scope` | `string` | Yes | — | Portée cible : "project" ou "client" Example: `<scope>`. |
| `projectId` | `string` | Conditional | — | Requis lorsque scope vaut "project" |
| `before` | `string (ISO 8601)` | No | — | Date limite facultative. Efface les données créées avant cette date. |
| `types` | `array` | No | — | Filtre facultatif sur des types de médias précis (par ex. ["documentImages", "faceImages"]) |

### Example Request Body

```json
{
  "scope": "<scope>"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "jobId": "erase_6add0c680b29eb28766c82ce",
    "status": "QUEUED",
    "scope": "project",
    "projectId": "6266193db77ccc8111730c90",
    "estimatedRecords": 1420
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/data-retention/erase
```

- Paramètres du corps : `scope`, `projectId`, `before`, `types`
