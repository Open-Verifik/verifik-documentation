# Contrôle d'antécédents DEA

> Vérifiez les correspondances avec la liste de surveillance de la DEA (États-Unis).
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/dea-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/dea`

Vérifiez si une personne ou une entité figure sur la liste de surveillance de la Drug Enforcement Administration (DEA) des États-Unis à partir des paramètres documentType et documentNumber, ou via fullName. L'API indique si une correspondance a été trouvée et, le cas échéant, l'URL de l'enregistrement officiel de la DEA.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | Type de document à interroger. Example: `CC`. |
| `documentNumber` | `string` | No | — | Numéro de document à interroger, sans espaces ni points. Example: `80251972`. |
| `fullName` | `string` | No | — | À la place de documentType et documentNumber, vous pouvez transmettre directement le nom complet. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInDEA": true,
    "urlDEA": "https://www.dea.gov/fugitives/ismael-zambada-garcia"
  },
  "signature": {
    "dateTime": "June 28, 2022 11:41 AM",
    "message": "Certified by Verifik.co"
  }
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO**
Pour la liste complète des **types de documents** pris en charge ainsi que de leurs paramètres obligatoires spécifiques, consultez le guide [Types de documents](/background-check/document-types).

## Référence de l'API

### Cas d'usage

- **Conformité réglementaire :** identifiez les signalements liés à la DEA dans le cadre des règles fédérales américaines.
- **Prévention de la fraude :** détectez les risques associés aux dossiers de répression sur les substances contrôlées.
- **KYC et LCB-FT :** soutenez les programmes santé, pharma, logistique et finance.

### Remarques

- Renvoie `foundInDEA` et, le cas échéant, `urlDEA` lorsqu'une référence publique de la DEA existe.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/dea
```

- Paramètres de requête : `documentType`, `documentNumber`, `fullName`
