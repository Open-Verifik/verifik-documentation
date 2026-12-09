# Eliminar una Validación de Documento

> Elimina de forma permanente un registro específico de validación de documento
> Canonical docs: https://docs.verifik.co/verifik-es/resources/eliminar-una-validacion-documento/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}`

Con este servicio puedes eliminar de forma permanente un registro específico de Validación de Documento de tu cuenta de Verifik. Esta acción no se puede deshacer y eliminará por completo los datos de la validación del documento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "message": "Document validation deleted successfully",
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

#### 401

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

### Notas Importantes

-   **Eliminación permanente**: Esta acción no se puede deshacer. Todos los datos de la validación del documento se eliminarán de forma permanente.
-   **Datos asociados**: Eliminar una validación de documento puede afectar registros de aplicación o flujos de proyecto relacionados.
-   **Respaldo**: Considera respaldar la información importante antes de eliminar.

### Características

-   **Eliminación permanente**: Elimina por completo el registro de validación de documento
-   **Identificación por ID**: Usa un ID único para identificar la validación a eliminar
-   **Confirmación de éxito**: Respuesta de confirmación cuando la eliminación es exitosa
-   **Manejo de errores**: Respuestas de error para casos de no encontrado y no autorizado
-   **Múltiples lenguajes**: Soporte para JavaScript, Python, PHP y Go
-   **Seguridad**: Requiere autenticación con token de acceso
-   **Advertencias**: Notas importantes sobre la naturaleza permanente de la eliminación

Referencia Markdown en texto plano

### Endpoint

```
DELETE https://api.verifik.co/v2/document-validations/{id}
```

- Path params: `id`
