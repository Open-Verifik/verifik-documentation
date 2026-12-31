# Criar um Webhook

> Crie um novo webhook para receber notificações assinadas da Verifik.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks`

Esta API permite criar um novo webhook em sua conta. Você pode associá-lo a ProjectFlows nesta etapa ou ao atualizar o webhook.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | URL HTTPS de destino para onde a Verifik enviará os eventos via POST. Example: `https://your-app.example.com/webhooks/verifik`. |
| `name` | `string` | Yes | — | Nome do webhook para identificá-lo facilmente. Example: `KYC Onboarding Events`. |
| `isActive` | `boolean` | Yes | — | Booleano que ativa ou desativa o webhook sempre que necessário. Example: `true`. |
| `description` | `string` | No | — | Descrição para documentar quais eventos serão recebidos neste endpoint. Example: `Receives signed KYC verification completion events`. |
| `link` | `array` | No | — | Array de IDs de ProjectFlow para vincular imediatamente a este webhook (sincroniza integrations.webhook e webhook legado). Example: `["66df24f4c80823e06a348019"]`. |
| `events` | `array` | No | — | Filtro opcional de assinatura de eventos. Array vazio [] assina todos os eventos. Suporta nomes exatos ou curingas por prefixo (ex.: onboarding_*, document_liveness_*). Example: `["onboarding_*", "document_liveness_*"]`. |
| `notification` | `object` | No | — | Configuração de alertas por e-mail ({ email, success, fail }). Padrão { success: false, fail: true }. Example: `{"email":"alerts@example.com","success":false,"fail":true}`. |
| `timeoutMs` | `number` | No | — | Timeout de entrega em milissegundos (limitado entre 2000 e 15000, padrão 10000). |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "name": "KYC Onboarding Events",
  "isActive": true,
  "description": "Recebe eventos assinados de conclusão da verificação KYC",
  "link": [
    "66df24f4c80823e06a348019"
  ],
  "events": [
    "onboarding_*",
    "document_liveness_*"
  ],
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  },
  "timeoutMs": 10000
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "client": "613375a1eab2fe08527f81e2",
    "projectFlow": [
      "66df24f4c80823e06a348019"
    ],
    "events": [
      "onboarding_*",
      "document_liveness_*"
    ],
    "isActive": true,
    "name": "KYC Onboarding Events",
    "url": "https://your-app.example.com/webhooks/verifik",
    "timeoutMs": 10000,
    "signingSecret": "whsec_4f8e2a1b9c3d7e6f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d",
    "signingSecretPreview": "whsec_••••4c5d",
    "notification": {
      "email": "alerts@example.com",
      "success": false,
      "fail": true,
      "_id": "66df272bf82f3bfab17dea9a"
    },
    "_id": "66df272bf82f3bfab17dea9b",
    "updatedAt": "2026-10-30T16:49:47.373Z",
    "createdAt": "2026-10-30T16:49:47.373Z",
    "__v": 0
  }
}
```

#### 400 Bad Request

```json
{
  "code": "MissingParameter",
  "message": "missing url\n"
}
```

:::important Armazene seu `signingSecret` de exibição única
O `signingSecret` em texto claro (`whsec_...`) é retornado **apenas uma vez** na resposta de `POST /v2/webhooks`. Armazene-o imediatamente no seu cofre de segredos ou variáveis de ambiente. Requisições `GET` subsequentes retornam apenas `signingSecretPreview`. Se perder o segredo, chame [Rotacionar segredo do Webhook](/verifik-pt/resources/rotate-webhook-secret).

Referência Markdown em texto puro

### Endpoint

```
POST https://api.verifik.co/v2/webhooks
```

- Parâmetros do corpo: `url`, `name`, `isActive`, `description`, `link`, `events`, `notification`, `timeoutMs`
