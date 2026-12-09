# Mexique — Validation INE

> Validez une carte d'électeur mexicaine (INE) auprès du registre électoral à l'aide du CIC, de l'OCR ou de la clave de elector.
> Canonical docs: https://docs.verifik.co/verifik-fr/identity/mexico-ine/

Validez une **INE** mexicaine (*Credencial para Votar*) auprès du registre électoral. Envoyez `documentType=INE` et un identifiant principal dans `documentNumber`. L'API détecte automatiquement s'il s'agit d'un **CIC** (`cic`, 9 chiffres), d'un **OCR** (`ocr`, 13 chiffres) ou d'une **clave de elector** (`elector_key`, 18 caractères alphanumériques en majuscules).

Les champs optionnels couvrent les combinaisons par modèle de carte utilisées par la validation de la liste nominale de l'INE :

- **`citizenIdentifier`** (`citizen_identifier`, 9 chiffres) — requis pour les modèles **E, F, G, H** avec le CIC
- **`emissionNumber`** (`emission_number`, 1 à 2 chiffres) — requis pour le modèle **C** avec OCR et clave de elector
- **`model`** — indice optionnel (`C`–`H`) pour sélectionner la combinaison correcte

Pour une recherche nominative par **CURP**, utilisez **[Citoyen mexicain (CURP)](/verifik-fr/identity/mexico)** (`v2/mx/curp`). Pour extraire des champs depuis des images INE, utilisez **[Mexique — OCR INE](/verifik-fr/identity/mexico-ine-ocr)** (`v2/mx/ine/ocr`).

## API reference

### Endpoint

```
https://api.verifik.co/v2/mx/ine
```

Submit an INE identifier to obtain electoral **status**, **validity**, emission metadata, and related registry fields when the credential is recognized. The INE nominal list validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `documentType` | string | Yes | Allowed value: `INE`. | `INE` |
| `documentNumber` | string | Yes | CIC (`cic`, 9 digits), OCR (`ocr`, 13 digits), or clave de elector (`elector_key`, 18 alphanumeric uppercase). | `187639699` |
| `citizenIdentifier` | string | No | Citizen identifier (`citizen_identifier`, 9 digits) from the back of the card. Needed for models E–H with CIC. | `031206745` |
| `emissionNumber` | string | No | Emission number (`emission_number`, 1–2 digits). Needed for model C. | `1` |
| `model` | string | No | Optional card model hint: `C`, `D`, `E`, `F`, `G`, or `H`. | `E` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/mx/ine", {
  params: {
    documentType: "INE",
    documentNumber: "187639699",
  },
  timeout: 60000,
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/mx/ine"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "INE", "documentNumber": "187639699"}
r = requests.get(url, headers=headers, params=params, timeout=60)
print(r.json())
```

### Response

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

### Notes

- `documentType` must be `INE`.
- `documentNumber` auto-detects CIC (`cic`, 9 digits), OCR (`ocr`, 13 digits), or clave de elector (`elector_key`, 18 alphanumeric uppercase characters).
- `citizenIdentifier` (`citizen_identifier`) is 9 digits. `emissionNumber` (`emission_number`) is 1–2 digits. Invalid formats are rejected before any charge.
- Models E–H typically need `citizenIdentifier` with CIC; model C needs `emissionNumber` with OCR and clave de elector.
- The INE nominal list validation can take around 50 seconds. Set the client request timeout to at least 60 seconds.
- **4xx** and **5xx** responses are not charged. Only a successful **200** is charged, including a negative electoral verdict.
- Negative electoral verdicts (for example not vigente) still return HTTP **200** with `status` and `message` reflecting the registry result.
- If the lookup cannot finish in time, or the service is temporarily unavailable, the API returns a retryable **409** with message `Endpoint timed out, try again later.` Retrying later is safe and will not double-charge.
- Sandbox fixtures: `187639699`, `0276031206745`, `CSFTGV76061131H400`. Document `900404019` returns **404**.
- Related: [Mexican Citizen (CURP)](/verifik-fr/identity/mexico), [Mexico — INE OCR](/verifik-fr/identity/mexico-ine-ocr).
