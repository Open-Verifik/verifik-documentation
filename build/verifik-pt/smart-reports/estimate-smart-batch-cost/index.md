# Estimar custo do Smart Batch

> Pré-visualize o custo de créditos por etapa, a contagem de linhas pendentes, o saldo disponível e qualquer déficit antes de executar um lote.
> Canonical docs: https://docs.verifik.co/verifik-pt/smart-reports/estimate-smart-batch-cost/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-batches/{id}/estimate`

Este endpoint também é acessível pelo proxy do Smart-Agent em https://ai.verifik.co/v2/smart-batches/{id}/estimate usando seu próprio Authorization: Bearer  por cliente. A execução compartilhada via x402 é bloqueada com 403 Forbidden.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | ObjectId do SmartBatch a estimar. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "itemCount": 25,
    "creditsPerItem": 0.12,
    "totalCredits": 3,
    "breakdown": [
      {
        "sequence": 1,
        "featureCode": "co-cedula",
        "price": 0.04,
        "total": 1
      },
      {
        "sequence": 2,
        "featureCode": "co-procuraduria",
        "price": 0.08,
        "total": 2
      }
    ],
    "pendingRows": 25,
    "totalRows": 25,
    "availableCredits": 10.5,
    "sufficientCredits": true,
    "shortfall": 0
  }
}
```

#### 401

```json
{
  "message": "Unauthorized",
  "code": "Unauthorized"
}
```

#### 403

```json
{
  "message": "Shared x402 execution is forbidden on this endpoint",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "batch_not_found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "batch_configuration_has_no_steps",
  "code": "Conflict"
}
```

Calcule uma estimativa prévia de créditos para todas as linhas não terminais restantes em um `SmartBatch`. A resposta detalha o preço por etapa habilitada na `BatchConfiguration` do lote e compara o custo projetado com o saldo de créditos disponível na sua conta de cliente.

Chamar este endpoint não executa consultas no catálogo e consome zero créditos.

### Notas

- `itemCount` e `pendingRows` refletem apenas linhas que ainda não estão em um status terminal de linha (`completed`, `failed` ou `partial`).
- `availableCredits` combina `credits` e `extraCredits` da sua conta de cliente; quando `sufficientCredits` é `false`, `shortfall` indica os créditos adicionais necessários.
- O preço por etapa usa o snapshot de preços `ClientFeature` da sua conta de cliente quando aplicável.

### Relacionado

- [Visão geral do Smart Reports](/verifik-pt/smart-reports)
- [Guia da API Headless](/verifik-pt/smart-reports/headless-api-guide)
- [Webhooks do Smart Reports](/verifik-pt/resources/smart-reports-webhooks)
- [Executar um Smart Report](/verifik-pt/smart-reports/run-a-smart-report)
- [Iniciar um Smart Batch](/verifik-pt/smart-reports/start-a-smart-batch)
- [Obter progresso do Smart Batch](/verifik-pt/smart-reports/get-smart-batch-progress)

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/smart-batches/{id}/estimate
```

- Parâmetros de caminho: `id`
