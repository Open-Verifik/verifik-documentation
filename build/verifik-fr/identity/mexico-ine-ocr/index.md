# Mexique — OCR INE

> Extrayez les champs personnels et de la carte à partir des images recto/verso de l'INE mexicaine via OCR.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/mexico-ine-ocr/

### Endpoint

**POST** `https://api.verifik.co/v2/mx/ine/ocr`

Submit front (and optional back) images. Verifik runs OCR, then the INE nominal list validation on the extracted numbers, and returns nested ocr + validation + validateParamsUsed. A validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `front` | `string` | Yes | — | Front image as a public URL or base64 string (with or without data: prefix). Supported: JPG, JPEG, PNG, GIF, PDF. Example: `https://example.com/ine-front.jpg`. |
| `back` | `string` | No | — | Back image as a public URL or base64 string. Improves OCR accuracy. Example: `https://example.com/ine-back.jpg`. |

### Example Request Body

```json
{
  "front": "https://example.com/ine-front.jpg",
  "back": "https://example.com/ine-back.jpg"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ocr": {
      "cic": "187639699",
      "citizenIdentifier": "031206745",
      "curp": "MAFC760611MYNRLR03",
      "documentType": "INE",
      "electorKey": "CSFTGV76061131H400",
      "fullName": "CARLA ISABEL MARTINEZ FERNANDEZ",
      "ocr": "0276031206745",
      "subType": "E",
      "type": "INE"
    },
    "validation": {
      "cic": "187639699",
      "documentNumber": "187639699",
      "documentType": "INE",
      "status": "OK",
      "validity": "31 de diciembre de 2030"
    },
    "validateParamsUsed": {
      "documentType": "INE",
      "documentNumber": "187639699",
      "ocr": "0276031206745",
      "citizenIdentifier": "031206745",
      "model": "E"
    }
  },
  "signature": {
    "dateTime": "July 14, 2026 10:00 AM",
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
  "message": "front is required"
}
```

#### 409 - Timeout

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

Flux one-shot pour une **INE** mexicaine : OCR Verifik sur recto/verso, puis validation de la liste nominale de l'INE avec les numéros extraits. La réponse contient `ocr`, `validation` et `validateParamsUsed`.

- **`front`** (requis) — URL publique ou image en base64 du recto
- **`back`** (optionnel) — URL publique ou base64 du verso ; recommandé pour CIC, OCR et MRZ

Pour une validation numéros seuls, utilisez **[Mexique — Validation INE](/verifik-fr/identity/mexico-ine)** (`GET v2/mx/ine`). Pour le CURP, utilisez **[Citoyen mexicain (CURP)](/verifik-fr/identity/mexico)** (`v2/mx/curp`).

## Référence de l'API

### Remarques

- `front` is required; `back` is optional but recommended for CIC, OCR, citizen identifier, and MRZ fields.
- Images may be public URLs or base64 (with or without `data:` prefix). Supported formats: JPG, JPEG, PNG, GIF, PDF.
- Les identifiants envoyés à la validation de la liste nominale de l'INE suivent ces formats : `cic` et `citizen_identifier` comportent 9 chiffres, `ocr` 13 chiffres, `elector_key` 18 caractères alphanumériques en majuscules et `emission_number` 1 à 2 chiffres. Les formats non valides sont rejetés avant toute facturation.
- La validation de la liste nominale de l'INE peut prendre environ 50 secondes. Réglez le délai d'expiration des requêtes côté client sur au moins 60 secondes.
- Facturé une seule fois sous **`mexico_api_ine_ocr`** pour l'OCR Verifik et la validation de la liste nominale de l'INE combinés, et uniquement en cas de **200** réussi (y compris un verdict électoral négatif). Les réponses **4xx** et **5xx** ne sont pas facturées.
- Si la recherche ne peut pas aboutir à temps ou si le service est temporairement indisponible, l'API renvoie un **409** permettant une nouvelle tentative, avec le message `Endpoint timed out, try again later.` Vous pouvez réessayer plus tard sans risque de double facturation.
- Sandbox: any valid `front` string returns a fixture; a `front` value containing `404` returns **404**.
- Related: [Mexico — INE Validation](/verifik-fr/identity/mexico-ine), [Mexican Citizen (CURP)](/verifik-fr/identity/mexico).

Référence Markdown en texte brut

### Endpoint

```
POST https://api.verifik.co/v2/mx/ine/ocr
```

- Paramètres du corps : `front`, `back`
