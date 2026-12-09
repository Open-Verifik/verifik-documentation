# Créer une Document Validation

> Créez un nouvel enregistrement Document Validation autonome via POST /v2/document-validations.
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/create-a-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations`

Crée directement un enregistrement Document Validation sous votre compte client avec documentType, documentNumber, URL d'image et métadonnées webhook/redirect facultatives.

- Création directe serveur à serveur
- Support Webhook et Redirect

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Code du type de document (par exemple CC, DNI, INE, PA). |
| `documentNumber` | `string` | No | — | Numéro de document associé à la validation. Example: `1234567890`. |
| `type` | `string` | No | `validation` | Type de flux de validation. Values: `validation`, `login`, `signup`, `ocr`, `demo`. |
| `url` | `string` | No | — | URL HTTPS facultative de l'image du document. Example: `https://storage.verifik.co/docs/front.jpg`. |
| `redirectUrl` | `string` | No | — | URL de redirection facultative après validation. Example: `https://example.com/kyc/complete`. |
| `webhookUrl` | `string` | No | — | URL de rappel webhook facultative. Example: `https://example.com/webhooks/verifik`. |
| `requires2FA` | `boolean` | No | `false` | Indique si l'authentification à deux facteurs est requise. |

### Example Request Body

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "type": "validation",
  "redirectUrl": "https://example.com/kyc/complete",
  "webhookUrl": "https://example.com/webhooks/verifik",
  "requires2FA": false
}
```

### Sample Responses

#### 200 OK

Enregistrement Document Validation nouvellement créé.

```json
{
  "data": {
    "_id": "67a2b3c4d5e6f7a8b9c0d1e2",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentType": "CC",
    "documentNumber": "1234567890",
    "type": "validation",
    "status": "ASSESSING",
    "requires2FA": false,
    "redirectUrl": "https://example.com/kyc/complete",
    "webhookUrl": "https://example.com/webhooks/verifik",
    "createdAt": "2026-12-09T14:00:00.000Z",
    "updatedAt": "2026-12-09T14:00:00.000Z"
  }
}
```

#### 401 Unauthorized

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

```json
{
  "code": "MissingParameter",
  "message": "Missing required fields"
}
```

## Endpoints associés

- Pour lancer une vérification officielle du nom sur une validation existante, utilisez [Valider le nom et le registre](/verifik-fr/resources/create-a-name-validation).
- Consultez [Vue d'ensemble Document Validations](/verifik-fr/resources/document-validations) pour l'ensemble du cycle de vie CRUD.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/document-validations
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Paramètres du corps : `documentType`, `documentNumber`, `type` (`validation` | `login` | `signup` | `ocr` | `demo`), `url`, `redirectUrl`, `webhookUrl`, `requires2FA`.
