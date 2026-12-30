# 🇨🇴 Colombie — Situation militaire

> Consultez la situation militaire en Colombie avec la cédula de ciudadanía (CC).
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/colombia-situacion-militar/

### Endpoint

**GET** `https://api.verifik.co/v2/co/situacion-militar`

Envoyez documentType=CC et documentNumber en query. Seule la CC (cédula de ciudadanía) est acceptée.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Doit être CC. CE, PPT, etc. sont refusés sur cet endpoint. |
| `documentNumber` | `string` | Yes | — | Numéro de la cédula à interroger. Example: `1121329661`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1121329661"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "adress": "Adresse ou texte d’orientation selon la source",
    "documentNumber": "1121329661",
    "documentType": "CC",
    "fullName": "NOM PRÉNOM",
    "place": "Texte de lieu du dossier",
    "remissSince": "Date ou texte de statut si applicable",
    "state": "Texte de situation militaire"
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
  "message": "Erreur de validation (paramètre manquant ou documentType différent de CC)."
}
```

### Remarques

- Seul **`CC`** est valide pour **`documentType`**.
- Le contenu des champs dépend du dossier auprès de la source officielle.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/situacion-militar
```

- Paramètres de requête : `documentType`, `documentNumber`
