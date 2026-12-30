# Eliminar una Plantilla de Scan Prompt

> Elimina una plantilla de Scan Prompt
> Canonical docs: https://docs.verifik.co/verifik-es/ocr-engines/scan-prompt/eliminar-una-plantilla-scan-prompt/

### Endpoint

**DELETE** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

Elimina de forma permanente una plantilla de Scan Prompt del cliente. Las plantillas del sistema no se pueden eliminar con tokens de cliente.

- Eliminación permanente
- Plantillas del sistema protegidas

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId único de la plantilla que se va a eliminar. Example: `template_id_123`. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Sample Responses

#### 200 OK

Confirmación de la plantilla eliminada.

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Custom CC Template",
    "deleted": true
  }
}
```

#### 403 Forbidden

Se intentó eliminar una plantilla del sistema.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot delete system templates"
}
```

#### 404 Not Found

No se encontró la plantilla.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## Características

- **Eliminación de plantillas**: elimina plantillas de forma permanente
- **Control de acceso**: los clientes solo pueden eliminar sus propias plantillas
- **Protección de plantillas del sistema**: los clientes no pueden eliminar las plantillas del sistema
- **Eliminación segura**: comprueba a quién pertenece la plantilla antes de eliminarla

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- Encabezados: `Accept: application/json`, `Authorization: Bearer <token>`
- Parámetros de ruta: `id` (requerido).
