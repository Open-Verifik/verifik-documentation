# Actualizar una Validación de Documento

> Actualiza un registro de validación de documento existente
> Canonical docs: https://docs.verifik.co/verifik-es/resources/actualizar-una-validacion-documento/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}`

Método para actualizar una Validación de Documento existente. Para que el servicio funcione, se requiere el parámetro id, que se genera cuando se crea correctamente una Validación de Documento.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | Requerido: No Actualiza el estado de la validación |
| `documentData` | `object` | No | — | Requerido: No Actualiza los campos de datos del documento |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### Error

```json
{
  "error": "Method not allowed",
  "message": "method_not_set"
}
```

> **WARNING**
La funcionalidad de actualización de Validaciones de Documento actualmente no está implementada en el sistema. Este endpoint devolverá un error "method_not_set" si se invoca.

### Notas Importantes

-   **Actualización no disponible**: La funcionalidad de actualización de Validaciones de Documento actualmente no está implementada en el sistema.
-   **Métodos alternativos**: Para modificar los datos de una validación de documento, puede que necesites:
    -   Crear un nuevo registro de Validación de Documento
    -   Usar el endpoint de validación de nombres (`PUT /document-validations/{id}/validate`) para actualizaciones específicas
    -   Contactar a soporte para actualizaciones manuales si es necesario

### Notas Importantes

-   **Actualización no disponible**: La funcionalidad de actualización de Validaciones de Documento actualmente no está implementada en el sistema.
-   **Métodos alternativos**: Para modificar los datos de una validación de documento, puede que necesites:
    -   Crear un nuevo registro de Validación de Documento
    -   Usar el endpoint de validación de nombres (`PUT /document-validations/{id}/validate`) para actualizaciones específicas
    -   Contactar a soporte para actualizaciones manuales si es necesario

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/document-validations/{id}
```

- Path params: `id`
- Body params: `status`, `documentData`
