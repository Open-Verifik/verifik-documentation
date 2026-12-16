# Rotacionar segredo do Webhook

> Rotacione o segredo de assinatura HMAC-SHA256 de um webhook com janela de carência de dupla assinatura de 24 horas para rotação sem downtime.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/rotate-webhook-secret/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/{id}/rotate-secret`

Gera um novo segredo de assinatura HMAC-SHA256 whsec_ para um webhook e move o segredo anterior para uma carência de 24 horas. Durante esse período, a Verifik envia duas assinaturas v1 em X-Verifik-Signature para atualização sem interrupções.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único (_id) do webhook cujo segredo será rotacionado. Example: `66df272bf82f3bfab17dea9b`. |

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df272bf82f3bfab17dea9b",
    "signingSecret": "whsec_9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f",
    "signingSecretPreview": "whsec_••••7e6f",
    "previousSigningSecretExpiresAt": "2026-10-31T22:25:00.000Z"
  }
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "webhook_not_found"
}
```

## Rotação com dupla assinatura sem downtime

1. Chame `POST /v2/webhooks/:id/rotate-secret` e armazene com segurança o `signingSecret` (`whsec_...`) exibido uma única vez. Ele não poderá ser recuperado novamente após esta resposta.
2. Nas **24 horas** seguintes (até `previousSigningSecretExpiresAt`), cada entrega traz ambas as assinaturas em `X-Verifik-Signature`:
   ```text
   X-Verifik-Signature: t=1761863100,v1=<new_secret_hmac>,v1=<previous_secret_hmac>
   ```
3. Publique o novo segredo no seu servidor receptor. Como verificadores padrão validam **todas** as entradas `v1=` do cabeçalho, o tráfego continua validando sem falhas antes e após o deploy.
4. Webhooks legados sem assinatura criados antes da introdução do HMAC também podem chamar este endpoint para ativar entregas assinadas imediatamente.

Referência Markdown em texto puro

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/{id}/rotate-secret
```

- Parâmetros de caminho: `id` (obrigatório)
