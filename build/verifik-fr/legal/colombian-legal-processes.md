# 🇨🇴 Colombie — Procès judiciaires

> Listez les procès judiciaires en Colombie par CC ou NIT (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/colombian-legal-processes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/procesos`

Envoyez documentType (CC ou NIT) et documentNumber en query. La recherche repose sur la correspondance de noms ; la liste peut être vide.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC ou NIT. |
| `documentNumber` | `string` | Yes | — | Numéro à interroger. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "consultedSubject": "MATEO VERIFIK",
    "documentNumber": "123456789",
    "documentType": "CC",
    "list": [
      {
        "despacho": "JUZGADO XXX CIVIL MUNICIPAL DE BOGOTÁ ",
        "departamento": "BOGOTÁ",
        "fechaProceso": "2007-09-21T00:00:00",
        "llaveProceso": "110014003XXXXXXXXX"
      }
    ],
    "pagination": {
      "page": "1",
      "pages": "2",
      "records": "21"
    }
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "Erreur de validation (documentType doit être CC ou NIT)."
}
```

### Remarques

- Seuls **`CC`** et **`NIT`** sont acceptés pour **`documentType`**.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/procesos
```

- Paramètres de requête : `documentType`, `documentNumber`
