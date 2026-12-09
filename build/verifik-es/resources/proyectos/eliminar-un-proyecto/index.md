# Eliminar un proyecto

> Elimina un proyecto y sus flujos asociados
> Canonical docs: https://docs.verifik.co/verifik-es/resources/proyectos/eliminar-un-proyecto/

### Endpoint

**DELETE** `https://api.verifik.co/v3/projects/{id}`

Elimina permanentemente un proyecto y todos sus flujos asociados. Esta acción no se puede deshacer.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único del proyecto a eliminar |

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
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Deleted Project",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound"
}
```

### Notas

- Acción irreversible: elimina todos los datos asociados.
- Eliminación en cascada: también elimina flujos, webhooks, miembros y configuración.
- Comprobaciones previas: pausar el proyecto si está activo, exportar datos necesarios y validar dependencias.

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v3/projects/{id}
```

- Path params: `id`
