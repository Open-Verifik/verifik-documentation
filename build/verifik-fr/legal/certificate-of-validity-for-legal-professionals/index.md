# 🇨🇴 Certificat de validité (professionnels du droit)

> Vérifiez la validité du certificat des professionnels du droit en Colombie (CC/CE, quality).
> Canonical docs: https://docs.verifik.co/verifik-fr/legal/certificate-of-validity-for-legal-professionals/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/certificado/vigencia`

Vérifie le certificat et la validité des professionnels du droit en Colombie. Envoyez documentType (CC ou CE), documentNumber et quality (par ex. ABG, JUEZPAZ, LT) en query. Le champ encalidad reprend la graphie de l’API.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Uniquement CC ou CE. |
| `documentNumber` | `string` | Yes | — | Numéro de document à interroger. Example: `123456789`. |
| `quality` | `string` | Yes | — | Code de catégorie (ex. ABG, JUEZPAZ, LT). |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "quality": "ABG"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "certificado": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "encalidad": "Abogado",
    "estado": "Vigente",
    "fechaCreacion": "30/05/2014",
    "fechaExpedicion": "2014/05/30",
    "idHojaDeVida": "5757153a-0e73-e123-80f1-001234b16b17",
    "motivoNoVigencia": " - ",
    "numeroTarCarLice": "123456",
    "observacionesPenaAccesoria": null
  },
  "signature": {
    "dateTime": "April 5, 2024 2:17 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CHKEH"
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
  "message": "Erreur de validation (paramètre manquant ou invalide, ou documentType différent de CC/CE)."
}
```

### Remarques

- Seuls **`CC`** et **`CE`** sont acceptés pour **`documentType`** (pas de NIT).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/certificado/vigencia
```

- Paramètres de requête : `documentType`, `documentNumber`, `quality`
