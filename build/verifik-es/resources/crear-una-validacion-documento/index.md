# Crear una Validación de Documento

> Crea un nuevo registro independiente de Validación de Documento mediante POST /v2/document-validations.
> Canonical docs: https://docs.verifik.co/verifik-es/resources/crear-una-validacion-documento/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations`

Crea un nuevo registro de Validación de Documento directamente bajo tu cliente autenticado con documentType, documentNumber, URL de imagen y metadatos opcionales de webhook o redirección. Para sesiones hospedadas de SmartEnroll, usa POST /v2/document-validations/app-registration.

- Creación directa servidor a servidor
- Soporte de Webhook y Redirección

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Código del tipo de documento (por ejemplo `CC`, `DNI`, `INE`, `PA`). |
| `documentNumber` | `string` | No | — | Número de documento asociado al registro de validación. Example: `1234567890`. |
| `type` | `string` | No | `validation` | Tipo de flujo de validación. Values: `validation`, `login`, `signup`, `ocr`, `demo`. Example: `validation`. |
| `url` | `string` | No | — | URL HTTPS opcional de la imagen del documento. Example: `https://storage.verifik.co/docs/front.jpg`. |
| `redirectUrl` | `string` | No | — | URL de redirección opcional al finalizar la validación. Example: `https://example.com/kyc/complete`. |
| `webhookUrl` | `string` | No | — | URL de webhook opcional para notificaciones. Example: `https://example.com/webhooks/verifik`. |
| `requires2FA` | `boolean` | No | `false` | Indica si se requiere autenticación de dos factores. |

### Example Request Body

```json
{
  "documentType": "CC",
  "documentNumber": "1234567890",
  "type": "validation",
  "redirectUrl": "https://example.com/kyc/complete",
  "webhookUrl": "https://example.com/webhooks/verifik",
  "requires2FA": false
}
```

### Sample Responses

#### 200 OK

Registro de Validación de Documento recién creado.

```json
{
  "data": {
    "_id": "67a2b3c4d5e6f7a8b9c0d1e2",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentType": "CC",
    "documentNumber": "1234567890",
    "type": "validation",
    "status": "ASSESSING",
    "requires2FA": false,
    "redirectUrl": "https://example.com/kyc/complete",
    "webhookUrl": "https://example.com/webhooks/verifik",
    "createdAt": "2026-12-09T14:00:00.000Z",
    "updatedAt": "2026-12-09T14:00:00.000Z"
  }
}
```

#### 401 Unauthorized

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 409 MissingParameter

```json
{
  "code": "MissingParameter",
  "message": "Missing required fields"
}
```

## Endpoints relacionados

- Para el escaneo de documentos en Registros de Aplicación de SmartEnroll (OCR Base64 anverso/reverso + validación de código de barras colombiano), consulta [Crear una Validación de Documento para Registro de Aplicación](/verifik-es/resources/registros-aplicacion/crear-una-validacion-documento-registro-aplicacion/).
- Para ejecutar validación oficial de nombres sobre una validación existente, consulta [Crear una Validación de Nombre](/verifik-es/resources/crear-una-validacion-nombre/).

Referencia rápida del endpoint

### Endpoint

```
POST https://api.verifik.co/v2/document-validations
```

- Encabezados: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parámetros del cuerpo: `documentType`, `documentNumber`, `type` (`validation` | `login` | `signup` | `ocr` | `demo`), `url`, `redirectUrl`, `webhookUrl`, `requires2FA`.
