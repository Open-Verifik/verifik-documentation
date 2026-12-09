# Mensajería WhatsApp

> Envíe por POST un código de WhatsApp. whatsappTemplate opcional es authentication o flow2.
> Canonical docs: https://docs.verifik.co/verifik-es/communication/whatsapp/

**Mensajería WhatsApp** es **POST** `https://api.verifik.co/v2/communication/whatsapp`, no GET. El cuerpo exige `phone` y `countryCode`. La ruta fija `phoneGateway` en `whatsapp`. `whatsappTemplate` opcional es `authentication` (el predeterminado) o `flow2`. Con `flow2`, `language` elige `flow2_es` o `flow2_en`, y `title` opcional (1 a 15 caracteres) es la sección de marca.

## Qué devuelve la llamada

- `phone` y `countryCode`
- `phoneGateway` en `whatsapp`
- `status`

## Casos de uso

- Envíe un código de acceso por WhatsApp.
- Elija flow2 si necesita una plantilla de marca.
- Deje authentication como plantilla predeterminada.

---

## Referencia de la API

### Endpoint

```http
POST https://api.verifik.co/v2/communication/whatsapp
```

Un envío correcto devuelve `phoneGateway` `whatsapp` y estado `sent`.

### Headers

| Nombre | Valor | Descripción |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato de la solicitud |
| Accept | `application/json` | Formato de la respuesta |
| Authorization | `Bearer <tu_token>` | JWT del cliente |

### Parameters

| Nombre | Tipo | Requerido | Ejemplo | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | string | **Sí** | `3001234567` | Solo el número nacional. |
| `countryCode` | string | **Sí** | `+57` | Indicativo que empieza por `+`. |
| `whatsappTemplate` | string | No | `authentication` | Opcional. `authentication` (predeterminado) o `flow2`. |
| `language` | string | No | `es` | Opcional. Con `flow2`, elige `flow2_es` o `flow2_en`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "POST",
  url: "https://api.verifik.co/v2/communication/whatsapp",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
  data: {
    "phone": "3001234567",
    "countryCode": "+57",
    "whatsappTemplate": "authentication"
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

url = "https://api.verifik.co/v2/communication/whatsapp"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
payload = {
    "phone": "3001234567",
    "countryCode": "+57",
    "whatsappTemplate": "authentication",
}

response = requests.post(url, headers=headers, json=payload)
print(response.json())
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/communication/whatsapp" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"phone":"3001234567","countryCode":"+57","whatsappTemplate":"authentication"}'
```

---

### Response

#### 200 (Registro encontrado)

```json
{
  "data": {
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "whatsapp",
    "status": "sent"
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
  "message": "\"phone\" is required"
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

- Esta ruta es POST, no GET.
- `whatsappTemplate` es opcional: `authentication` o `flow2`.
- La ruta fija `phoneGateway` en `whatsapp`.
- Envíe un JWT Bearer en el encabezado `Authorization`.
- El JSON de ejemplo ilustra los campos. Una llamada real devuelve el registro de los valores que envíe.
- No envíe un indicador de omisión de caché. Esta página documenta solo los parámetros de cliente.

---

## Sandbox

| Escenario | Parámetros | Resultado |
| :--- | :--- | :--- |
| Registro en la fuente | `phone: "3001234567"`, `countryCode: "+57"` | 200 cuando se envía el OTP de WhatsApp. |
| Falta un valor obligatorio | Omit `countryCode` | 409 MissingParameter. |
| Valor desconocido | `whatsappTemplate: "flow2"`, `language: "es"` | 200 con la plantilla flow2 si language es es. |

401 when the bearer token is missing or rejected.
