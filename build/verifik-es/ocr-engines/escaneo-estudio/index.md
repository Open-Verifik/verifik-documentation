# Scan Studio

> Scan Studio extrae información clave de documentos escaneados con reconocimiento óptico de caracteres (OCR). Interpreta una amplia variedad de documentos y entrega los datos como texto OCR estructurado con sus etiquetas, listo para integrar.
> Canonical docs: https://docs.verifik.co/verifik-es/ocr-engines/escaneo-estudio/

> **WARNING: Obsoleto: migra a Scan Agent**
**Scan Studio está obsoleto y lo reemplaza [Scan Agent](/verifik-es/ocr-engines/scan-agent) (`POST /v2/ocr/scan-agent`).** Las integraciones nuevas deben usar **Scan Agent**, que ofrece mayor precisión con documentos de todo el mundo, verificación cruzada de MRZ y del código de barras PDF417 colombiano, e integración con SmartScan y la prueba de vida de documentos.

### Endpoint

**POST** `https://api.verifik.co/v3/ocr/scan-studio`

Endpoint OCR heredado de Scan Studio. Para integraciones nuevas, usa Scan Agent (POST /v2/ocr/scan-agent).

- Obsoleto: usa Scan Agent
- Campos normalizados y puntajes de confianza
- v2 obsoleta (se retira el 25 de noviembre de 2026)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Imagen en formato Base64 o URL HTTPS donde está alojada la imagen del documento. Example: `/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=`. |
| `documentType` | `string` | Yes | — | The document type to extract structured OCR fields from. Supported values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. Values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. |

### Example Request Body

```json
{
  "image": "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
  "documentType": "CCVE"
}
```

### Sample Responses

#### 200 OK (v3)

