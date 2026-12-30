# Mexique — Validation INE

> Validez une carte d'électeur mexicaine (INE) auprès du registre électoral à l'aide du CIC, de l'OCR ou de la clave de elector.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/mexico-ine/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/ine`

Submit an INE identifier to obtain electoral status, validity, emission metadata, and related registry fields when the credential is recognized. The INE nominal list validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Allowed value: INE. Values: `INE`. |
| `documentNumber` | `string` | Yes | — | CIC (cic, 9 digits), OCR (ocr, 13 digits), or clave de elector (elector_key, 18 alphanumeric uppercase). Example: `187639699`. |
| `citizenIdentifier` | `string` | No | — | Citizen identifier (citizen_identifier, 9 digits) from the back of the card. Needed for models E–H with CIC. Example: `031206745`. |
| `emissionNumber` | `string` | No | — | Emission number (emission_number, 1–2 digits). Needed for model C. |
| `model` | `string` | No | — | Optional card model hint: C, D, E, F, G, or H. |

### Example Query

```json
{
  "documentType": "INE",
  "documentNumber": "187639699",
  "citizenIdentifier": "031206745",
  "emissionNumber": "1",
  "model": "E"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cic": "187639699",
    "documentNumber": "187639699",
    "documentType": "INE",
    "electorKey": "CSFTGV76061131H400",
    "emissionNumber": "1",
    "emissionYear": "2018",
    "federalDistrict": "04",
    "identifierType": "cic",
    "localDistrict": "03",
    "message": "Vigente como medio de identificacion y puede votar",
    "messageCode": "3",
    "ocr": "0276031206745",
    "registrationYear": "2010",
    "status": "OK",
    "validity": "31 de diciembre de 2030"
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
  "message": "missing documentNumber\n"
}
```

#### 409 - Timeout

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

Validez une **INE** mexicaine (*Credencial para Votar*) auprès du registre électoral. Envoyez `documentType=INE` et un identifiant principal dans `documentNumber`. L'API détecte automatiquement s'il s'agit d'un **CIC** (`cic`, 9 chiffres), d'un **OCR** (`ocr`, 13 chiffres) ou d'une **clave de elector** (`elector_key`, 18 caractères alphanumériques en majuscules).

Les champs optionnels couvrent les combinaisons par modèle de carte utilisées par la validation de la liste nominale de l'INE :

- **`citizenIdentifier`** (`citizen_identifier`, 9 chiffres) — requis pour les modèles **E, F, G, H** avec le CIC
- **`emissionNumber`** (`emission_number`, 1 à 2 chiffres) — requis pour le modèle **C** avec OCR et clave de elector
- **`model`** — indice optionnel (`C`–`H`) pour sélectionner la combinaison correcte

Pour une recherche nominative par **CURP**, utilisez **[Citoyen mexicain (CURP)](/verifik-fr/identity/mexico)** (`v2/mx/curp`). Pour extraire des champs depuis des images INE, utilisez **[Mexique — OCR INE](/verifik-fr/identity/mexico-ine-ocr)** (`v2/mx/ine/ocr`).

## Référence de l'API

### Remarques

- `documentType` doit être `INE`.
- `documentNumber` détecte automatiquement le CIC (`cic`, 9 chiffres), l'OCR (`ocr`, 13 chiffres) ou la clave de elector (`elector_key`, 18 caractères alphanumériques en majuscules).
- `citizenIdentifier` (`citizen_identifier`) comporte 9 chiffres. `emissionNumber` (`emission_number`) comporte 1 à 2 chiffres. Les formats non valides sont rejetés avant toute facturation.
- Les modèles E à H nécessitent généralement `citizenIdentifier` avec le CIC ; le modèle C nécessite `emissionNumber` avec l'OCR et la clave de elector.
- La validation de la liste nominale de l'INE peut prendre environ 50 secondes. Réglez le délai d'expiration des requêtes côté client sur au moins 60 secondes.
- Les réponses **4xx** et **5xx** ne sont pas facturées. Seul un **200** réussi est facturé, y compris en cas de verdict électoral négatif.
- Negative electoral verdicts (for example not vigente) still return HTTP **200** with `status` and `message` reflecting the registry result.
- Si la recherche ne peut pas aboutir à temps ou si le service est temporairement indisponible, l'API renvoie un **409** permettant une nouvelle tentative, avec le message `Endpoint timed out, try again later.` Vous pouvez réessayer plus tard sans risque de double facturation.
- Données de test sandbox : `187639699`, `0276031206745`, `CSFTGV76061131H400`. Le document `900404019` renvoie **404**.
- Related: [Mexican Citizen (CURP)](/verifik-fr/identity/mexico), [Mexico — INE OCR](/verifik-fr/identity/mexico-ine-ocr).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/mx/ine
```

- Query params: `documentType`, `documentNumber`, `citizenIdentifier`, `emissionNumber`, `model`
