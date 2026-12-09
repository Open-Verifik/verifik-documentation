# Costa Rica — Infracciones de tránsito

> Lee boletas COSEVI por una placa de Costa Rica de 3 a 6 caracteres.
> Canonical docs: https://docs.verifik.co/verifik-es/vehicle-validation/costa-rica/traffic-infractions/

La consulta de **infracciones de tránsito de Costa Rica** lee boletas COSEVI de una placa. `plate` es obligatoria y debe tener de 3 a 6 caracteres. Un fallo de validación responde HTTP 409 con código `409:invalid_params`, no `MissingParameter`. Una placa sin boletas es 404 `NotFound`.

## Qué devuelve la llamada

- `plate` y `totalRecords`
- `infractions[]` con estado y montos

## Casos de uso

- Revise boletas antes de matricular un vehículo.
- Rechace una placa que no tenga de 3 a 6 caracteres.
- Lea el monto total de cada boleta.

---

## Referencia de la API

### Endpoint

```http
GET https://api.verifik.co/v2/cr/traffic-infractions
```

Un acierto incluye `plate`, `totalRecords` e `infractions` con serie, número, fecha, estado, autoridad y montos.

### Headers

| Nombre | Valor | Descripción |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato de la solicitud |
| Accept | `application/json` | Formato de la respuesta |
| Authorization | `Bearer <tu_token>` | JWT del cliente |

### Parameters

| Nombre | Tipo | Requerido | Ejemplo | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | string | **Sí** | `123456` | Placa, de 3 a 6 caracteres, sin espacios. Una placa ausente o de largo incorrecto responde con código `409:invalid_params`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/cr/traffic-infractions",
  params: {
    plate: "123456",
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

url = "https://api.verifik.co/v2/cr/traffic-infractions"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "plate": "123456",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/cr/traffic-infractions?plate=123456" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "plate": "123456",
    "totalRecords": "1",
    "infractions": [
      {
        "series": "1996",
        "number": "12052",
        "plate": "123456",
        "status": "CANCELADA",
        "totalAmount": "2000.00"
      }
    ]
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
  "code": "409:invalid_params",
  "message": "\"plate\" length must be at least 3 characters long"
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

- `plate` debe tener de 3 a 6 caracteres.
- Las placas inválidas responden con código `409:invalid_params`.
- Sin boletas para esa placa es 404 `NotFound`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `plate: "123456"` | 200 con infracciones. |
| Falta un valor obligatorio | Omit `plate` | 409 con código `409:invalid_params`. |
| Valor desconocido | `plate: "ABC"` | 404 NotFound si COSEVI no tiene boleta. |

401 when the bearer token is missing or rejected.
