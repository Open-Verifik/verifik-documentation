# Antécédents (CPF)

> Vérification d'antécédents de personnes physiques brésiliennes via CPF.
> Canonical docs: https://docs.verifik.co/verifik-fr/background-check/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/background-check`

Vérification d'antécédents pour les particuliers au Brésil à partir du CPF et de la date de naissance. Une réponse réussie inclut des champs liés à l'identité et, lorsque le fournisseur de données le permet, un rapport PDF encodé en base64. Conçu pour la vérification à l'embauche, la diligence raisonnable et la conformité réglementaire…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeur autorisée : CPF. |
| `documentNumber` | `string` | Yes | — | Numéro de document de la personne à interroger. Example: `012.345.678-01`. |
| `dateOfBirth` | `string` | Yes | — | Date de naissance de la personne à interroger, format valide : jj/mm/aaaa. Example: `17/02/2002`. |

### Example Query

```json
{
  "documentType": "CPF",
  "documentNumber": "012.345.678-01",
  "dateOfBirth": "17/02/2002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "012.345.678-01",
    "firstName": "João",
    "lastName": "Silva",
    "fullName": "João Silva",
    "dateOfBirth": "17/02/2002",
    "certificationNumber": "123456789",
    "canIssueReports": true,
    "associatedNames": [
      "João Silva Santos"
    ],
    "pdfReport": "base64_encoded_pdf_content",
    "status": "clear"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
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
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
}
```

#### 409 (Type invalide)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CPF]"
}
```

> **INFO**
Pour la liste complète des **types de documents** pris en charge ainsi que de leurs paramètres obligatoires spécifiques, consultez le guide [Types de documents](/background-check/document-types).

## Référence de l'API

### Fonctionnalités

-   **Vérification du CPF** : confirmez l'authenticité des documents CPF brésiliens.
-   **Données d'antécédents complètes** : retourne le nom complet, les détails du document, le numéro de certification et un rapport PDF.
-   **Réponse structurée** : format de données organisé pour faciliter l'intégration.
-   **Plusieurs langages de programmation** : exemples en JavaScript, Python, PHP et Swift.
-   **Gestion d'erreurs** : réponses d'erreur détaillées pour chaque scénario.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/br/background-check
```

- Paramètres de requête : `documentType`, `documentNumber`, `dateOfBirth`
