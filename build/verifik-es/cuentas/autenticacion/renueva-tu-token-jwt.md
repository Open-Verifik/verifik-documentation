# Renueva tu Token (JWT)

> Renueva tu token de acceso para extender su periodo de validez. Este método renueva el token de acceso generado con otros endpoints de login, con un periodo de validez de 30 días.
> Canonical docs: https://docs.verifik.co/verifik-es/cuentas/autenticacion/renueva-tu-token-jwt/

### Endpoint

**GET** `https://api.verifik.co/v2/auth/session`

Este método renueva el token de acceso generado con otros endpoints de login, con un periodo de validez de 30 días. Después de este periodo, es necesario generar un nuevo Access Token. El único parámetro requerido para la renovación es el token anterior, siempre que no haya expirado. Este servicio solo renueva tokens aún válidos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `<token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `origin` | `string` | No | — | Define la acción a realizar con el token. En este caso, la acción será "refresh". |
| `expiresIn` | `number` | No | — | Número entero que representa meses: 1 = 1 mes, 2 = 2 meses, etc. Example: `120`. |

### Example Query

```json
{
  "origin": "refresh",
  "expiresIn": 120
}
```

### Sample Responses

#### 200

```json
{
  "accessToken": "eyJhbGcpXVCJ9.eyJjbGllbnR...JZCIYiUzNjEaIWxYShWeBaRs",
  "tokenType": "bearer"
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/auth/session
```

- Query params: `origin`, `expiresIn`
