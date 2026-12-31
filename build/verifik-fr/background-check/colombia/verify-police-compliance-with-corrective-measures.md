# Vérifier la conformité aux mesures correctives (Police — RNMC)

> Vérifiez les mesures correctives en cours auprès de la police nationale (RNMC).
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/colombia/verify-police-compliance-with-corrective-measures/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc`

Le service RNMC de la police permet de vérifier si une personne fait l'objet de mesures correctives en attente. En fournissant le nom, le type et le numéro de document ainsi que la date de vérification, vous obtenez le détail des mesures correctives encore actives.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées : CC, CE. |
| `documentNumber` | `string` | Yes | — | Numéro de document de la personne à interroger, sans espaces ni points. Example: `123456789`. |
| `date` | `string` | Yes | — | Date de délivrance du document. Format valide : JJ/MM/AAAA. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "correctiveMeasures": [
      {
        "attribution": "INSPECTOR DE POLICÍA",
        "address": "KR 12 26 25",
        "status": "IMPONER O RATIFICAR MEDIDA",
        "measure": "Multa General Tipo 2",
        "referredTo": "INSPECCION PERMANENTE TURNO 3"
      }
    ],
    "date": "22/07/2005",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "lastName": "VERIFIK",
    "records": [
      {
        "date": "16/12/2023 01:46:37 p. m.",
        "department": "CALDAS",
        "file": "17-001-6-2023-20697",
        "format": "002",
        "identification": "123456789",
        "municipality": "MANIZALES",
        "offender": "MATEO VERIFIK"
      }
    ]
  },
  "signature": {
    "dateTime": "April 18, 2024 6:33 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "12NC7"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Paramètres manquants)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Type de document invalide)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE]"
}
```

> **INFO**
Pour la liste complète des **types de documents** pris en charge ainsi que de leurs paramètres obligatoires spécifiques, consultez le guide [Types de documents](/background-check/document-types).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/rnmc
```

- Paramètres de requête : `documentType`, `documentNumber`, `date`
