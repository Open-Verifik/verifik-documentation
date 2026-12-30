# Crear una Validación de Documento para un Registro de Aplicación

> Crea una validación de documento para un registro de aplicación y verifica documentos de identidad
> Canonical docs: https://docs.verifik.co/verifik-es/resources/validaciones-documentos/crear-validacion-documento-registro-aplicacion/

### Endpoint

**POST** `https://api.verifik.co/v2/document-validations/app-registration`

Envía imágenes del frente y/o el reverso del documento para una sesión activa de Registro de Aplicación de SmartEnroll. Ejecuta la extracción OCR, aplica la verificación cruzada del código de barras PDF417 colombiano cuando el proyecto la tiene activa y vincula la validación a la persona registrada.

- Requiere JWT de Registro de Aplicación
- Código de barras colombiano automático (flujo de proyecto)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <app_registration_token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Conditional | — | Imagen del frente del documento en Base64. Se requiere `image` o `backImage`. Example: `base64_encoded_document_image`. |
| `backImage` | `string` | Conditional | — | Imagen del reverso del documento en Base64. Se requiere `image` o `backImage`. Example: `base64_encoded_back_image`. |
| `force` | `boolean` | No | `false` | Sobrescribe un intento anterior de validación de documento en el mismo Registro de Aplicación. Example: `true`. |
| `barcodeReadAttempts` | `integer` | No | — | Número opcional de reintentos de lectura del código de barras (`1`–`20`) cuando el proyecto tiene activa la validación del código de barras colombiano. |

Debes enviar al menos uno: `image` o `backImage`.

### Example Request Body

```json
{
  "image": "base64_encoded_document_image",
  "backImage": "base64_encoded_back_image",
  "force": true
}
```

### Sample Responses

#### 200 OK

Validación de documento creada y vinculada al Registro de Aplicación.

```json
{
  "data": {
    "documentValidation": {
      "_id": "507f1f77bcf86cd799439011",
      "appRegistration": "507f1f77bcf86cd799439012",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439014",
      "projectFlow": "507f1f77bcf86cd799439015",
      "documentType": "Passport",
      "documentCategory": "ID",
      "status": "ASSESSING",
      "validationMethod": "OCR",
      "inputMethod": "FILE_UPLOAD",
      "imageValidated": false,
      "namesMatch": false,
      "type": "validation",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  }
}
```

#### 409 Already Exists

```json
{
  "code": "already_exists",
  "message": "409:already_exists"
}
```

#### 422 Missing Image

```json
{
  "code": "MissingParameter",
  "message": "Either image or backImage must be provided"
}
```

#### 404 Not Found

```json
{
  "code": "appRegistration_not_found",
  "message": "404:appRegistration_not_found"
}
```

> **WARNING: Se requiere el token del Registro de Aplicación**
Debes autenticar este endpoint con el `token` JWT que recibes al crear un [Registro de Aplicación](/verifik-es/resources/registros-aplicacion/crear-un-registro-aplicacion).

## Código de barras de la cédula colombiana {#colombian-cedula-barcode}

Cuando el **proyecto** de SmartEnroll (o el flujo de proyecto) tiene activo **`colombianBarcodeValidation`**, enviar **`backImage`** en una captura de **CC** colombiana inicia la lectura del código de barras PDF417 y su verificación cruzada con los datos del OCR y del registro. Los resultados aparecen en la validación de documento (por ejemplo, dentro de la extracción OCR como **`barcodeValidation`**) con los mismos veredictos que [Colombia: código de barras de la cédula](/verifik-es/validacion-identidad/colombia/cedula-codigo-barras): `confirmed`, `mismatch` o `unreadable`.

No se envía un indicador aparte en este endpoint: la configuración del proyecto decide si se ejecuta el paso del código de barras. Para usar la API directamente, fuera del registro alojado, usa `POST /v2/co/cedula/barcode` o activa **`colombianBarcodeValidation`** en [Scan Agent](/verifik-es/ocr-engines/scan-agent).

## Notas

- **Se requiere al menos una imagen**: envía `image`, `backImage` o ambas.
- **Cobro de créditos**: los créditos se cobran automáticamente de tu plan de SmartEnroll.
- **Indicador force**: usa `force: true` para reemplazar un intento anterior de validación de documento en el mismo Registro de Aplicación.

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v2/document-validations/app-registration
```

- Encabezados: `Content-Type: application/json`, `Authorization: Bearer <app_registration_token>`
- Parámetros del cuerpo: `image` (condicional), `backImage` (condicional), `force` (booleano), `barcodeReadAttempts` (1–20).
