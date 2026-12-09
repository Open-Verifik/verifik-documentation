# Ejemplo - Tarjeta de Propiedad

> Ejemplo de escaneo de tarjeta de propiedad usando Scan Studio
> Canonical docs: https://docs.verifik.co/verifik-es/scan-docs-apis/scan-studio/example-tarjeta-de-propiedad/

### Endpoint

**POST** `https://api.verifik.co/v3/ocr/scan-studio`

Ejemplo de escaneo de tarjeta de propiedad usando Scan Studio

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Imagen en formato Base64 o URL Example: `<base64-image>`. |
| `documentType` | `string` | Yes | — | Tipo de documento (para tarjeta de propiedad, consulta tipos soportados) Example: `CC`. |

### Example Request Body

```json
{
  "image": "<base64-image>",
  "documentType": "CC"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "John",
    "lastName": "Doe"
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
    "message": "Certified by Verifik.co"
  }
}
```

Este ejemplo muestra cómo escanear una tarjeta de propiedad usando Scan Studio.

## Recursos

- [Scan Studio - Documentación Completa](/verifik-es/ocr-engines/escaneo-estudio)
- [Documentos Permitidos](/verifik-es/apis-de-escaneo-de-documnetos/scan-studio/documentos-permitidos)

Referencia Markdown en texto plano

### Endpoint

```
POST https://api.verifik.co/v3/ocr/scan-studio
```

- Body params: `image`, `documentType`
