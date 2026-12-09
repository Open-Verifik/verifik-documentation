# Verificación de Licencia de Manejo Kansas

> Servicio de verificación de licencia de manejo de Kansas
> Canonical docs: https://docs.verifik.co/verifik-es/validaciones-vehiculos/licencia-de-manejo-kansas/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/kansas/driver-license`

El Servicio de Validación de Licencia de Manejo de Kansas permite a los desarrolladores validar programáticamente el estado, restricciones, endosos y designaciones de las licencias de manejo de Kansas. Al proporcionar un número válido de licencia de manejo de Kansas, los usuarios pueden obtener una respuesta que incluye detalles como e…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | Número de documento de la persona a consultar. Example: `K12345678`. |
| `dateOfBirth` | `String` | Yes | — | La fecha de nacimiento del titular de la licencia (formato: DD/MM/YYYY). Example: `29/1/1974`. |
| `firstName` | `String` | Yes | — | Nombre del titular de la licencia. Example: `MATEO`. |
| `lastName` | `String` | Yes | — | Apellido del titular de la licencia. Example: `VERIFIK`. |

### Example Query

```json
{
  "documentNumber": "K12345678",
  "dateOfBirth": "29/01/1974",
  "firstName": "MATEO",
  "lastName": "VERIFIK"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cdlStatus": "",
    "currentCredentialInformation": [
      {
        "credentialType": "Driver's License",
        "issueDate": "03/04/2020",
        "expirationDate": "01/29/2026"
      }
    ],
    "dateOfBirth": "29/1/1974",
    "dlNumber": "K02884565",
    "dlStatus": "Valid",
    "documentNumber": "K12345678",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "systemGeneratedDl": "N"
  },
  "signature": {
    "dateTime": "January 19, 2024 4:36 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1Q8UH"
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
  "message": "missing documentNumber\n. missing dateOfBirth\n. missing firstName\n. missing lastName\n"
}
```

#### 409 (Error de Formato)

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

### Características

-   **Validación Completa de Licencia**: Validar estado, restricciones, endosos y designaciones
-   **Múltiples Parámetros Requeridos**: Número de documento, fecha de nacimiento, nombre y apellido
-   **Información Detallada de Licencia**: Obtener fecha de emisión, fecha de vencimiento y tipo de credencial
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, Swift y PHP
-   **Cumplimiento Estatal**: Esencial para verificar credenciales de manejo y asegurar el cumplimiento

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Query params: `documentNumber`, `dateOfBirth`, `firstName`, `lastName`
