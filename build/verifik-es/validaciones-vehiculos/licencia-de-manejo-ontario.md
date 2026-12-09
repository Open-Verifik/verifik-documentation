# Licencia de Manejo Ontario

> Servicio de verificación de licencia de manejo de Ontario
> Canonical docs: https://docs.verifik.co/verifik-es/validaciones-vehiculos/licencia-de-manejo-ontario/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/ontario/driver-license`

El servicio de Licencia de Manejo de Ontario le permite obtener rápidamente información esencial sobre una licencia de manejo emitida en la provincia de Ontario, Canadá. Al proporcionar el número de documento, puede acceder a detalles como el estado de la licencia y el número de verificación asociado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `String` | Yes | — | Licencia de manejo a consultar, todos los datos deben ingresarse exactamente como aparecen en este documento. Example: `S123456789123456`. |

### Example Query

```json
{
  "documentNumber": "S123456789123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentNumber": "S123456789123456",
    "licenceStatus": "Valid",
    "verificationNumber": "123V5"
  },
  "signature": {
    "dateTime": "March 12, 2024 3:47 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "8X9FD"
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
  "message": "missing documentNumber\n"
}
```

### Características

-   **Verificación de Estado de Licencia**: Obtener rápidamente información esencial sobre las licencias de manejo de Ontario
-   **Parámetro Simple**: Solo requiere número de documento para verificación
-   **Número de Verificación**: Obtener el número de verificación asociado para validación adicional
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, Swift y PHP
-   **Cumplimiento Regulatorio**: Perfecto para fines de identificación y regulatorios

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

- Query params: `documentNumber`
