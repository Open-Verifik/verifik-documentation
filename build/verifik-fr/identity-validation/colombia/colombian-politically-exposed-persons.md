# 🇨🇴 Colombie — Consultation PEP (AML)

> Vérifiez le statut PPE (personne politiquement exposée) pour CC ou NIT.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity-validation/colombia/colombian-politically-exposed-persons/

### Endpoint

**GET** `https://api.verifik.co/v2/co/politically-exposed-persons`

Dépistage AML des PPE (personnes politiquement exposées). Ce n’est pas le permis de séjour PEP — voir Colombie — PEP (séjour).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC (personne) ou NIT (entreprise). |
| `documentNumber` | `string` | Yes | — | Numéro sans espaces ni ponctuation. Example: `123456789`. |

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
    "documentType": "CC",
    "documentNumber": "123456789",
    "detail": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 22, 2023 8:02 PM"
  },
  "id": "PEP001"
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
  "message": "documentType must be one of: [CC, NIT]"
}
```

### Remarques

- **PEP (AML)** ≠ permis de séjour **PEP** (voir lien ci-dessus).
- **`documentType`** : **`CC`** ou **`NIT`** uniquement.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/politically-exposed-persons
```

- Paramètres de requête : `documentType`, `documentNumber`
