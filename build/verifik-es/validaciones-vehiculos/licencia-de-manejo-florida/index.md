# Validación de Licencia de Manejo Florida

> Servicio de validación de licencia de manejo de Florida
> Canonical docs: https://docs.verifik.co/verifik-es/validaciones-vehiculos/licencia-de-manejo-florida/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/florida/driver-license`

Este servicio permite a los desarrolladores validar el estado, restricciones, endosos y designaciones de las licencias de manejo de Florida. Al proporcionar un número válido de licencia de manejo de Florida, el servicio responde con el estado de la licencia, fecha de vencimiento, restricciones, endosos y designaciones.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | Número de documento de la persona a consultar. Example: `B123-456-78-910-0`. |

### Example Query

```json
{
  "documentNumber": "B123-456-78-910-0"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "designations": "None on Record",
    "documentNumber": "B123-456-78-910-0",
    "endorsements": "None on Record",
    "restrictions": "None on Record",
    "status": "As of February 26, 2024, at 12:11 AM, Florida driver license number B123-456-78-910-0 is Valid. This license is a Class E with an expiration date of 12/28/2026."
  },
  "signature": {
    "dateTime": "March 12, 2024 8:15 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "XUXSL"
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (Tipo Inválido)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [DNIAR]"
}
```

### Características

-   **Validación de Estado de Licencia**: Validar el estado actual de las licencias de manejo de Florida
-   **Información Completa**: Obtener restricciones, endosos y designaciones
-   **Fecha de Vencimiento**: Recuperar información de vencimiento de la licencia
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, Swift y PHP
-   **Datos en Tiempo Real**: Acceso a información actual de la licencia desde registros oficiales

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Query params: `documentNumber`
