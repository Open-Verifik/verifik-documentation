# Recuperar una Validación de Documento

> Recupera un registro específico de validación de documento usando su identificador único
> Canonical docs: https://docs.verifik.co/verifik-es/resources/recuperar-una-validacion-documento/

### Endpoint

**GET** `https://api.verifik.co/v2/document-validations/{id}`

Con este servicio puedes obtener todas las Validaciones de Documentos que has creado o, si solo deseas una, especifica el ID de la validación y el endpoint devolverá únicamente la validación seleccionada.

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

### Example Query

```json
{
  "populates[]": [
    "appRegistration",
    "projectFlow"
  ]
}
```

### Características

}
- **Recuperación por ID**: Obtén una validación de documento específica usando su ID único
- **Información completa**: Incluye todos los detalles del proceso de validación
- **Datos del documento**: Información extraída del documento (nombre, número, fecha de nacimiento)
- **Resultados OCR**: Confianza y texto extraído del reconocimiento óptico de caracteres
- **Imágenes**: Imágenes del documento (frente y reverso) en base64
- **Datos relacionados**: Información del registro de aplicación y flujo del proyecto
- **Resultados de validación**: Autenticidad del documento y consistencia de datos
- **Múltiples lenguajes**: Soporte para JavaScript, Python, PHP y Go
- **Manejo de errores**: Respuestas de error detalladas para distintos escenarios

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
````

```

### Features

-   **Retrieval by ID**: Get a specific document validation using its unique ID
-   **Complete Information**: Includes all document validation process details
-   **Document Data**: Information extracted from the document (name, number, birth date)
-   **OCR Results**: Confidence and extracted text from optical character recognition
-   **Images**: Front and back document images in base64
-   **Related Data**: Application registration and project flow information
-   **Validation Results**: Document authenticity and data consistency
-   **Multiple Languages**: Support for JavaScript, Python, PHP, and Swift
-   **Error Handling**: Detailed error responses for different scenarios

<details>
<summary>Referencia Markdown en texto plano</summary>

### Endpoint

```
GET https://api.verifik.co/v2/document-validations/{id}
```

- Path params: `id`
