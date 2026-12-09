# Eliminar una Validación de Vivacidad de Documento

> Elimina permanentemente un registro de Vivacidad de Documento y borra su imagen asociada del almacenamiento privado.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/eliminar-una-vivacidad-documento/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-liveness/{id}`

Elimina permanentemente un registro de Vivacidad de Documento perteneciente a tu cliente autenticado. Si el registro se creó con saveImage: true, Verifik también borra automáticamente el archivo de imagen guardado en almacenamiento privado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId hexadecimal de 24 caracteres del registro a eliminar. Un ID mal formado devuelve 400:invalid_id. |

### Example Path Parameters

```json
{
  "id": "69001b0d3440483cbaae2d68"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "69001b0d3440483cbaae2d68",
    "client": "68f18d25aafc7dbd2a0bd416",
    "imageSaved": true,
    "isLive": true,
    "aggregatedScore": 0.7764,
    "createdAt": "2026-12-08T17:30:00.000Z",
    "updatedAt": "2026-12-08T17:30:00.000Z"
  }
}
```

#### 400 ID inválido

```json
{
  "code": "BadRequest",
  "message": "invalid_id"
}
```

#### 403 Prohibido

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

#### 404 No encontrado

```json
{
  "code": "NotFound",
  "message": "The endpoint does not contain the data requested"
}
```

> **WARNING: Acción permanente**
La eliminación es irreversible y borra de inmediato tanto el registro en base de datos como la imagen asociada.

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/document-liveness/{id}
```

- Path params: `id`
