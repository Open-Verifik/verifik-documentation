# 🇨🇴 Colombie — Recherche d’avocats

> Interrogez le registre public des avocats en Colombie (CC, CE ou NIT).
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/lawyer-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/abogados`

Envoyez documentType (CC, CE ou NIT) et documentNumber en query. Les fiches sont dans le tableau results.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE ou NIT. |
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
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "María",
    "fullName": "María González López",
    "lastName": "González López",
    "results": [
      {
        "documentNumber": "123456789",
        "documentTypeName": "Cédula de ciudadanía",
        "firstName": "María",
        "lastName": "González López",
        "statusName": "Vigente",
        "tarcarliceNumber": "987654"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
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
  "message": "Erreur de validation (documentType doit être CC, NIT ou CE)."
}
```

### Remarques

- Seuls **`CC`**, **`CE`** et **`NIT`** sont acceptés pour **`documentType`**.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/abogados
```

- Paramètres de requête : `documentType`, `documentNumber`
