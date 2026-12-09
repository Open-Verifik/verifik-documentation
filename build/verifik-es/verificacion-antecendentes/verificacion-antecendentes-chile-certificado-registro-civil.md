# Chile - Verificación de Certificado del Registro Civil

> Verifica un certificado del Registro Civil de Chile (SRCEI) usando folio y código verificador. Devuelve metadatos del PDF y detalles de registros de condenas cuando están disponibles.
> Canonical docs: https://docs.verifik.co/verifik-es/verificacion-antecendentes/verificacion-antecendentes-chile-certificado-registro-civil/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/registro-civil/certificado`

Verifica un certificado del Registro Civil (SRCEI) de Chile usando el folio y el código verificador (Código Verificador) impresos en el documento. Devuelve datos de identidad, registros de condenas y el PDF del certificado en base64 cuando la verificación es exitosa.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `folio` | `string` | Yes | — | Folio del certificado (10–15 caracteres). Ejemplo: 50070080804. |
| `verificationCode` | `string` | Yes | — | Código verificador del certificado. Ejemplo: 2aacbb9a636a. |

### Example Query

```json
{
  "folio": "50070080804",
  "verificationCode": "2aacbb9a636a"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "response": "Certificado verificado correctamente",
    "urlPDF": "https://www.registrocivil.cl/OficinaInternet/verificacion/sandbox-50070080804.pdf",
    "pdfBase64": "JVBERi0xLjMKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cv...",
    "verificationCode": "2aacbb9a636a",
    "folio": "50070080804",
    "details": {
      "name": "JUAN CARLOS PEREZ GONZALEZ",
      "run": "12.345.678-9",
      "dateOfBirth": "15/08/1985",
      "registers": [
        {
          "register": "Registro General de Condenas",
          "run": "12.345.678-9",
          "fines": "No registra anotaciones"
        },
        {
          "register": "Registro Especial de Condenas por Actos de Violencia Intrafamiliar",
          "run": "12.345.678-9",
          "fines": "No registra anotaciones"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Parámetros faltantes)

```json
{
  "code": "MissingParameter",
  "message": "missing folio\n. missing verificationCode\n"
}
```

## Referencia de API

### Notas

- `folio` debe tener entre **10 y 15** caracteres.
- Timeouts del Registro Civil pueden devolver **409** `timeout_data_source`.
- En **modo sandbox**, usa `folio=50070080804` y `verificationCode=2aacbb9a636a` para una respuesta de ejemplo estable; `folio=9004040100001` devuelve **404**.
- Este es el endpoint del **Certificado de Antecedentes** en el onboarding de conductores. Consulta [Chile - Certificado de Antecedentes](/verifik-es/verificacion-antecendentes/verificacion-antecendentes-chile-antecedentes) y [Chile - Vehículo en el registro de transporte (D80)](/verifik-es/verificacion-antecendentes/verificacion-antecendentes-chile-d80).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

- Query params: `folio`, `verificationCode`
