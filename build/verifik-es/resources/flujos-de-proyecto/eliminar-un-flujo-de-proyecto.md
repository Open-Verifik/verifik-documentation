# Eliminar un flujo de proyecto

> Elimina un flujo de proyecto y su configuración asociada
> Canonical docs: https://docs.verifik.co/verifik-es/resources/flujos-de-proyecto/eliminar-un-flujo-de-proyecto/

### Endpoint

**DELETE** `https://api.verifik.co/v3/project-flows/{id}`

Elimina permanentemente un flujo de proyecto y toda su configuración asociada. Esta acción no se puede deshacer.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ID del flujo de proyecto a eliminar |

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
    "status": "deleted"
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
  "message": "Cannot delete project flow with active users",
  "code": "Conflict"
}
```

### Notas

- Acción irreversible; considera pausar el flujo antes de borrar.
- Se eliminan referencias en el proyecto padre y configuraciones asociadas.

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v3/project-flows/{id}
```

- Path params: `id`
