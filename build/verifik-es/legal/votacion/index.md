# Votación

> Recuperar información de votación para ciudadanos colombianos desde la Registraduría Nacional del Estado Civil
> Canonical docs: https://docs.verifik.co/verifik-es/legal/votacion/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/votacion`

El servicio de Información de Votación permite recuperar detalles de votación de la "Registraduría Nacional del Estado Civil" para ciudadanos colombianos. Al proporcionar el número de documento del ciudadano, puedes acceder a información como su dirección, departamento, municipio, mesa de votación y puesto de votación.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de documento de la persona a consultar, sin espacios ni puntos. Example: `123456789`. |

### Example Query

```json
{
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "documentNumber": "123456789",
    "firstName": "María",
    "lastName": "González",
    "fullName": "María González",
    "address": "Calle 123 #45-67",
    "department": "Cundinamarca",
    "municipality": "Bogotá D.C.",
    "pollingTable": "123",
    "votingStation": "Colegio San José",
    "votingStationAddress": "Carrera 7 #32-16",
    "status": "active"
  }
}
```

#### 404

```json
{
  "success": false,
  "error": "Votante no encontrado",
  "code": "VOTER_NOT_FOUND"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

## Recuperar Información de Votación para Ciudadanos Colombianos

### Features

-   **Verificación de Registro de Votantes**: Confirmar el estado de registro de votantes
-   **Información de Ubicación**: Detalles sobre mesa y puesto de votación
-   **Datos Demográficos**: Información sobre departamento y municipio
-   **Respuesta Estructurada**: Formato de datos organizado para fácil integración
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, PHP y Swift
-   **Manejo de Errores**: Respuestas de error comprensivas para varios escenarios

## Casos de Uso

- **Verificación de Registro de Votantes**: Confirmar el estado de registro de votantes
- **Soporte del Día de Elecciones**: Ayudar a los votantes a encontrar sus ubicaciones de votación
- **Análisis Demográfico**: Analizar la distribución de votantes y demografía
- **Monitoreo Electoral**: Rastrear la participación de votantes y registro
- **Compromiso Cívico**: Apoyar procesos democráticos y educación de votantes

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/votacion
```

- Query params: `documentNumber`
