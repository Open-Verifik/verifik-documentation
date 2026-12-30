# Contrôle de liste de sanctions ONU

> Vérifiez si une personne ou entité figure sur les listes de sanctions des Nations Unies.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/onu-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/onu`

Interrogez la liste des sanctions des Nations Unies pour vérifier si une personne ou une entité y figure à partir de documentType et documentNumber, ou via fullName. Utilisez les résultats pour la conformité globale, les flux KYC et LCB-FT lors du contrôle des contreparties.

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
    "documentNumber": "1234567894",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInONU": true
  },
  "signature": {
    "dateTime": "August 4, 2022 3:57 PM",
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

> **INFO: Tarification et Facturation**
- **Recherche par nom (`fullName` fourni) :** Facturée sous `world_api_onu` (**0,10 $ USD** tarif standard), même si des paramètres de document sont également envoyés.
- **Recherche par document (`documentType` + `documentNumber` sans `fullName`) :** Verifik résout d'abord le nom officiel puis vérifie la liste ONU — facturée sous `world_api_onu_document` (**0,30 $ USD** tarif standard, enregistrée comme `dynamic_query_premium`).
- **Indisponibilité de la liste :** Si la liste officielle ONU est indisponible, l'API renvoie **HTTP 409 (`data_source_unavailable_try_again`)** à **0 $** (aucun crédit débité).

> **INFO**
Pour la liste complète des **types de documents** pris en charge ainsi que de leurs paramètres obligatoires spécifiques, consultez le guide [Types de documents](/background-check/document-types).

## Référence de l'API

### Cas d'usage

- **Conformité internationale :** vérifiez les personnes et entités contre les sanctions de l'ONU avant onboarding ou transactions.
- **Évaluation des risques :** réduisez l'exposition financière et réputationnelle aux parties sanctionnées.
- **Programmes réglementaires :** soutenez les exigences KYC/LCB-FT dans la banque, la finance et l'assurance.

### Remarques

- **Vérification des sanctions ONU** pour les personnes et les entités.
- **Réponses structurées** pour faciliter l'intégration ; exemples disponibles en JavaScript, Python, PHP et Swift ci-dessus.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/onu
```

- Paramètres de requête : `documentType`, `documentNumber`, `fullName`
