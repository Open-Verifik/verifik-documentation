# Atualizar política de retenção do projeto

> Configure as substituições de retenção e armazenamento de dados específicas do projeto
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/update-project-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/projects/{id}/data-retention`

Configura uma substituição de retenção de dados no nível do projeto. Depois de salva, os cadastros e validações realizados neste projeto seguirão essas configurações em vez dos padrões da conta.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único do projeto |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | — | Modo de armazenamento substituto (store, ephemeral, none) |
| `types` | `object` | No | — | Configurações detalhadas para documentImages, faceImages, ocrExtraction e documentLiveness |
| `webhookHoldHours` | `number` | No | — | Tempo de retenção para webhooks (24 a 72 horas) |
| `allowManualDelete` | `boolean` | No | — | Indica se as rotas de apagamento manual estão habilitadas para este projeto |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "mode": "ephemeral",
    "types": {
      "documentImages": {
        "mode": "ephemeral",
        "retentionHours": null
      },
      "faceImages": {
        "mode": "ephemeral",
        "retentionHours": null
      },
      "ocrExtraction": {
        "mode": "store",
        "retentionHours": null
      },
      "documentLiveness": {
        "mode": "none",
        "retentionHours": null
      }
    },
    "webhookHoldHours": 24,
    "allowManualDelete": true
  }
}
```

#### 403

```json
{
  "message": "Cannot loosen account-level compliance retention policy",
  "code": "Forbidden"
}
```

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/projects/{id}/data-retention
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
