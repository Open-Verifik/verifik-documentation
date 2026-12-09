# Validación Empresarial RUES Completa (v2)

> Recuperar información empresarial colombiana completa desde RUES (v3)
> Canonical docs: https://docs.verifik.co/verifik-es/business-validation/colombia/complete-business-registry-rues/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rues/complete`

Recuperar información empresarial colombiana completa desde RUES (v3)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `nit` | `string` | Yes | — | NIT de la empresa a consultar, sin espacios ni puntos. Example: `123456789`. |

### Example Query

```json
{
  "nit": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "nit": "123456789",
    "companyName": "EMPRESA EJEMPLO S.A.S",
    "status": "ACTIVA",
    "legalRepresentative": "JUAN PEREZ"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

Recupera información empresarial **completa** del registro RUES de Colombia por **NIT** (API v2). Incluye más detalle que la consulta básica `GET /v2/co/rues`.

## ¿Cuál endpoint usar? (v2)

| | **`GET /v2/co/rues`** | **`GET /v2/co/rues/complete`** (este API) |
| --- | --- | --- |
| **Uso** | Resumen / validación rápida | Expediente **completo** |
| **Parámetro** | `nit` | `nit` |
| **Precio en catálogo** | Menor | Mayor por mayor agregación de datos oficiales |

Para nuevas integraciones, usar **v3**: [RUES expediente completo (v3)](/verifik-es/business-validation/rues-complete-v3).

### Notas

- Recupera información empresarial **completa** del RUES (v2). Para un resumen más económico, usa **`GET /v2/co/rues`** ([Registro empresarial RUES v2](/verifik-es/validacion-empresarial/colombia-registro-empresarial-rues)).
- **Precio:** mayor que la consulta básica v2 por mayor agregación de datos oficiales.
- Preferir **v3** [expediente completo](/verifik-es/business-validation/rues-complete-v3) en proyectos nuevos.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/rues/complete
```

- Query params: `nit`
