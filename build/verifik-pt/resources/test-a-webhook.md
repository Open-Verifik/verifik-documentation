# Testar um Webhook

> Envie um payload de teste ao vivo para uma URL de webhook (opcionalmente assinado com o segredo whsec_ de um webhook existente) e inspecione latência, código HTTP e cabeçalhos.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/test-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/test`

Envia um evento de teste síncrono para a URL do seu webhook e retorna o status HTTP, latência e diagnóstico de entrega. Informe webhookId para assinar o teste com o segredo whsec_ real desse webhook e validar sua verificação HMAC de ponta a ponta.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | URL HTTPS pública que receberá a requisição POST de teste. Example: `https://your-app.example.com/webhooks/verifik`. |
| `webhookId` | `string` | No | — | ID opcional de um Webhook existente na sua conta. Quando informado, a Verifik assina o payload de teste com o segredo whsec_ ativo e inclui todos os cabeçalhos X-Verifik-*. Example: `66df272bf82f3bfab17dea9b`. |
| `type` | `string` | No | — | Tipo de evento de exemplo a sintetizar. Valores suportados: health_check (padrão), onboarding_app_registration_completed, onboarding_document_liveness_failed, document_liveness_completed, smart_batch_batch_completed, fleet_alert. |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "webhookId": "66df272bf82f3bfab17dea9b",
  "type": "onboarding_document_liveness_failed"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "success": true,
    "statusCode": 200,
    "latencyMs": 142,
    "signed": true,
    "type": "onboarding_document_liveness_failed",
    "headersSent": [
      "Content-Type",
      "User-Agent",
      "X-Verifik-Event",
      "X-Verifik-Event-Id",
      "X-Verifik-Timestamp",
      "X-Verifik-Attempt",
      "X-Verifik-Signature"
    ]
  }
}
```

#### 400 Bad Request

```json
{
  "code": "InvalidParameter",
  "message": "url must be a valid public HTTPS endpoint"
}
```

## Tipos de eventos de teste

| Valor de `type` | O que simula |
| --- | --- |
| `health_check` *(padrão)* | Ping leve verificando conectividade e validação de assinatura |
| `onboarding_app_registration_completed` | Registro SmartEnroll concluído com metadados HumanID `zelfKey` |
| `onboarding_document_liveness_failed` | Rejeição de Prova de Vida Documental etapa 2 SmartEnroll (`isLive: false`) com resumo forense |
| `document_liveness_completed` | Evento de conclusão de Prova de Vida Documental autônoma / SmartScan |
| `smart_batch_batch_completed` | Resumo de lote SmartBatch / SmartReports concluído |
| `fleet_alert` | Evento de alerta de monitoramento SmartFleet |

Referência Markdown em texto puro

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/test
```

- Parâmetros do corpo: `url` (obrigatório), `webhookId` (opcional), `type` (opcional)
