# 🇨🇴 Colombie — SIGEP par document

> Interrogez le répertoire SIGEP (fonction publique / contractants) avec CC ou NIT.
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/sigep-public-servant-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sigep/number`

Requête avec documentType et documentNumber. Pour une recherche par nom complet, utilisez SIGEP par nom.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC ou NIT (validation API). |
| `documentNumber` | `string` | Yes | — | Sans espaces ni ponctuation. Example: `34503110`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "34503110"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fullName": "FRANCIA ELENA MARQUEZ MINA",
    "documentType": "CC",
    "documentNumber": "34503110",
    "records": [],
    "legend": ""
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 27, 2025 8:49 AM"
  },
  "id": "VMH0I"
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
  "message": "documentType must be one of: [CC,NIT]"
}
```

### Remarques

- **`documentType`** : **`CC`** ou **`NIT`** uniquement.
- Réponse **200** possible avec **`records`** vide.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/number
```

- Paramètres de requête : `documentType`, `documentNumber`
