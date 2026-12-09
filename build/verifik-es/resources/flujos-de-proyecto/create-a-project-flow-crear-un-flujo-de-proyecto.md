# Crear un Flujo de Proyecto

> Crea un nuevo flujo de proyecto con configuración personalizada
> Canonical docs: https://docs.verifik.co/verifik-es/resources/flujos-de-proyecto/create-a-project-flow-crear-un-flujo-de-proyecto/

### Endpoint

**POST** `https://api.verifik.co/v3/project-flows`

Crea un nuevo flujo de proyecto con configuración personalizada.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | ID del proyecto padre Example: `<project>`. |
| `type` | `string` | Yes | — | Tipo de flujo: onboarding o login Example: `<type>`. |
| `name` | `string` | Yes | — | Nombre del flujo Example: `<name>`. |
| `description` | `string` | No | — | Descripción opcional |
| `signUpForm` | `object` | No | — | Configuración de formulario de registro |
| `documents` | `object` | No | — | Configuración de documentos y métodos de verificación |
| `liveness` | `object` | No | — | Configuración de vitalidad y búsqueda |
| `steps` | `object` | No | — | Pasos habilitados y su obligatoriedad |
| `integrations` | `object` | No | — | URLs de integración y webhooks |

### Example Request Body

```json
{
  "project": "<project>",
  "type": "<type>",
  "name": "<name>"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012346",
    "project": "64a1b2c3d4e5f6789012345",
    "type": "onboarding",
    "status": "draft",
    "version": 1,
    "name": "Onboarding Estándar",
    "description": "Flujo con documentos y vitalidad",
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

### Security Settings / Configuración de Seguridad

Los ajustes de seguridad permiten configurar quién puede acceder a tu sistema y qué nivel de estrictez aplicar durante la verificación.

### Login Settings / Configuración de Inicio de Sesión

La configuración de inicio de sesión define cómo los usuarios existentes acceden a tu sistema a través del flujo de proyecto.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v3/project-flows
```

- Body params: `project`, `type`, `name`, `description`, `signUpForm`, `documents`, `liveness`, `steps`, `integrations`
