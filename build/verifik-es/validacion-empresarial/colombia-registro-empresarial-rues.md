# Colombia - Registro Empresarial RUES

> Validación de registro empresarial colombiano desde RUES
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/colombia-registro-empresarial-rues/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rues`

Validación de registro empresarial colombiano desde RUES

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Debe ser NIT. |
| `documentNumber` | `string` | Yes | — | NIT, sin espacios ni puntos. Example: `900265177`. |
| `category` | `string` | Yes | — | Obligatoria. Una de RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "900265177",
  "category": "RM"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "nit": "123456789",
    "companyName": "EMPRESA EJEMPLO S.A.S",
    "status": "ACTIVA"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

**`GET /v2/co/rues`** es un alias del feature público **Colombia — Consulta RUES (v3)** ([`GET /v3/co/rues`](/verifik-es/business-validation/colombia-rues-v3)). No es una API distinta que reciba solo `nit`. Envía los mismos parámetros obligatorios que v3. Nombre en catálogo: **Colombia — Consulta RUES (v3)**. Precio de lista **$0,30** por consulta.

Para el expediente completo usa [RUES completo (v3)](/verifik-es/business-validation/rues-complete-v3) (`GET /v3/co/rues-complete`, precio de lista **$0,40**). `GET /v2/co/rues/complete` no está en el catálogo público actual.

## ¿Cuál endpoint usar?

| | **`GET /v2/co/rues`** (alias de v3 básico) | **`GET /v3/co/rues-complete`** |
| --- | --- | --- |
| **Uso** | Resumen por categoría | Expediente **completo** |
| **Parámetros** | `documentType`=`NIT`, `category` obligatoria, `documentNumber` | **Los mismos** |
| **Precio de lista** | **$0,30** por consulta | **$0,40** por consulta |

### Notas

- Consulta **básica** v2; para expediente completo usa **`GET /v2/co/rues/complete`** ([RUES completa v2](/verifik-es/business-validation/colombia/complete-business-registry-rues)).
- **Precio:** menor que la ruta **complete** en el mismo catálogo.
- Preferir **v3** para nuevas integraciones.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/rues
```

- Query params: `documentType`, `documentNumber`, `category`
