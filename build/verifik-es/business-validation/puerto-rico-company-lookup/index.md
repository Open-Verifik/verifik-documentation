# Puerto Rico — Consulta y Verificación de Empresas (KYB)

> La consulta de registro mercantil de Puerto Rico verifica una persona jurídica contra el registro oficial de empresas. Envíe el número de registro o el identificador fiscal (Registration Number / Registro) en `documentNumber`. Sirve para el alta KYB, la debida diligencia de proveedores y el cribado de contrapartes.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/puerto-rico-company-lookup/

La **consulta de registro mercantil de Puerto Rico** verifica una persona jurídica contra el registro oficial de empresas. Envíe el número de registro o el identificador fiscal (Registration Number / Registro) en `documentNumber`. Sirve para el alta KYB, la debida diligencia de proveedores y el cribado de contrapartes.

`documentNumber` es obligatorio. `documentType` es opcional. Si lo envía, use la familia del identificador (por ejemplo `REGISTRO`) para distinguir países con varios números.

## Qué devuelve el registro

- Razón social
- Estado de registro
- Fecha de constitución
- Identificador fiscal o de registro
- Domicilio registrado

## Casos de uso

- Dar de alta un proveedor o una contraparte en Puerto Rico antes del primer pago.
- Confirmar la razón social y el estado de registro que figuran en un contrato o una factura.
- Reunir la fecha de constitución, el identificador fiscal y el domicilio para un expediente KYB.

---

## Referencia de la API

### Punto de acceso

```http
GET https://api.verifik.co/v2/pr/company
```

Consulte el registro oficial de empresas de Puerto Rico con `documentNumber` y un `documentType` opcional. Una respuesta correcta incluye la razón social, el estado de registro, la fecha de constitución, el identificador fiscal (Registration Number / Registro) y el domicilio registrado. Úsela en un alta KYB o en la debida diligencia de un proveedor. El ejemplo muestra esos campos. Los valores en vivo, incluido el texto de `status`, salen del registro.

### Encabezados

| Nombre | Valor | Descripción |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato de la solicitud |
| Accept | `application/json` | Formato de la respuesta |
| Authorization | `Bearer <tu_token>` | Token JWT de autenticación del cliente |

### Parámetros

| Nombre | Tipo | Requerido | Ejemplo | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Sí** | `123456` | Número oficial de registro mercantil o identificador fiscal (Registration Number / Registro). |
| `documentType` | string | No | `REGISTRO` | Tipo de documento societario o prefijo de registro. Ejemplos aceptados: `REGISTRO`. Omítalo para enviar solo el número oficial. |

---

### Solicitud

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/pr/company",
  params: {
    documentType: "REGISTRO",
    documentNumber: "123456",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <tu_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/pr/company"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>",
}
params = {
    "documentType": "REGISTRO",
    "documentNumber": "123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/pr/company?documentType=REGISTRO&documentNumber=123456" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <tu_token>"
```

---

### Respuesta

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "REGISTRO",
    "documentNumber": "123456",
    "businessName": "Example LLC",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "123456",
    "address": {
      "line1": "1 Example Street",
      "locality": "San Juan",
      "postalCode": "00901",
      "country": "Puerto Rico"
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

---

### Notas

- **Formato del identificador.** Envíe el número de registro mercantil (Registro) tal como lo expide el registro de Puerto Rico, sin espacios añadidos.
- Tipo de documento societario o prefijo de registro. Ejemplos aceptados: `REGISTRO`. Omítalo para enviar solo el número oficial.
- La etiqueta de estado del ejemplo ilustra el campo. El registro en vivo devuelve su propia etiqueta, que puede estar en el idioma local.
- Envíe `documentNumber` y, cuando deba nombrar la familia del identificador, `documentType`. Esos son los parámetros de cliente de esta ruta.
- El JSON de ejemplo ilustra los campos anteriores. Una llamada en vivo devuelve la ficha del registro para el identificador enviado.

---

## Pruebas en sandbox

Con la cuenta en modo sandbox, los mismos parámetros ejercitan esta ruta. La tabla describe la respuesta documentada para cada caso.

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "REGISTRO"`, `documentNumber: "123456"` | 200 con nombre legal, estado, identificador y domicilio o atributos de identidad cuando la fuente tiene el número. |
| **Sin documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` si se omite `documentNumber`. |
| **Número desconocido** | `documentNumber: "000000000"` | 404 `NotFound` cuando el registro no tiene ficha para ese número. |

401 cuando falta el token bearer o es rechazado.
