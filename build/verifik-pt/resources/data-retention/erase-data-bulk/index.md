# Excluir dados em massa

> Acione o apagamento assíncrono em massa de mídias e registros de KYC armazenados nos projetos
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/erase-data-bulk/

### Endpoint

**POST** `https://api.verifik.co/v2/data-retention/erase`

Inicia uma operação assíncrona de apagamento em massa. Exclui permanentemente as chaves armazenadas no DigitalOcean Spaces sob o prefixo de destino e remove os campos de dados pessoais no MongoDB.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scope` | `string` | Yes | — | Escopo de destino: "project" ou "client" Example: `<scope>`. |
| `projectId` | `string` | Conditional | — | Obrigatório quando scope é "project" |
| `before` | `string (ISO 8601)` | No | — | Data e hora limite opcional. Apaga os dados criados antes dessa data. |
| `types` | `array` | No | — | Filtro opcional por tipos de mídia específicos (ex.: ["documentImages", "faceImages"]) |

### Example Request Body

```json
{
  "scope": "<scope>"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "jobId": "erase_6add0c680b29eb28766c82ce",
    "status": "QUEUED",
    "scope": "project",
    "projectId": "6266193db77ccc8111730c90",
    "estimatedRecords": 1420
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/data-retention/erase
```

- Parâmetros do corpo: `scope`, `projectId`, `before`, `types`
