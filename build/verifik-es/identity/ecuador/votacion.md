# Ecuador — Lugar de votación

> Lee el recinto CNE de una cédula ecuatoriana de 10 dígitos con documentType CCEC.
> Canonical docs: https://docs.verifik.co/verifik-es/identity/ecuador/votacion/

La consulta de **lugar de votación de Ecuador** lee el padrón del CNE. `documentType` debe ser `CCEC` y `documentNumber` debe ser una cédula de 10 dígitos cuya provincia sea 01–24 o 30 y cuyo dígito verificador sea válido. La respuesta incluye el nombre más provincia, cantón, parroquia y junta (`pollingTable`).

## Qué devuelve la llamada

- `province`, `canton` y `parish`
- `pollingTable` — la junta
- `fullName`

## Casos de uso

- Muestre al votante su recinto.
- Rechace una cédula cuyo dígito falla.
- Guarde la junta con el expediente de identidad.

---

## Referencia de la API

### Endpoint

```http
GET https://api.verifik.co/v2/ec/votacion
```

Los campos incluyen `fullName`, `province`, `canton`, `parish` y `pollingTable`. Una cédula desconocida es 404 `NotFound`. Un dígito malo es 409 `InvalidDocumentNumber`.

### Headers

| Nombre | Valor | Descripción |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato de la solicitud |
| Accept | `application/json` | Formato de la respuesta |
| Authorization | `Bearer <tu_token>` | JWT del cliente |

### Parameters

| Nombre | Tipo | Requerido | Ejemplo | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | string | **Sí** | `CCEC` | Debe ser `CCEC`. |
| `documentNumber` | string | **Sí** | `1700000019` | Cédula ecuatoriana de 10 dígitos, con el dígito verificador. La provincia debe ser 01–24 o 30. Un número malo responde 409 `InvalidDocumentNumber`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/ec/votacion",
  params: {
    documentType: "CCEC",
    documentNumber: "1700000019",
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

url = "https://api.verifik.co/v2/ec/votacion"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "CCEC",
    "documentNumber": "1700000019",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/ec/votacion?documentType=CCEC&documentNumber=1700000019" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "documentType": "CCEC",
    "documentNumber": "1700000019",
    "fullName": "MARIA ELENA LOPEZ",
    "province": "PICHINCHA",
    "canton": "QUITO",
    "parish": "INAQUITO",
    "pollingTable": "1"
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
  "message": "\"documentType\" is required"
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

- `documentType` debe ser `CCEC`.
- La cédula tiene 10 dígitos con provincia y dígito válidos.
- Los números desconocidos son 404 `NotFound`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `documentType: "CCEC"`, `documentNumber: "1700000019"` | 200 con provincia, cantón, parroquia y junta. |
| Falta un valor obligatorio | Omit `documentType` | 409 MissingParameter. |
| Valor desconocido | `documentNumber: "1700000092"` | 404 NotFound si el padrón no tiene fila. |

401 when the bearer token is missing or rejected.
