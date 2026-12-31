# Listar registros de aplicativo

> Obtenha todos os registros de aplicativo, com filtros e paginação opcionais
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/list-all-app-registrations/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations`

Obtenha uma lista paginada de todos os registros de aplicativo associados ao usuário autenticado. Você pode filtrar por status, projeto e outros critérios.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | Número da página (padrão: 1) |
| `limit` | `integer` | No | `10` | Número de itens por página (padrão: 10, máx.: 100) |
| `wherestatus` | `string` | No | — | Filtrar por status (STARTED, ONGOING, COMPLETED, COMPLETED_WITHOUT_KYC, FAILED, NEEDS_MANUAL_VERIFICATION, EXPIRED) |
| `whereproject` | `string` | No | — | Filtrar por ID do projeto |
| `whereprojectFlow` | `string` | No | — | Filtrar por ID do fluxo de projeto |
| `instatus` | `array` | No | — | Filtrar por vários status (["ONGOING", "COMPLETED"]) |
| `populates[]` | `array` | No | — | Inclui objetos relacionados. Disponíveis: project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person |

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

### Notas

-   **Paginação**: use os parâmetros `page` e `limit` para navegar pelos resultados. O limite padrão é de 10 itens por página, com máximo de 100.
-   **Filtragem**: combine vários parâmetros de consulta para filtrar os resultados. Exemplo: `?where_status=ONGOING&where_project=507f1f77bcf86cd799439011`
-   **Vários status**: use `in_status` como array para filtrar por vários status: `?in_status[]=ONGOING&in_status[]=COMPLETED`
-   **Metadados da resposta**: a resposta inclui `total` (contagem total), `limit`, `page` e `pages` para controle da paginação.
-   **Populates**: use `populates[]` para incluir objetos relacionados na resposta, reduzindo a necessidade de chamadas adicionais à API.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/app-registrations
```

- Parâmetros de consulta: `page`, `limit`, `wherestatus`, `whereproject`, `whereprojectFlow`, `instatus`, `populates[]`
