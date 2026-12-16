# Eventos e reenvio de Webhook

> Liste, inspecione histórico de tentativas, sincronize e reenvie manualmente eventos de entrega de webhook da Plataforma Core via /v2/webhook-events.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/webhook-events/

Cada disparo de webhook da Plataforma Core cria um registro persistente `WebhookEvent` contendo status de entrega, código HTTP, latência (`latencyMs`), contador de tentativas, diagnósticos de erro e o payload enviado. Use `/v2/webhook-events` para auditar entregas, consultar cadeias de tentativas e acionar reenvios manuais.

---

## Resumo dos endpoints

| Método | Endpoint | Finalidade |
| --- | --- | --- |
| `GET` | `/v2/webhook-events` | Listar e filtrar logs de entrega de webhooks da sua conta |
| `GET` | `/v2/webhook-events/:id` | Recuperar um log específico (use `?allSameEvents=true` para incluir todas as tentativas) |
| `PUT` | `/v2/webhook-events/:id/resend` | Reenviar de forma síncrona um evento passado (funciona para ProjectFlow e eventos de produto) |
| `POST` | `/v2/webhook-events/sync` | Sincronizar / atualizar o estado de eventos pendentes |

---

## 1. Listar eventos de webhook (`GET /v2/webhook-events`)

Consulte logs filtrados por webhook, ProjectFlow, AppRegistration, tipo de evento ou resultado da entrega.

### Parâmetros de consulta

| Parâmetro | Tipo | Descrição |
| --- | --- | --- |
| `page` | `number` | Número da página (padrão `1`) |
| `perPage` | `number` | Registros por página (padrão `20`) |
| `where_webhook` | `string` | Filtrar pelo `_id` do Webhook |
| `where_projectFlow` | `string` | Filtrar pelo `_id` do ProjectFlow |
| `where_appRegistration` | `string` | Filtrar pelo `_id` da AppRegistration |
| `where_type` | `string` | `type` exato do evento (ex.: `onboarding_app_registration_completed`, `onboarding_document_liveness_failed`) |
| `where_status` | `string` | Estado na fila (`sent`, `queue`, `processing`, `received`, `failed`) |
| `where_response.status` | `string` | Resultado (`success` ou `fail`) |

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events?where_webhook=66df272bf82f3bfab17dea9b&page=1&perPage=20" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### Exemplo de registro de entrega

```json
{
  "_id": "674fa0129c114e0019b10021",
  "eventId": "evt_674fa0129c114e0019b10021",
  "webhook": "66df272bf82f3bfab17dea9b",
  "projectFlow": "66df24f4c80823e06a348019",
  "appRegistration": "674f9e2b1d8c3a001f4b9012",
  "type": "onboarding_document_liveness_failed",
  "status": "sent",
  "attempt": 1,
  "signed": true,
  "sentAt": "2026-10-30T22:25:01.104Z",
  "response": {
    "status": "success",
    "httpStatus": 200,
    "latencyMs": 118,
    "errorCode": null
  }
}
```

---

## 2. Inspecionar evento e cadeia de tentativas (`GET /v2/webhook-events/:id`)

Recupere todos os detalhes do payload de um evento específico. Informe `allSameEvents=true` para retornar todas as tentativas vinculadas à entrega inicial (`firstEvent`).

```bash
curl -X GET "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021?allSameEvents=true" \
  -H "Authorization: Bearer <your_jwt_token>"
```

---

## 3. Reenviar um evento de webhook (`PUT /v2/webhook-events/:id/resend`)

Dispara uma nova entrega síncrona imediata do evento registrado usando a URL atual e o segredo ativo do webhook. Funciona para eventos de ProjectFlow (SmartEnroll) e eventos de produto (Document Liveness, SmartFleet, SmartBatch, SmartSign).

```bash
curl -X PUT "https://api.verifik.co/v2/webhook-events/674fa0129c114e0019b10021/resend" \
  -H "Authorization: Bearer <your_jwt_token>"
```

A tentativa reenviada mantém o mesmo `X-Verifik-Event-Id`, incrementa `X-Verifik-Attempt` e gera novos `X-Verifik-Timestamp` e `X-Verifik-Signature`.

---

## 4. Sincronizar eventos de webhook (`POST /v2/webhook-events/sync`)

Aciona a sincronização dos estados de entrega pendentes de eventos de webhook no seu workspace.

```bash
curl -X POST "https://api.verifik.co/v2/webhook-events/sync" \
  -H "Authorization: Bearer <your_jwt_token>" \
  -H "Content-Type: application/json"
```

---

## Recursos relacionados

- [Visão geral dos Webhooks](/verifik-pt/resources/webhooks)
- [Testar um Webhook](/verifik-pt/resources/test-a-webhook)
- [Rotacionar segredo do Webhook](/verifik-pt/resources/rotate-webhook-secret)
- [Eventos suportados](/verifik-pt/resources/supported-events)
