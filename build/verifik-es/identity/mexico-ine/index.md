# API para validar INE en México (lista nominal)

> Valida una credencial INE contra la lista nominal del padrón electoral mexicano usando CIC, OCR o clave de elector.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/mexico-ine/

Consulta el producto en [validar INE](https://verifik.co/api-validar-ine/).

Valida una **INE** mexicana (*Credencial para Votar*) contra el padrón electoral. Envía `documentType=INE` y un identificador principal en `documentNumber`. La API detecta automáticamente si el valor es un **CIC** (`cic`, 9 dígitos), un **OCR** (`ocr`, 13 dígitos) o una **clave de elector** (`elector_key`, 18 caracteres alfanuméricos en mayúsculas).

Los campos opcionales cubren las combinaciones por modelo de credencial que usa la validación de la lista nominal del INE:

- **`citizenIdentifier`** (`citizen_identifier`, 9 dígitos) — requerido para modelos **E, F, G, H** junto con CIC
- **`emissionNumber`** (`emission_number`, 1–2 dígitos) — requerido para el modelo **C** junto con OCR y clave de elector
- **`model`** — pista opcional (`C`–`H`) para seleccionar la combinación correcta

Para consultar nombre y datos biográficos por **CURP**, usa **[Ciudadano mexicano (CURP)](/identity/mexico)** (`v2/mx/curp`). Para extraer campos desde imágenes del INE, usa **[México — OCR INE](/identity/mexico-ine-ocr)** (`v2/mx/ine/ocr`).

## Referencia de la API

### Endpoint

```
https://api.verifik.co/v2/mx/ine
```

Envía un identificador INE para obtener el **estatus** electoral, la **vigencia**, metadatos de emisión y campos relacionados del padrón cuando la credencial es reconocida. La validación de la lista nominal del INE puede tardar unos 50 segundos, así que configura el timeout de la petición en al menos 60 segundos.

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `documentType` | string | Yes | Valor permitido: `INE`. | `INE` |
| `documentNumber` | string | Yes | CIC (`cic`, 9 dígitos), OCR (`ocr`, 13 dígitos) o clave de elector (`elector_key`, 18 caracteres alfanuméricos en mayúsculas). | `187639699` |
| `citizenIdentifier` | string | No | Identificador del ciudadano (`citizen_identifier`, 9 dígitos) en el reverso. Necesario para modelos E–H con CIC. | `031206745` |
| `emissionNumber` | string | No | Número de emisión (`emission_number`, 1–2 dígitos). Necesario para el modelo C. | `1` |
| `model` | string | No | Pista opcional del modelo: `C`, `D`, `E`, `F`, `G` o `H`. | `E` |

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

- `documentType` debe ser `INE`.
- `documentNumber` detecta automáticamente CIC (`cic`, 9 dígitos), OCR (`ocr`, 13 dígitos) o clave de elector (`elector_key`, 18 caracteres alfanuméricos en mayúsculas).
- `citizenIdentifier` (`citizen_identifier`) tiene 9 dígitos. `emissionNumber` (`emission_number`) tiene 1–2 dígitos. Los formatos inválidos se rechazan antes de cualquier cobro.
- Los modelos E–H suelen requerir `citizenIdentifier` con CIC; el modelo C requiere `emissionNumber` con OCR y clave de elector.
- La validación de la lista nominal del INE puede tardar unos 50 segundos. Configura el timeout de la petición en al menos 60 segundos.
- Las respuestas **4xx** y **5xx** no se cobran. Solo se cobra una respuesta **200** correcta, incluido un veredicto electoral negativo.
- Los veredictos electorales negativos (por ejemplo no vigente) siguen devolviendo HTTP **200** con `status` y `message` del padrón.
- Si la consulta no termina a tiempo, o el servicio no está disponible de forma temporal, la API devuelve un **409** reintentable con el mensaje `Endpoint timed out, try again later.` Reintentar más tarde es seguro y no genera un doble cobro.
- Fixtures sandbox: `187639699`, `0276031206745`, `CSFTGV76061131H400`. El documento `900404019` devuelve **404**.
- Relacionados: [Ciudadano mexicano (CURP)](/identity/mexico), [México — OCR INE](/identity/mexico-ine-ocr).
