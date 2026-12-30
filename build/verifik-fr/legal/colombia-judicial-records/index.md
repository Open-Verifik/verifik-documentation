# 🇨🇴 Colombie — Casier judiciaire (expedientes)

> Consultez les dossiers judiciaires colombiens par CC, ville et numéro (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombia-judicial-records/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/juzgado/expedientes`

Envoyez documentType (CC uniquement), documentNumber et city en query (ex. BOGOTA).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC seulement. |
| `documentNumber` | `string` | Yes | — | Numéro à interroger. Example: `1234567890`. |
| `city` | `string` | Yes | — | Code ville/circuit (ex. BOGOTA, MEDELLIN). |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "city": "BOGOTA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567890",
    "city": "BOGOTA",
    "courtOfepms": "EPMS EXAMPLE",
    "filingNumber": "2024-000123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "March 3, 2022 3:55 PM"
  },
  "id": "ABC12"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

### Remarques

- L’API n’accepte que **`documentType`** = **`CC`**.
- **`city`** doit être une valeur prise en charge par l’intégration.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/juzgado/expedientes
```

- Paramètres de requête : `documentType`, `documentNumber`, `city`
