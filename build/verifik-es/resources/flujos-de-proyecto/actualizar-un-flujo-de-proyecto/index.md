# Actualizar un flujo de proyecto

> Actualiza la configuración de un flujo de proyecto existente
> Canonical docs: https://docs.verifik.co/verifik-es/resources/flujos-de-proyecto/actualizar-un-flujo-de-proyecto/

### Endpoint

**PUT** `https://api.verifik.co/v3/project-flows/{id}`

Actualiza la configuración de un flujo de proyecto. Soporta actualizaciones parciales.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ID del flujo de proyecto a actualizar |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012346",
    "status": "active",
    "version": 3
  }
}
```

#### 400

```json
{
  "message": "Invalid project flow ID format",
  "code": "BadRequest"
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
  "message": "Project flow not found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "Cannot update project flow with active users",
  "code": "Conflict"
}
```

### Notas

- Solo se actualizan los campos enviados; los demás permanecen sin cambios.
- Campos actualizables: `status`, `target`, `type`, `version`, `signUpForm`, `documents` (incluido `documents.documentLiveness`), `liveness` (incluido `kycType`), `humanAuthn`, `storage` (`provider`: `"ipfs" | "cloud" | "none"`), `onboardingSettings`, `steps` e `integrations`.
- Valida rangos de `minScore` y límites de intentos según tu política de riesgo.
- Considera pausar el flujo antes de cambios que afecten a usuarios activos.

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v3/project-flows/{id}
```

- Path params: `id`
