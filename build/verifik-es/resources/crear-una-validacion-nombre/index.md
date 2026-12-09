# Crear una Validación de Nombre

> Realiza la validación de nombre comparando los nombres extraídos de documentos con los registros oficiales del gobierno
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-una-validacion-nombre/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}/validate`

Este endpoint realiza la validación de nombre comparando los nombres extraídos del documento de un usuario con los registros oficiales del gobierno. Valida que los nombres proporcionados por el usuario coincidan con sus registros oficiales de identidad mediante integraciones con APIs gubernamentales.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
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
  "force": false
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "_id": "document_validation_123456789",
    "status": "ACTIVE",
    "nameValidation": {
      "firstName": {
        "provided": "John",
        "official": "John",
        "match": true,
        "confidence": 0.95
      },
      "lastName": {
        "provided": "Doe",
        "official": "Doe",
        "match": true,
        "confidence": 0.95
      },
      "overallMatch": true,
      "validationDate": "2024-01-15T10:32:00Z"
    },
    "updatedAt": "2024-01-15T10:32:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400

```json
{
  "error": "Name validation not supported for this document type",
  "message": "UNSUPPORTED_DOCUMENT_TYPE"
}
```

#### 409

```json
{
  "error": "Prerequisites not met",
  "message": "MISSING_PREREQUISITES"
}
```

### Regiones y tipos de documento compatibles

Actualmente, la validación de nombre es compatible con las siguientes regiones y tipos de documento:

| Región       | Tipo de documento | Descripción                     |
| ------------ | ----------------- | ------------------------------- |
| **Panamá**   | `CCPA`            | Cédula de identidad de Panamá   |
| **Colombia** | `CC`              | Cédula de ciudadanía colombiana |
| **Colombia** | `DRCC`            | Cédula diplomática colombiana   |
| **Chile**    | `CL`              | Cédula de identidad chilena     |

> **INFO**
**Nota**: Puede haber soporte para regiones y tipos de documento adicionales. Contacta a tu ejecutivo de cuenta para obtener la lista más actualizada de países y tipos de documentos compatibles.

### Características

-   **Validación gubernamental**: Compara nombres con registros oficiales del gobierno
-   **Múltiples países**: Compatible con Panamá, Colombia y Chile
-   **Tipos de documento**: Cédulas nacionales y diplomáticas
-   **Validación automática**: Recupera automáticamente la información del documento
-   **Revalidación**: Opción para forzar la revalidación con el parámetro `force`
-   **Puntajes de confianza**: Puntajes detallados para cada nombre
-   **Requisitos previos**: Requiere completar el formulario de registro y el documento
-   **Funcionalidad premium**: Servicio adicional con cargos por validación
-   **Múltiples lenguajes**: Soporte para JavaScript, Python, PHP y Go
-   **Manejo de errores**: Respuestas de error detalladas para distintos escenarios

Referencia Markdown en texto plano

### Endpoint

```
PUT https://api.verifik.co/v2/document-validations/{id}/validate
```

- Path params: `id`
