# Recuperar un Inicio de Sesión de Aplicación

> Recupera un solo registro de inicio de sesión de aplicación por su ID con campos poblados opcionales
> Canonical docs: https://docs.verifik.co/verifik-es/resources/recuperar-un-inicio-sesion-aplicacion/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins/{id}`

Recupera un solo registro de inicio de sesión de aplicación por su ID con campos poblados opcionales

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | El ID único del registro de inicio de sesión de aplicación que deseas recuperar |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | Un array que especifica qué campos de validación poblar (por ejemplo, biometricValidation) |

### Example Path Parameters

```json
{
  "id": "66e464acbad79f3a380d408f"
}
```

### Example Query

```json
{
  "populates[]": [
    "biometricValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "66e464acbad79f3a380d408f",
    "client": "613375a1eab2fe08527f81e2",
    "name": "",
    "status": "pending",
    "project": "6266193db77ccc8111730c90",
    "projectFlow": "658ed28b0990f300134d7b78",
    "type": "faceliveness",
    "biometricValidation": "66e464acbad79f3a380d408d",
    "accessControlLog": "66e464acbad79f3a380d4090",
    "updatedAt": "2024-09-13T16:13:32.942Z",
    "createdAt": "2024-09-13T16:13:32.942Z",
    "__v": 0
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Registro no encontrado."
}
```

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/app-logins/{id}
```

- Path params: `id`
- Query params: `populates[]`
