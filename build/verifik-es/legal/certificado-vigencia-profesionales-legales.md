# Certificado de Vigencia para Profesionales Legales

> Verificar el estado actual y vigencia de profesionales legales en Colombia
> Canonical docs: https://docs.verifik.co/verifik-es/legal/certificado-vigencia-profesionales-legales/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/certificado/vigencia`

Consulta la vigencia del certificado profesional en Colombia enviando documentType, documentNumber y quality en la query. Solo se aceptan CC o CE. El campo encalidad llega con la grafía devuelta por la API.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC o CE solamente. |
| `documentNumber` | `string` | Yes | — | Número de documento del profesional a consultar. Example: `123456789`. |
| `quality` | `string` | Yes | — | Código de calidad profesional (p. ej. ABG, JUEZPAZ, LT). |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "quality": "ABG"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "certificado": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "encalidad": "Abogado",
    "estado": "Vigente",
    "fechaCreacion": "30/05/2014",
    "fechaExpedicion": "2014/05/30",
    "idHojaDeVida": "5757153a-0e73-e123-80f1-001234b16b17",
    "motivoNoVigencia": " - ",
    "numeroTarCarLice": "123456",
    "observacionesPenaAccesoria": null
  },
  "signature": {
    "dateTime": "April 5, 2024 2:17 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CHKEH"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "Error de validación (parámetro faltante o inválido, o documentType distinto de CC/CE)."
}
```

## Características

-   **Verificación Profesional**: Verificar el estado actual de profesionales legales en Colombia
-   **Múltiples Tipos Profesionales**: Soporte para ABG (Abogado), JUEZPAZ (Juez de Paz) y LT (Técnico Legal)
-   **Seguimiento de Estado**: Verificar si el profesional está actualmente activo (Vigente) o inactivo
-   **Detalles de Certificación**: Acceder a fechas de creación y expedición de certificaciones profesionales
-   **Identificación Única**: Obtener identificador único de currículum para cada profesional
-   **Información de Licencia**: Acceder a números de licencia profesional y detalles
-   **Respuesta Estructurada**: Formato de datos organizado para fácil integración
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP, y Swift
-   **Manejo de Errores**: Respuestas de error comprensivas para varios escenarios

## Casos de Uso

- **Verificación Profesional**: Verificar credenciales y estado de profesionales legales
- **Debida Diligencia**: Verificar estado profesional durante consultas legales
- **Verificación de Cumplimiento**: Asegurar que los profesionales legales cumplan con requisitos actuales
- **Verificaciones de Antecedentes**: Verificar historial profesional y estado actual
- **Servicios Legales**: Validar profesionales antes de contratar sus servicios

### Notas

- En la API solo son válidos **`CC`** y **`CE`** como **`documentType`** (no NIT).
- Los valores habituales de **`quality`** incluyen **`ABG`**, **`JUEZPAZ`** y **`LT`**.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/rama/certificado/vigencia
```

- Query params: `documentType`, `documentNumber`, `quality`
