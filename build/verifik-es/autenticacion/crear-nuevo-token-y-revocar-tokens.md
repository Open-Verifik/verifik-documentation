# Crear nuevo token y revocar tokens previos

> Crea un nuevo token y revoca todos los tokens anteriores por seguridad
> Canonical docs: https://docs.verifik.co/verifik-es/autenticacion/crear-nuevo-token-y-revocar-tokens/

### Endpoint

**POST** `https://api.verifik.co/v2/auth/renew-and-revoke`

Expira todos los tokens previos y emite un nuevo JWT de Verifik válido por 30 días usando tu token activo actual.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Expirar y renovar token (POST)

Este servicio realiza dos acciones cuando se usa:

1. Expira todos los tokens que se generaron previamente con cualquiera de los otros servicios mencionados.
2. Crea un token completamente nuevo. Este token expira en 30 días, como un token normal de Verifik.

Solo necesitas proporcionar un token válido, y el servicio hará el resto. Ten en cuenta que después de usar este servicio, el único token útil será el generado por este servicio.

**Utiliza este servicio si sientes que alguno de los tokens que has creado está siendo usado por alguien más, o si no puedes asegurar que tú y tu equipo son los únicos usando los servicios de Verifik.**

Referencia rápida del endpoint

### Endpoint

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```
