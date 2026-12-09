# Obtener Registro de Aplicación

> Recupera un registro de aplicación específico por ID
> Canonical docs: https://docs.verifik.co/verifik-es/resources/registros-aplicacion/recuperar-un-registro-aplicacion/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations/{id}`

Recupera información detallada sobre un registro de aplicación específico por su ID. Puedes poblar objetos relacionados como validaciones, proyecto y flujo de proyecto.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | El identificador único del registro de aplicación |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | Poblar objetos relacionados. Disponibles: project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person, face, documentFace, compareFaceVerification, cryptoValidation, formSubmittion, signature, accessControlLog |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "project",
    "projectFlow",
    "emailValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "507f1f77bcf86cd799439015",
      "type": "onboarding",
      "target": "personal"
    },
    "status": "ONGOING",
    "email": "user@example.com",
    "phone": "1234567890",
    "countryCode": "+1",
    "currentStep": "1",
    "language": "en",
    "emailValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "email": "user@example.com",
      "status": "validated"
    },
    "phoneValidation": {
      "_id": "674de8df21c72be3cc42b8a9",
      "phone": "1234567890",
      "status": "validated"
    },
    "biometricValidation": null,
    "documentValidation": null,
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a10",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
  }
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "AppRegistration_not_found",
  "code": "NotFound"
}
```

### Notes

-   **Populates**: Usa el parámetro de consulta `populates[]` para incluir objetos relacionados en la respuesta. Esto reduce la necesidad de llamadas API adicionales.
-   **Sin URL de continuación**: Esta respuesta no incluye un `link` de resume hospedado. Usa [Reenviar enlace de registro de aplicación](/verifik-es/resources/registros-aplicacion/reenviar-enlace-registro-aplicacion) cuando el usuario deba continuar SmartEnroll.
-   **Acceso con Token**: Cuando uses un token de registro de aplicación, puedes acceder a tu propio registro usando el endpoint `/me` o omitiendo el ID.
-   **Valores de Estado**: El estado puede ser `STARTED`, `ONGOING`, `COMPLETED`, `COMPLETED_WITHOUT_KYC`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, o `EXPIRED`.
-   **Objetos Relacionados**: Los objetos poblados incluyen detalles completos en lugar de solo referencias por id.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/app-registrations/{id}
```

- Path params: `id`
- Query params: `populates[]`
