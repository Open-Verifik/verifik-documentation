# Polonia — Consulta y Verificación de Empresas (KYB)

> La consulta de registro mercantil de Polonia verifica una persona jurídica contra el registro oficial de empresas. Envíe el número de registro o el identificador fiscal (NIP / REGON / KRS) en `documentNumber`. Sirve para el alta KYB, la debida diligencia de proveedores y el cribado de contrapartes.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/poland-company-lookup/

### Endpoint

**GET** `https://api.verifik.co/v2/pl/company`

Consulte el registro oficial de empresas de Polonia con documentNumber y un documentType opcional. Una respuesta correcta incluye la razón social, el estado de registro, la fecha de constitución, el identificador fiscal (NIP / REGON / KRS) y el domicilio registrado. Úsela en un alta KYB o en la debida diligencia de un proveedor. El eje…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <tutoken>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número oficial de registro mercantil o identificador fiscal (NIP / REGON / KRS). Example: `5252344078`. |
| `documentType` | `string` | No | — | Tipo de documento societario o prefijo de registro. Ejemplos aceptados: NIP, REGON, KRS. Omítalo para enviar solo el número oficial. |

### Example Query

```json
{
  "documentType": "NIP",
  "documentNumber": "5252344078"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "NIP",
    "documentNumber": "5252344078",
    "businessName": "Example Sp. z o.o.",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "5252344078",
    "address": {
      "line1": "1 Example Street",
      "locality": "Warsaw",
      "postalCode": "00-001",
      "country": "Poland"
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parámetro faltante)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber"
}
```

#### 404 (No encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (No autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Registro no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official registry is temporarily unavailable. Please retry shortly."
}
```

La **consulta de registro mercantil de Polonia** verifica una persona jurídica contra el registro oficial de empresas. Envíe el número de registro o el identificador fiscal (NIP / REGON / KRS) en `documentNumber`. Sirve para el alta KYB, la debida diligencia de proveedores y el cribado de contrapartes.

`documentNumber` es obligatorio. `documentType` es opcional. Si lo envía, use la familia del identificador (por ejemplo `NIP`) para distinguir países con varios números.

## Qué devuelve el registro

- Razón social
- Estado de registro
- Fecha de constitución
- Identificador fiscal o de registro
- Domicilio registrado

## Casos de uso

- Dar de alta un proveedor o una contraparte en Polonia antes del primer pago.
- Confirmar la razón social y el estado de registro que figuran en un contrato o una factura.
- Reunir la fecha de constitución, el identificador fiscal y el domicilio para un expediente KYB.

---

## Referencia de la API

### Notas

- **Formato del identificador.** El NIP tiene 10 dígitos, el REGON tiene 9 o 14 dígitos y el KRS tiene 10 dígitos. Indique en documentType la familia que envía. Envíe solo dígitos, sin espacios ni guiones.
- Tipo de documento societario o prefijo de registro. Ejemplos aceptados: `NIP`, `REGON`, `KRS`. Omítalo para enviar solo el número oficial.
- La etiqueta de estado del ejemplo ilustra el campo. El registro en vivo devuelve su propia etiqueta, que puede estar en el idioma local.
- Envíe `documentNumber` y, cuando deba nombrar la familia del identificador, `documentType`. Esos son los parámetros de cliente de esta ruta.
- El JSON de ejemplo ilustra los campos anteriores. Una llamada en vivo devuelve la ficha del registro para el identificador enviado.

---

## Pruebas en sandbox

Con la cuenta en modo sandbox, los mismos parámetros ejercitan esta ruta. La tabla describe la respuesta documentada para cada caso.

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "NIP"`, `documentNumber: "5252344078"` | 200 con nombre legal, estado, identificador y domicilio o atributos de identidad cuando la fuente tiene el número. |
| **Sin documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` si se omite `documentNumber`. |
| **Número desconocido** | `documentNumber: "000000000"` | 404 `NotFound` cuando el registro no tiene ficha para ese número. |

401 cuando falta el token bearer o es rechazado.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/pl/company
```

- Query params: `documentNumber`, `documentType`
