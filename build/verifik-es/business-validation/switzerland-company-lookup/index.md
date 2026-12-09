# Suiza — Consulta y Verificación de Empresas (KYB)

> La consulta de registro mercantil de Suiza verifica una persona jurídica contra el registro oficial de empresas. Envíe el número de registro o el identificador fiscal (UID / IDE / CHE) en `documentNumber`. Sirve para el alta KYB, la debida diligencia de proveedores y el cribado de contrapartes.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/switzerland-company-lookup/

La **consulta de registro mercantil de Suiza** verifica una persona jurídica contra el registro oficial de empresas. Envíe el número de registro o el identificador fiscal (UID / IDE / CHE) en `documentNumber`. Sirve para el alta KYB, la debida diligencia de proveedores y el cribado de contrapartes.

`documentNumber` es obligatorio. `documentType` es opcional. Si lo envía, use la familia del identificador (por ejemplo `UID`) para distinguir países con varios números.

## Qué devuelve el registro

- Razón social
- Estado de registro
- Fecha de constitución
- Identificador fiscal o de registro
- Domicilio registrado

## Casos de uso

- Dar de alta un proveedor o una contraparte en Suiza antes del primer pago.
- Confirmar la razón social y el estado de registro que figuran en un contrato o una factura.
- Reunir la fecha de constitución, el identificador fiscal y el domicilio para un expediente KYB.

---

## Referencia de la API

### Punto de acceso

```http
GET https://api.verifik.co/v2/ch/company
```

Consulte el registro oficial de empresas de Suiza con `documentNumber` y un `documentType` opcional. Una respuesta correcta incluye la razón social, el estado de registro, la fecha de constitución, el identificador fiscal (UID / IDE / CHE) y el domicilio registrado. Úsela en un alta KYB o en la debida diligencia de un proveedor. El ejemplo muestra esos campos. Los valores en vivo, incluido el texto de `status`, salen del registro.

### Encabezados

| Nombre | Valor | Descripción |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato de la solicitud |
| Accept | `application/json` | Formato de la respuesta |
| Authorization | `Bearer <tu_token>` | Token JWT de autenticación del cliente |

### Parámetros

| Nombre | Tipo | Requerido | Ejemplo | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Sí** | `CHE107890123` | Número oficial de registro mercantil o identificador fiscal (UID / IDE / CHE). |
| `documentType` | string | No | `UID` | Tipo de documento societario o prefijo de registro. Ejemplos aceptados: `UID`, `IDE`, `CHE`. Omítalo para enviar solo el número oficial. |

---

### Solicitud

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/ch/company",
  params: {
    documentType: "UID",
    documentNumber: "CHE107890123",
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

url = "https://api.verifik.co/v2/ch/company"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <tu_token>",
}
params = {
    "documentType": "UID",
    "documentNumber": "CHE107890123",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/ch/company?documentType=UID&documentNumber=CHE107890123" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <tu_token>"
```

---

### Respuesta

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "UID",
    "documentNumber": "CHE107890123",
    "businessName": "Example AG",
    "status": "ACTIVE",
    "incorporationDate": "2014-03-18",
    "taxIdentifier": "CHE107890123",
    "address": {
      "line1": "1 Example Street",
      "locality": "Bern",
      "postalCode": "3000",
      "country": "Switzerland"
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

- **Formato del identificador.** El UID (IDE / CHE) es el prefijo CHE más 9 dígitos. El formato impreso es CHE-123.456.789. Puede enviar CHE y los 9 dígitos con o sin puntos y guiones.
- Tipo de documento societario o prefijo de registro. Ejemplos aceptados: `UID`, `IDE`, `CHE`. Omítalo para enviar solo el número oficial.
- La etiqueta de estado del ejemplo ilustra el campo. El registro en vivo devuelve su propia etiqueta, que puede estar en el idioma local.
- Envíe `documentNumber` y, cuando deba nombrar la familia del identificador, `documentType`. Esos son los parámetros de cliente de esta ruta.
- El JSON de ejemplo ilustra los campos anteriores. Una llamada en vivo devuelve la ficha del registro para el identificador enviado.

---

## Pruebas en sandbox

Con la cuenta en modo sandbox, los mismos parámetros ejercitan esta ruta. La tabla describe la respuesta documentada para cada caso.

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| **Identificador existente** | `documentType: "UID"`, `documentNumber: "CHE107890123"` | 200 con nombre legal, estado, identificador y domicilio o atributos de identidad cuando la fuente tiene el número. |
| **Sin documentNumber** | Omitir `documentNumber` | 409 `MissingParameter` si se omite `documentNumber`. |
| **Número desconocido** | `documentNumber: "000000000"` | 404 `NotFound` cuando el registro no tiene ficha para ese número. |

401 cuando falta el token bearer o es rechazado.
