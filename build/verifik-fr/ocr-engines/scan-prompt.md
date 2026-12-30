# Scan Prompt

> API OCR avec extraction de texte par prompt pour les documents légaux
> Canonical docs: https://docs.verifik.co/verifik-fr/ocr-engines/scan-prompt/

### Endpoint

**POST** `https://api.verifik.co/v2/ocr/scan-prompt`

Extraction OCR par IA, pilotée par prompt, pour les pièces d'identité et documents légaux. Détecte automatiquement les types de documents, applique des modèles de prompt système ou personnalisés, prend en charge la capture du verso et classe les discordances entre CC et DRCC colombiennes.

- Modèles de prompt personnalisés
- Classification automatique des documents

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Image du recto du document encodée en Base64 (URI de données ou Base64 brut) ou URL HTTPS. Example: `data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...`. |
| `backImage` | `string` | No | — | Image facultative du verso pour les pièces d'identité à deux faces. |
| `documentType` | `string` | No | — | Précisez le type de document (par exemple `CC`, `DRCC`, `DNI`) pour que l'IA valide et extraie sans avoir à deviner. |
| `template` | `string` | No | — | ObjectId facultatif (24 caractères hexadécimaux) d'un modèle Scan Prompt créé via `POST /v2/ocr/scan-prompt/template`. |
| `cropFace` | `boolean` | No | `false` | Transmettez `true` pour recadrer le portrait figurant sur le document. |

### Example Request Body

```json
{
  "image": "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ...",
  "cropFace": true,
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 OK

Champs structurés extraits et métadonnées de validation.

```json
{
  "id": "xjicp",
  "data": {
    "__v": 0,
    "_id": "64d3ed6aed1c7d7ea391e617",
    "url": "https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1691610471704-image.jpeg",
    "type": "ocr",
    "client": "64404b1f9856cc8cebd762e7",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "deleted": false,
    "createdAt": "2023-08-09T19:47:54.214Z",
    "updatedAt": "2023-08-09T19:47:54.214Z",
    "requires2FA": false,
    "documentType": "CUSTOM",
    "OCRExtraction": {
      "fullName": "Juan Miguel Rodríguez López",
      "lastName": "Rodríguez López",
      "firstName": "Juan Miguel",
      "documentNumber": "01101101 01100001"
    },
    "documentNumber": "01101101 01100001",
    "imageValidated": false,
    "validationMethod": "SCAN_GPT"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "August 9, 2023 7:47 PM"
  }
}
```

#### 404 Not Found

Le document n'a pas pu être extrait.

```json
{
  "message": "Document not found",
  "code": "DOCUMENT_NOT_FOUND"
}
```

#### 409 MissingParameter

Paramètre image obligatoire manquant.

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

## Fonctionnalités

1. **Extraction du type de document par IA** : identifie automatiquement le type de document légal.
2. **Extraction précise des données** : utilise une technologie propriétaire pour extraire les informations pertinentes avec une grande précision.
3. **Modèles de prompt flexibles** : utilise des prompts système prédéfinis pour une extraction efficace dès la prise en main. Permet aussi de créer des modèles personnalisés pour affiner la logique, ajuster les champs extraits ou améliorer le processus en ajoutant ou supprimant des données.

## Correspondance du document

Lorsque `documentType` vaut `CC` (cédula colombienne) ou `DRCC` (permis de conduire colombien), `OCRExtraction` inclut `documentClassification` :

```json
"documentClassification": {
  "requestedDocumentType": "CC",
  "detectedDocumentType": "DRCC",
  "detectedDocumentName": "Licencia de Conducción",
  "isMatch": false,
  "confidence": 1,
  "reason": "El documento es una licencia de conducción del Ministerio de Transporte."
}
```

- `detectedDocumentType` is `CC`, `DRCC`, or `UNKNOWN`.
- `isMatch` n'est vrai que si la photo correspond au document demandé.
- Un permis de conduire envoyé comme `CC` renvoie tout de même HTTP 200, et `documentType` reste `CC`. `isMatch` est alors faux. Refusez cette photo dans votre application.
- Il en va de même, en sens inverse, pour une cédula envoyée comme `DRCC`.
- Un passeport, une carte de véhicule (`TLCC`) ou une classification qui n'a pas pu s'exécuter donne `UNKNOWN`, avec `isMatch` à faux.

Le même scan peut se poursuivre en SmartCheck depuis [SmartScan dans Smart-Agent](https://ai.verifik.co/smart-enroll/smart-scan). La photo est lue, puis une vérification configurée pour ce type de document, comme la recherche de cédula colombienne, peut s'exécuter à partir du numéro extrait par l'OCR.

## Remarques

- Utilisez des images encodées en Base64 ou des URL directes pour le paramètre `image`.
- Le paramètre `cropFace` contribue à améliorer la précision en se concentrant sur le contenu du document.
- Précisez `documentType` lorsque vous connaissez le type de document pour obtenir de meilleurs résultats.

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/ocr/scan-prompt
```

- En-têtes : `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corps requis : `image`. Facultatifs : `backImage`, `documentType`, `template`, `cropFace`.
