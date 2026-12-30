# 🇨🇴 Colombie — Détail d’un procès judiciaire

> Obtenez le détail d’un dossier en Colombie à partir du numéro de procédure (Rama Judicial).
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/retrieve-details-of-a-legal-process-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/proceso`

Ajoutez processNumber comme dernier segment d’URL. En pratique, le llaveProceso renvoyé par Procès judiciaires.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `processNumber` | `string` | Yes | — | Paramètre de chemin (min. 7 caractères). |

### Sample Responses

#### 200

```json
{
  "data": {
    "processNumber": "18738473",
    "details": {},
    "subjects": [],
    "actions": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 30, 2022 1:26 PM"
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
  "message": "\"processNumber\" length must be at least 7 characters long"
}
```

### Remarques

- **`processNumber`** est un segment de **chemin** (l’UI peut afficher un champ nommé ainsi).
- **409** indique souvent un paramètre manquant ou trop court.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/proceso
```

- Paramètres de requête : `processNumber`
