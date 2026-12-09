# México — OCR INE

> Extrae campos del INE con OCR de Verifik y valida el estatus electoral con la validación de la lista nominal del INE (solo números) en una sola petición.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/mexico-ine-ocr/

Flujo en un solo request para una **INE** mexicana (*Credencial para Votar*):

1. **OCR de Verifik** extrae campos del frente (y opcionalmente el reverso)
2. Verifik arma los identificadores a partir de esa extracción
3. **Validación de la lista nominal del INE** corre solo con los números extraídos (sin OCR de imágenes en ese paso)
4. La respuesta incluye **`ocr`**, **`validation`** y **`validateParamsUsed`**

Envía JSON con:

- **`front`** (requerido) — URL pública o imagen en base64 del frente
- **`back`** (opcional) — URL pública o base64 del reverso; muy recomendado para CIC, OCR y MRZ

Para validar solo con números (sin imágenes), usa **[México — Validación INE](/identity/mexico-ine)** (`GET v2/mx/ine`). Para CURP, usa **[Ciudadano mexicano (CURP)](/identity/mexico)** (`v2/mx/curp`).

## Referencia de la API

### Endpoint

```
https://api.verifik.co/v2/mx/ine/ocr
```

Envía imágenes del frente (y opcionalmente del reverso). Verifik optimiza el tamaño, ejecuta el OCR de Verifik y luego la validación de la lista nominal del INE con los identificadores extraídos. Una validación puede tardar unos 50 segundos, así que configura el timeout del cliente en al menos 60 segundos.

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `front` | string | Yes | Imagen del frente como URL pública o base64. | `https://example.com/ine-front.jpg` |
| `back` | string | No | Imagen del reverso como URL pública o base64. | `https://example.com/ine-back.jpg` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post(
  "https://api.verifik.co/v2/mx/ine/ocr",
  {
    front: "https://example.com/ine-front.jpg",
    back: "https://example.com/ine-back.jpg",
  },
  {
    timeout: 60000,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
  }
);
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/mx/ine/ocr"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
}
payload = {
    "front": "https://example.com/ine-front.jpg",
    "back": "https://example.com/ine-back.jpg",
}
r = requests.post(url, headers=headers, json=payload, timeout=60)
print(r.json())
```

### Response

#### 200

```json
{
  "data": {
    "ocr": {
      "birthDate": "11/06/1976",
      "cic": "187639699",
      "citizenIdentifier": "031206745",
      "curp": "MAFC760611MYNRLR03",
      "documentType": "INE",
      "electorKey": "CSFTGV76061131H400",
      "firstName": "CARLA ISABEL",
      "fullName": "CARLA ISABEL MARTINEZ FERNANDEZ",
      "ocr": "0276031206745",
      "subType": "E",
      "type": "INE",
      "validity": "2029"
    },
    "validation": {
      "cic": "187639699",
      "documentNumber": "187639699",
      "documentType": "INE",
      "electorKey": "CSFTGV76061131H400",
      "ocr": "0276031206745",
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

### Notes

- Se cobra **`mexico_api_ine_ocr`** una vez por el shot combinado (Verifik OCR + validación de la lista nominal del INE), y solo en una respuesta **200** correcta (incluido un veredicto electoral negativo). Las respuestas **4xx** y **5xx** no se cobran.
- `front` es requerido; `back` es opcional pero recomendado.
- Las imágenes se redimensionan/comprimen antes del OCR de Verifik.
- Los identificadores de la validación de la lista nominal del INE usan estos formatos: `cic` y `citizen_identifier` de 9 dígitos, `ocr` de 13 dígitos, `elector_key` de 18 caracteres alfanuméricos en mayúsculas y `emission_number` de 1–2 dígitos. Los formatos inválidos se rechazan antes de cualquier cobro.
- La validación puede tardar unos 50 segundos. Configura el timeout de la petición en al menos 60 segundos.
- Si el OCR no obtiene un identificador usable (`cic`, `ocr` o clave de elector), responde **409** y no ejecuta la validación de la lista nominal del INE.
- Si se extraen identificadores pero la validación de la lista nominal del INE falla, el endpoint falla igual que `GET /v2/mx/ine` con esos números.
- Si la consulta no termina a tiempo, o el servicio no está disponible de forma temporal, la API devuelve un **409** reintentable con el mensaje `Endpoint timed out, try again later.` Reintentar más tarde es seguro y no genera un doble cobro.
- Sandbox: cualquier `front` válido devuelve el fixture anidado; si contiene `404`, responde **404**.
- Relacionado: [México — Validación INE](/identity/mexico-ine), [Ciudadano mexicano (CURP)](/identity/mexico).
