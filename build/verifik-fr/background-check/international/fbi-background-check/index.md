# Contrôle d'antécédents FBI

> Recherche dans les informations publiées par le FBI.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/international/fbi-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/fbi`

Recherchez les enregistrements publiés par le FBI à partir des paramètres documentType et documentNumber, ou via fullName. Lorsqu'une correspondance existe, la réponse peut inclure des champs d'identité ainsi qu'une URL publique du FBI pour la personne concernée.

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
    "documentNumber": "80251972",
    "fullName": "WILVER VILLEGAS PALOMINO",
    "firstName": "WILVER",
    "lastName": "VILLEGAS PALOMINO",
    "arrayName": [
      "WILVER",
      "VILLEGAS",
      "PALOMINO"
    ],
    "foundInFBI": true,
    "urlFBI": "https://www.fbi.gov/wanted/cei/wilver-villegas-palomino-"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:36 PM",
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

- **Vérification d'identité :** validez les documents par rapport aux informations publiées par le FBI.
- **Conformité :** appuyez les contrôles pour les rôles ou transactions sensibles.
- **Prévention de la fraude :** confirmez les identités avant d'établir une relation.

### Remarques

- Renvoie `foundInFBI` et, le cas échéant, `urlFBI` lorsqu'une page publique du FBI s'applique.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/fbi
```

- Paramètres de requête : `documentType`, `documentNumber`, `fullName`
