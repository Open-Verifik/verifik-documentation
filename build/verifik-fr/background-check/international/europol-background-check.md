# Contrôle d'antécédents Europol

> Vérification en temps réel contre la base pénale Europol via documentType, documentNumber ou fullName.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/europol-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/europol`

Vérifiez en temps réel les données du fichier criminel d'Europol à partir du couple documentType + documentNumber, ou via fullName seul. Les réponses indiquent l'existence d'une correspondance et peuvent inclure une URL Europol directe lorsqu'un résultat est trouvé.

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
    "foundInEuropol": true,
    "urlEuropol": "https://eumostwanted.eu/es#/es/node/162"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:40 PM",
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

> **INFO**
Pour la liste complète des **types de documents** pris en charge ainsi que de leurs paramètres obligatoires spécifiques, consultez le guide [Types de documents](/background-check/document-types).

## Référence de l'API

### Cas d'usage

- **Prévention de la fraude :** identifiez les personnes signalées dans la base d'Europol avant les opérations sensibles.
- **Vérification d'identité :** confirmez la légitimité des données personnelles transmises.
- **Conformité :** alimentez les contrôles KYC et LCB-FT dans la banque, la finance et l'immobilier.

### Remarques

- **Vérification dans la base Europol** par document ou par nom complet.
- **Détection de correspondance** pouvant inclure une URL Europol directe le cas échéant.
- **Réponses structurées** pour faciliter l'intégration ; exemples disponibles en JavaScript, Python, PHP et Swift ci-dessus.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/europol
```

- Paramètres de requête : `documentType`, `documentNumber`, `fullName`