Extracción OCR v3 estructurada con valores normalizados, polígonos delimitadores y confianza por campo.

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "country": "Venezuela",
    "documentCategory": "ID",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "firstNameMatchPercentage": 0,
    "fullNameMatchPercentage": 0,
    "gender": "Male",
    "imageValidated": false,
    "infoValidationSupported": true,
    "inputMethod": "NOT_SET",
    "lastNameMatchPercentage": 0,
    "namesMatch": false,
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "fields": [
          {
            "id": "0",
            "type": "civilStatus",
            "mentionText": "SOLTERO",
            "confidence": 0.999997,
            "textAnchor": {
              "textSegments": [
                {
                  "startIndex": "167",
                  "endIndex": "174"
                }
              ]
            },
            "pageAnchor": {
              "pageRefs": [
                {
                  "boundingPoly": {
                    "normalizedVertices": [
                      {
                        "x": 0.45555556,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.603211
                      },
                      {
                        "x": 0.45555556,
                        "y": 0.603211
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            "id": "1",
            "type": "dateOfBirth",
            "mentionText": "15/02/1986",
            "confidence": 0.9999982,
            "normalizedValue": {
              "text": "1986-02-15",
              "dateValue": {
                "year": 1986,
                "month": 2,
                "day": 15
              }
            }
          },
          {
            "id": "2",
            "type": "documentNumber",
            "mentionText": "18.016.774",
            "confidence": 0.99998796
          },
          {
            "id": "5",
            "type": "firstName",
            "mentionText": "JOSE DEL CARMEN",
            "confidence": 0.999974
          },
          {
            "id": "8",
            "type": "lastName",
            "mentionText": "TOVAR RATTIA",
            "confidence": 0.99997365
          },
          {
            "id": "9",
            "type": "nationality",
            "mentionText": "VENEZOLANO",
            "confidence": 0.9999981
          }
        ]
      },
      "documentType": "CCVE",
      "civilStatus": "SOLTERO",
      "gender": "Male",
      "dateOfBirth": "15/02/1986",
      "age": 39,
      "documentNumber": "18.016.774",
      "expeditionDate": "22/02/2023",
      "expireDate": "02/2033",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA",
      "issuingOffice": "117",
      "lastName": "TOVAR RATTIA",
      "nationality": "VENEZOLANO",
      "country": "Venezuela",
      "category": "ID"
    },
    "requiresBackSide": false,
    "scoreValidated": false,
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "url": "https://cdn.verifik.co/ocr/68f18d25aafc7dbd2a0bd416/1761260917592-png",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab57f46bb6a2e90510c8b",
    "updatedAt": "2025-10-23T23:08:47.863Z",
    "createdAt": "2025-10-23T23:08:47.863Z",
    "__v": 0
  },
  "signature": {
    "dateTime": "October 23, 2025 11:08 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GR48F"
}
```

#### 400 Invalid Request

Solicitud mal formada o imagen ilegible.

```json
{
  "error": "Invalid request"
}
```

#### 409 Invalid Document Type

Falta documentType o no está en la lista de valores admitidos.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,RUT,PA,ENSAPA,DNI,CCVE,RIFVE,TLCC]"
}
```

> **WARNING: Aviso de obsolescencia**
**La versión 2 de la API de Scan Studio está obsoleta y se retira el 25 de noviembre de 2026.** Migra al endpoint v3 (`POST https://api.verifik.co/v3/ocr/scan-studio`) para mantener el soporte y las funciones mejoradas.

## Diferencias principales entre v2 y v3

| Característica | Versión 2 | Versión 3 |
|---------|-----------|-----------|
| **Estructura de campos** | Campos organizados en el objeto `fields` con `kind`, `value`, `content`, `confidence` | Campos organizados como arreglo con `type`, `mentionText`, `confidence`, `textAnchor`, `pageAnchor` |
| **Regiones delimitadoras** | Usa coordenadas `polygon` con valores absolutos en píxeles | Usa `normalizedVertices` con coordenadas relativas (0–1) |
| **Puntajes de confianza** | Una confianza por campo | Puntaje de confianza mejorado y más preciso |
| **Campos adicionales** | Campos básicos del documento | Campos adicionales como `country`, `documentCategory`, `nationality` |
| **Valores normalizados** | Solo el texto extraído sin procesar | Incluye `normalizedValue` para fechas y otros datos estructurados |
| **Estructura de la respuesta** | Incluye los campos `age`, `gender` | También incluye `age`, `gender`, además de `country`, `documentCategory` |
| **Identificación de campos** | Usa los nombres de los campos como claves | Usa `id` y `type` para identificar mejor los campos |

### Ventajas de migrar

- **Más precisión**: mejor precisión OCR y mejor puntaje de confianza
- **Mejor estructura**: datos de campos más organizados con coordenadas normalizadas
- **Más datos**: extracción más completa de la información del documento
- **Preparada para el futuro**: desarrollo y soporte activos para la v3

### Características

- **Modelos preentrenados**: usa modelos preentrenados desarrollados por Verifik
- **Alta precisión**: extracción de datos precisa con puntaje de confianza por campo
- **Datos estructurados**: devuelve los campos organizados con regiones delimitadoras y niveles de confianza
- **Varios tipos de documento**: admite distintos documentos e identificaciones oficiales
- **Proceso de validación**: toda la información extraída se valida y verifica
- El parámetro `cropFace` ayuda a mejorar la precisión al centrarse en el contenido del documento.

### Ejemplos de documentos

- [Cédula colombiana](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690232072151-image.jpeg)
- [INE de México](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690301869522-image.png)

---

## Versión 2 (obsoleta)

> **DANGER: Obsoleta**
**Esta versión está obsoleta y se retira el 25 de noviembre de 2026.** Migra a la v3 para mantener el soporte.

Ver la referencia del endpoint heredado, versión 2 (POST /v2/ocr/scan-studio)

**Endpoint:** `POST https://api.verifik.co/v2/ocr/scan-studio`

El endpoint heredado v2 acepta los mismos parámetros `image` y `documentType` (`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`) y devuelve `OCRExtraction.details.fields` con el nombre de cada campo como clave, junto con un objeto `deprecation` que apunta a `https://api.verifik.co/v3/ocr/scan-studio`.

#### Node.js (v2)

```javascript
const response = await fetch("https://api.verifik.co/v2/ocr/scan-studio", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
  body: JSON.stringify({
    image: "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
    documentType: "CC",
  }),
});
console.log(await response.json());
```

#### 200 Response (v2)

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentCategory": "Unknown",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "gender": "Male",
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "docType": "VE",
        "confidence": 0.987,
        "fields": {
          "documentNumber": { "kind": "string", "value": "18.016.774", "confidence": 0.941 },
          "lastName": { "kind": "string", "value": "TOVAR RATTIA", "confidence": 0.92 },
          "firstName": { "kind": "string", "value": "JOSE DEL CARMEN", "confidence": 0.915 }
        }
      },
      "documentNumber": "18.016.774",
      "lastName": "TOVAR RATTIA",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA"
    },
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab14516e502ba73138dd9"
  },
  "signature": {
    "dateTime": "October 23, 2025 10:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5G4EJ",
  "deprecation": {
    "message": "This endpoint is deprecated. Please use the new endpoint instead.",
    "code": "DEPRECATED",
    "details": {
      "documentation": "https://docs.verifik.co/ocr-engines/scan-studio",
      "endpoint": "https://api.verifik.co/v2/ocr/scan-studio",
      "replacement": "https://api.verifik.co/v3/ocr/scan-studio"
    }
  }
}
```

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v3/ocr/scan-studio
```

- Encabezados: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parámetros del cuerpo requeridos: `image` (cadena Base64 o URL HTTPS), `documentType` (`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`).
