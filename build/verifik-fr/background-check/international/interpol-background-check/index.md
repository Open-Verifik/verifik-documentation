# Contrôle d'antécédents Interpol

> Recherche d'antécédents judiciaires liés à Interpol pour une personne ou une entreprise via documentType, documentNumber ou fullName.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/interpol-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/interpol`

Utilisez cet endpoint pour rechercher des informations d'antécédents judiciaires liées à Interpol pour une personne physique ou morale en utilisant documentType et documentNumber, ou fullName seul. Une réponse réussie retourne les champs d'identité et les détails de la correspondance lorsqu'un dossier existe ; ce service est destiné à…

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

#### 200 (Trouvé)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "19304877",
    "firstName": "IVAN LUCIANO MARQUEZ",
    "lastName": "MARIN ARANGO",
    "fullName": "IVAN LUCIANO MARQUEZ MARIN ARANGO",
    "arrayName": [
      "IVAN",
      "LUCIANO",
      "MARQUEZ",
      "MARIN",
      "ARANGO"
    ],
    "foundInInterpol": true,
    "details": {
      "totalCards": "2",
      "cards": [
        {
          "arrestWarrants": [
            {
              "issuingCountryId": "CO",
              "charge": "ARTICULO 162.  - RECLUTAMIENTO ILÍCITO \r\nARTICULO 135-6 - HOMICIDIO EN PERSONA PROTEGIDA \r\nARTICULO 165 y 166 causal 3 - DESAPARICIÓN FORZADA AGRAVADA POR LA MENOR EDAD DE LA VÍCTIMA"
            }
          ],
          "weight": "0",
          "languagesSpokenIds": [
            "SPA"
          ],
          "height": "1.75",
          "sexId": "M",
          "countryOfBirthId": "CO",
          "distinguishingMarks": null,
          "eyesColorsId": null,
          "hairsId": null,
          "placeOfBirth": "FLORENCIA - CAQUETA"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 16, 2025 4:31 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "PHVXK"
}
```

#### 200 (Non trouvé)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "fullName": "MATEO VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInInterpol": false,
    "details": {}
  },
  "signature": {
    "dateTime": "June 16, 2025 4:32 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FX5TI"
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

- **Vérification d'antécédents pénaux :** recrutement, habilitations sécuritaires ou conformité juridique, y compris dossiers internationaux.
- **Forces de l'ordre :** filtrage d'agences habilitées contre les données Interpol.

### Remarques

- Ce service accède à la base de données d'Interpol et est destiné exclusivement aux forces de l'ordre et organismes de sécurité habilités. Tout usage non autorisé est strictement interdit.
- Les données récupérées sont hautement sensibles et soumises aux lois internationales sur la confidentialité et la protection des données. Manipulez-les avec soin et veillez au respect de toutes les réglementations applicables.
- Vérifiez toujours les informations auprès des canaux officiels d'Interpol ou des autorités locales pour les décisions critiques.
- **Recherche d'antécédents pénaux** dans les enregistrements liés à Interpol.
- **Réponses structurées** pour faciliter l'intégration ; exemples disponibles en JavaScript, Python, PHP et Swift ci-dessus.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/interpol
```

- Paramètres de requête : `documentType`, `documentNumber`, `fullName`
