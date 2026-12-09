# Listar Registros de Aplicación

> Recupera todos los registros de aplicación con filtrado opcional y paginación
> Canonical docs: https://docs.verifik.co/verifik-es/resources/registros-aplicacion/listar-todos-los-registros-aplicacion/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations`

Recupera una lista paginada de todos los registros de aplicación asociados con el usuario autenticado. Puedes filtrar por estado, proyecto y otros criterios.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | Número de página (por defecto: 1) |
| `limit` | `integer` | No | `10` | Número de elementos por página (por defecto: 10, máximo: 100) |
| `wherestatus` | `string` | No | — | Filtrar por estado (STARTED, ONGOING, COMPLETED, COMPLETED_WITHOUT_KYC, FAILED, NEEDS_MANUAL_VERIFICATION, EXPIRED) |
| `whereproject` | `string` | No | — | Filtrar por ID de proyecto |
| `whereprojectFlow` | `string` | No | — | Filtrar por ID de flujo de proyecto |
| `instatus` | `array` | No | — | Filtrar por múltiples estados (["ONGOING", "COMPLETED"]) |
| `populates[]` | `array` | No | — | Poblar objetos relacionados. Disponibles: project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "where_status": "ONGOING"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "ONGOING",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "Invalid parameter: limit must be between 1 and 100",
  "code": "MissingParameter"
}
```

### Notes

-   **Paginación**: Usa los parámetros `page` y `limit` para navegar por los resultados. El límite por defecto es 10 elementos por página, el máximo es 100.
-   **Filtrado**: Combina múltiples parámetros de consulta para filtrar resultados. Ejemplo: `?where_status=ONGOING&where_project=507f1f77bcf86cd799439011`
-   **Múltiples Estados**: Usa `in_status` como un array para filtrar por múltiples estados: `?in_status[]=ONGOING&in_status[]=COMPLETED`
-   **Metadatos de Respuesta**: La respuesta incluye `total` (conteo total), `limit`, `page`, y `pages` para control de paginación.
-   **Populates**: Usa `populates[]` para incluir objetos relacionados en la respuesta, reduciendo la necesidad de llamadas API adicionales.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/app-registrations
```

- Query params: `page`, `limit`, `wherestatus`, `whereproject`, `whereprojectFlow`, `instatus`, `populates[]`
