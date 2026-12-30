# Atualizar política de retenção da conta

> Configure os modos padrão de retenção e armazenamento de dados em toda a sua conta Verifik
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/data-retention/update-client-retention-policy/

### Endpoint

**PUT** `https://api.verifik.co/v2/client-settings/data`

Atualiza a política de retenção de dados de toda a conta em ClientSettings.data. Todos os projetos e fluxos de projeto herdam essas configurações, a menos que sejam substituídas explicitamente.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `mode` | `string` | No | `storage` | Modo de armazenamento padrão (store, ephemeral, none) |
| `types` | `object` | No | — | Configurações detalhadas para documentImages, faceImages, ocrExtraction e documentLiveness |
| `webhookHoldHours` | `number` | No | — | Tempo de retenção para webhooks (24 a 72 horas) |
| `allowManualDelete` | `boolean` | No | — | Indica se as rotas de apagamento manual estão habilitadas |

### Sample Responses

#### 200

```json
{
  "data": {
    "mode": "store",
    "types": {
      "documentImages": {
        "mode": "store",
        "retentionHours": 720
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

#### 400

```json
{
  "message": "Invalid webhook hold: must be between 24 and 72 hours",
  "code": "BadRequest"
}
```

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/client-settings/data
```

- Parâmetros do corpo: `mode`, `types`, `webhookHoldHours`, `allowManualDelete`
