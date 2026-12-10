# Colombia — Facturador electrónico DIAN (NIT)

> Consulta el registro de facturación electrónica / facturador ante DIAN por NIT mediante GET /v2/co/company/dian/invoicer.
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/colombia-legal-invoicer-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/company/dian/invoicer`

Misma ruta en el host de la aplicación: GET https://verifik.app/v2/co/company/dian/invoicer.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Debe ser NIT. |
| `documentNumber` | `string` | Yes | — | NIT; el servidor elimina espacios; longitud mínima 5 caracteres (validación de API). Example: `901708460`. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "901708460"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "901708460",
    "documentType": "NIT",
    "email": "billing@example-company.com",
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

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

### Notas

- Solo **`GET`** con parámetros en query (sin cuerpo). Usa **`Accept`** para respuestas JSON.
- Devuelve datos del **facturador / facturación electrónica** (p. ej. **correo** cuando DIAN lo expone). **404** si no hay **email** en la respuesta de DIAN para ese NIT.
- Para **obligaciones y estado** del contribuyente en general, usa **[Verificación DIAN](./verificacion-dian.mdx)**.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/company/dian/invoicer
```

- Query params: `documentType`, `documentNumber`
