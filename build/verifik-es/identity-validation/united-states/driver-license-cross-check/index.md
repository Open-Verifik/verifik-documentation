# Estados Unidos — Verificación Cruzada de Licencia (Frente vs Reverso)

> Compara los datos visuales frontales de la licencia (número, nombre, fecha de nacimiento, estado) contra el código de barras PDF417 trasero para detectar falsificaciones y documentos alterados.
> Canonical docs: https://docs.verifik.co/verifik-es/identity-validation/united-states/driver-license-cross-check/

### Endpoint

**POST** `https://api.verifik.co/v2/usa/driver-license/cross-check`

Compara los datos visuales frontales de la licencia (número, nombre, fecha de nacimiento, estado) contra el código de barras PDF417 trasero para detectar falsificaciones y documentos alterados.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `licenseNumber` | `string` | Yes | — | Número de licencia extraído u observado en el frente de la credencial (ej. D1234567). |
| `firstName` | `string` | Yes | — | Nombre(s) de pila del titular tal como aparece en el frente de la credencial (ej. JOHN). |
| `lastName` | `string` | Yes | — | Apellido(s) del titular tal como aparece en el frente de la credencial (ej. DOE). |
| `backImage` | `string` | Conditional | — | Imagen del reverso de la licencia con el código de barras PDF417 en Base64 o URL HTTPS. Requerido si no se envía rawBarcode. Example: `data:image/jpeg;base64,/9j/4AAQSkZJRg...`. |
| `rawBarcode` | `string` | Conditional | — | Cadena de texto del código de barras si ya fue decodificada previamente. Requerido si no se envía backImage. |
| `dateOfBirth` | `string` | No | — | Fecha de nacimiento en formato YYYY-MM-DD (ej. 1990-05-15). |
| `state` | `string` | No | — | Código de 2 letras del estado emisor (ej. CA, FL, TX). |

### Example Request Body

```json
{
  "licenseNumber": "D1234567",
  "firstName": "JOHN",
  "lastName": "DOE",
  "dateOfBirth": "1990-05-15",
  "state": "CA",
  "backImage": "data:image/jpeg;base64,/9j/4AAQSkZJRg..."
}
```

### Sample Responses

#### 200 (Auténtico / Coincidencia Total)

```json
{
  "data": {
    "verdict": "confirmed",
    "isAuthentic": true,
    "matchScore": 1,
    "fieldScores": {
      "licenseNumber": 1,
      "firstName": 1,
      "lastName": 1,
      "dateOfBirth": 1,
      "state": 1
    },
    "discrepancies": [],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D1234567",
      "firstName": "JOHN",
      "lastName": "DOE",
      "dateOfBirth": "1990-05-15",
      "expirationDate": "2028-05-15",
      "isRealIdCompliant": true
    }
  },
  "signature": {
    "dateTime": "2026-10-31 00:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Discrepancia / Posible Alteración)

```json
{
  "data": {
    "verdict": "mismatch",
    "isAuthentic": false,
    "matchScore": 0.5,
    "fieldScores": {
      "licenseNumber": 0,
      "firstName": 1,
      "lastName": 1,
      "dateOfBirth": 1,
      "state": 1
    },
    "discrepancies": [
      {
        "field": "licenseNumber",
        "frontValue": "D1234567",
        "barcodeValue": "D9999999",
        "reason": "El número de licencia no coincide entre el frente y el código de barras"
      }
    ],
    "barcodeData": {
      "iin": "636014",
      "issuerName": "California",
      "licenseNumber": "D9999999",
      "firstName": "JOHN",
      "lastName": "DOE",
      "dateOfBirth": "1990-05-15"
    }
  },
  "signature": {
    "dateTime": "2026-10-31 00:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Faltan Parámetros)

```json
{
  "code": "MissingParameter",
  "message": "licenseNumber, firstName, lastName, and either backImage or rawBarcode are required"
}
```

La API de **Verificación Cruzada de Licencia de Conducir de EE. UU.** de Verifik implementa una defensa anti-fraude de dos factores documentales. Compara de forma estricta los datos demográficos y de identificación visualizados en el anverso de la credencial contra la carga de datos cifrada y codificada en el código de barras bidimensional **AAMVA PDF417** del reverso.

Esta técnica detecta de inmediato intentos comunes de falsificación (tampering), tales como la superposición de fotografías o alteración de nombres y fechas de nacimiento en el frente mientras el código de barras conserva los datos del titular original o de otra tarjeta.

---

## Casos de Uso

- **Prevención de Suplantación de Identidad:** Detección de identificaciones manipuladas donde el nombre o fecha de nacimiento visible fue modificado digitalmente o mediante pegatinas.
- **Auditoría Forense de Documentos KYC:** Acreditación de autenticidad documental previa a la apertura de cuentas bancarias o transacciones de alto valor.
- **Automatización de Decisiones de Riesgo:** Generación de un veredicto definitivo (`confirmed` o `mismatch`) con puntaje ponderado de coincidencia (`matchScore`).

---

## Perfiles de Prueba Sandbox

| Datos del Frente | Entrada del Reverso | Veredicto Esperado |
| :--- | :--- | :--- |
| `licenseNumber: "D1234567"`, `firstName: "JOHN"`, `lastName: "DOE"` | Código de barras concordante con `D1234567` | `verdict: "confirmed"`, `isAuthentic: true`, `matchScore: 1.0` |
| `licenseNumber: "D1234567"`, `firstName: "JOHN"`, `lastName: "DOE"` | Código de barras con titular diferente (`D9999999`) | `verdict: "mismatch"`, `isAuthentic: false`, `discrepancies: [...]` |

---

## Datos de Prueba (Sandbox Probes)

Utilice los siguientes parámetros de prueba en modo Sandbox para simular cada escenario de respuesta sin consumir créditos de producción:

| Escenario | Parámetros a Enviar | Estado HTTP y Resultado Esperado |
| :--- | :--- | :--- |
| **Coincidencia Auténtica Confirmada** | `licenseNumber: "D1234567"`, `firstName: "JOHN"`, `lastName: "DOE"`, `dateOfBirth: "1990-01-15"`, `state: "CA"` | `200 OK` — `verdict: "confirmed"`, `isAuthentic: true`, `matchScore: 1`, `discrepancies: []` |
| **Discrepancia / Documento Adulterado** | `licenseNumber: "TAMPERED999"`, `firstName: "JOHN"`, `lastName: "DOE"`, `state: "CA"` | `200 OK` — `verdict: "mismatch"`, `isAuthentic: false`, `discrepancies: ["licenseNumber"]` |
| **Código de Barras Ilegible** | `licenseNumber: "UNREADABLE"` | `404 Not Found` — `code: "NotFound"`, `message: "unreadable_barcode"` |
| **Parámetros Faltantes** | Omitir campos requeridos | `409 Conflict` — `code: "MissingParameter"` |

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/usa/driver-license/cross-check
```

- Body params: `licenseNumber`, `firstName`, `lastName`, `backImage`, `rawBarcode`, `dateOfBirth`, `state`
