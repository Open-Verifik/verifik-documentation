# Colombia — Matrícula de ingeniería eléctrica y mecánica

> Verifica la matrícula profesional de ingenierías eléctrica, mecánica y afines en Colombia por cédula, número de matrícula o nombre.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/colombia-electrical-mechanical-license/

La consulta de **matrícula de ingeniería eléctrica y mecánica** lee el Consejo Profesional Nacional de Ingenierías Eléctrica, Mecánica y Profesiones Afines. Envíe `documentNumber`, `licenseNumber` o `fullName`. La respuesta incluye la matrícula, la especialidad, el estado y si el consejo reporta sanciones.

## Qué devuelve la llamada

- `licenseNumber` y `specialty`
- `status`, por ejemplo VIGENTE
- `isRegistered` y `hasSanctions`
- `registrations` si la persona tiene más de una fila

## Casos de uso

- Confirme un ingeniero eléctrico o mecánico antes de una obra.
- Lea sanciones disciplinarias junto a la matrícula.
- Cruce el nombre del contrato con la fila del consejo.

---

## Referencia de la API

### Endpoint

```http
GET https://api.verifik.co/v2/co/consejo-profesional
```

Una coincidencia incluye `fullName`, `licenseNumber`, `specialty`, `status`, `isRegistered` y `hasSanctions`. Si el consejo no tiene fila, la API responde 404 `NotFound`.

### Headers

| Nombre | Valor | Descripción |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato de la solicitud |
| Accept | `application/json` | Formato de la respuesta |
| Authorization | `Bearer <tu_token>` | JWT del cliente |

### Parameters

| Nombre | Tipo | Requerido | Ejemplo | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | string | **Condicional** | `80123456` | Número de identidad colombiano, de 5 a 15 caracteres. `documentType` puede ser `CC`, `CE`, `TI`, `PEP` o `PPT`. |
| `licenseNumber` | string | **Condicional** | `AN205-27910` | Matrícula profesional, por ejemplo AN205-27910. Basta por sí sola. |
| `fullName` | string | **Condicional** | `ANA PEREZ` | Nombre o apellidos del ingeniero, de 3 a 160 caracteres. Basta por sí solo. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/co/consejo-profesional",
  params: {
    documentNumber: "80123456",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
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

url = "https://api.verifik.co/v2/co/consejo-profesional"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentNumber": "80123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/co/consejo-profesional?documentNumber=80123456" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "80123456",
    "fullName": "ANA MARIA PEREZ",
    "licenseNumber": "AN205-27910",
    "specialty": "INGENIERIA ELECTRICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "At least one of documentNumber, licenseNumber, or fullName must be provided."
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

#### 500 (Fuente no disponible)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

---

### Notas

- Envíe al menos uno de `documentNumber`, `licenseNumber` o `fullName`.
- Una fila ausente en el consejo es HTTP 404, no un 200 vacío.
- `documentType` es opcional.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentNumber: "80123456"` | 200 con matrícula, especialidad y bandera de sanción. |
| Falta un valor obligatorio | Omit every search value | 409 MissingParameter. |
| Valor desconocido | `documentNumber: "000000000"` | 404 NotFound si el consejo no tiene fila. |

401 when the bearer token is missing or rejected.
