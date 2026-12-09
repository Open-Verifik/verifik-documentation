# Colombia — Facturador electrónico DIAN (NIT)

> Consulta el registro de facturación electrónica / facturador ante DIAN por NIT mediante GET /v2/co/company/dian/invoicer.

> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/colombia-legal-invoicer-verification/
### Endpoint

```
GET https://api.verifik.co/v2/co/company/dian/invoicer
```

Misma ruta en el host de la aplicación: `GET https://verifik.app/v2/co/company/dian/invoicer`.

Comprueba el registro como **facturador electrónico** ante **DIAN** (*facturación electrónica*). Para el estado general del contribuyente, usa **[Verificación DIAN](./verificacion-dian.mdx)** (`GET /v2/co/company/dian`).

### Headers

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### Parámetros

| Name | Type | Required | Description |
| --- | --- | --- | --- |
| `documentType` | string | Sí | Debe ser **`NIT`**. |
| `documentNumber` | string | Sí | NIT; el servidor elimina espacios; **longitud mínima 5** caracteres (validación de API). |

### Solicitud

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/company/dian/invoicer", {
  params: { documentType: "NIT", documentNumber: "901708460" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/company/dian/invoicer"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "NIT", "documentNumber": "901708460"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Respuesta

#### 200

```json
{
  "data": {
    "documentNumber": "901708460",
    "documentType": "NIT",
    "email": "info@sayshannon.com",
    "nit": "901708460"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "JS4GP"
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
  "message": "documentType must be one of: [NIT]"
}
```
```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```
```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Notas

- Solo **`GET`** con parámetros en query (sin cuerpo). Usa **`Accept`** para respuestas JSON.
- Devuelve datos del **facturador / facturación electrónica** (p. ej. **correo** cuando DIAN lo expone). **404** si no hay **email** en la respuesta de DIAN para ese NIT.
- Para **obligaciones y estado** del contribuyente en general, usa **[Verificación DIAN](./verificacion-dian.mdx)**.
