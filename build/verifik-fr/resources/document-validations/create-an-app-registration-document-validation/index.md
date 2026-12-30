# Créer une validation de document pour une inscription d'application

> Créez une validation de document pour une inscription d'application afin de vérifier des pièces d'identité
> Canonical docs: https://docs.verifik.co/verifik-fr/resources/document-validations/create-an-app-registration-document-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

Envoyez les images recto et/ou verso du document pour une session d'inscription SmartEnroll active. Lance l'extraction OCR, applique le contrôle croisé du code-barres PDF417 colombien lorsqu'il est activé sur le projet, et rattache la validation à la personne inscrite.

- JWT d'inscription d'application requis
- Code-barres colombien automatique (flux de projet)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <app_registration_token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Image du recto du document encodée en Base64. `image` ou `backImage` est requis. Example: `base64_encoded_document_image`. |
| `backImage` | `string` | Conditional | — | Image du verso du document encodée en Base64. `image` ou `backImage` est requis. Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `false` | Remplace une tentative précédente de validation de document sur la même inscription d'application. Example: `true`. |
| `barcodeReadAttempts` | `integer` | No | — | Nombre facultatif de nouvelles tentatives de lecture du code-barres (`1`–`20`) lorsque la validation du code-barres colombien est activée sur le projet. |

Au moins un des champs `image` ou `backImage` doit être fourni.

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200 OK

Validation de document créée et rattachée à l'inscription d'application.

```json
{
  "data": {
    "documentValidation": {
      "_id": "507f1f77bcf86cd799439011",
      "appRegistration": "507f1f77bcf86cd799439012",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439014",
      "projectFlow": "507f1f77bcf86cd799439015",
      "documentType": "Passport",
      "documentCategory": "ID",
      "status": "ASSESSING",
      "validationMethod": "OCR",
      "inputMethod": "FILE_UPLOAD",
      "imageValidated": false,
      "namesMatch": false,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 409 Already Exists

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 422 Missing Image

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 404 Not Found

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING: Jeton d'inscription d'application requis**
Vous devez authentifier cet endpoint avec le `token` JWT renvoyé lors de la création d'une [inscription d'application](/verifik-fr/resources/app-registrations/create-an-app-registration).

## Code-barres de la cédula colombienne {#colombian-cedula-barcode}

Lorsque **`colombianBarcodeValidation`** est activé sur le **projet** SmartEnroll (ou le flux de projet), l'envoi de **`backImage`** pour une capture **CC** colombienne déclenche la lecture du code-barres PDF417 et son contrôle croisé avec les données de l'OCR et de l'inscription. Les résultats figurent dans la validation de document (par exemple dans l'extraction OCR, sous **`barcodeValidation`**) avec les mêmes verdicts que [Colombie : code-barres de la cédula](/verifik-fr/identity-validation/colombia/colombian-cedula-barcode) : `confirmed`, `mismatch` ou `unreadable`.

Vous ne transmettez pas d'indicateur distinct sur cet endpoint : c'est le réglage du projet qui détermine si l'étape du code-barres est exécutée. Pour un accès direct à l'API en dehors de l'inscription hébergée, utilisez `POST /v2/co/cedula/barcode` ou activez **`colombianBarcodeValidation`** sur [Scan Agent](/verifik-fr/ocr-engines/scan-agent).

## Remarques

- **Au moins une image requise** : fournissez `image`, `backImage` ou les deux.
- **Débit de crédits** : les crédits sont débités automatiquement de votre forfait SmartEnroll.
- **Indicateur force** : définissez `force: true` pour remplacer une tentative existante de validation de document sur la même inscription d'application.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <app_registration_token>`
- Paramètres du corps : `image` (conditionnel), `backImage` (conditionnel), `force` (booléen), `barcodeReadAttempts` (1–20).
