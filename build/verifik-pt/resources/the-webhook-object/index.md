# O objeto Webhook

> O objeto Webhook representa configurações de webhook para receber notificações da Verifik.

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-webhook-object/
### Visão geral

O objeto Webhook representa as configurações utilizadas pela Verifik para enviar notificações de eventos ao seu backend.

### Atributos

#### `client`

**Tipo:** string (ID de referência)
**Obrigatório:** Sim

Referência ao cliente associado ao webhook. Campo obrigatório que vincula o webhook a um cliente específico.

#### `projectFlow`

**Tipo:** Array de string (ID de referência)
**Obrigatório:** Não

Lista de referências a objetos `ProjectFlow`. Por padrão é um array vazio. Vincular ou desvincular um ProjectFlow atualiza tanto `projectFlow.integrations.webhook` quanto o campo legado `projectFlow.webhook`.

#### `batchConfigurations`

**Tipo:** Array de string (ID de referência)
**Obrigatório:** Não

Lista de referências às configurações de lote SmartBatch / SmartReports associadas a este webhook.

#### `events`

**Tipo:** Array de string
**Obrigatório:** Não

Lista opcional de tipos de eventos para assinar. Um array vazio `[]` (ou `["*"]`) assina todos os eventos dos ProjectFlows e produtos vinculados. Aceita nomes exatos (ex.: `onboarding_app_registration_completed`, `document_liveness_failed`) e curingas por prefixo (ex.: `onboarding_*`, `document_liveness_*`, `fleet_*`, `smart_batch_*`).

#### `signingSecretPreview`

**Tipo:** String | null
**Obrigatório:** Não (somente leitura)

Pré-visualização mascarada do segredo de assinatura HMAC-SHA256 ativo do webhook (ex.: `whsec_••••7e6f`). O `signingSecret` completo é retornado **apenas uma vez** na criação via `POST /v2/webhooks` ou na rotação via `POST /v2/webhooks/:id/rotate-secret`, e é armazenado criptografado em repouso.

#### `timeoutMs`

**Tipo:** Number
**Obrigatório:** Não

Timeout HTTP por requisição em milissegundos. Padrão `10000` (intervalo permitido `2000`–`15000`).

#### `statistics`

**Tipo:** Object
**Obrigatório:** Não

Armazena dados estatísticos relacionados ao webhook. Por padrão é `{}`.

#### `isActive`

**Tipo:** Boolean
**Obrigatório:** Sim

Indica se o webhook está ativo (`true` ou `false`).

#### `name`

**Tipo:** String
**Obrigatório:** Sim

Nome legível do webhook para fácil identificação.

#### `url`

**Tipo:** String
**Obrigatório:** Sim

URL HTTPS de destino para onde o webhook enviará as notificações.

#### `description`

**Tipo:** String
**Obrigatório:** Não

Breve descrição opcional detalhando a finalidade do webhook.

#### `notification`

**Tipo:** Object
**Obrigatório:** Não

Contém configurações de notificação por e-mail para o webhook. Subcampos opcionais:

* **email** - `String` - Opcional - Endereço de e-mail para envio de alertas.
* **success** - `Boolean` - Opcional - Enviar alertas em eventos bem-sucedidos. Padrão `false`.
* **fail** - `Boolean` - Opcional - Enviar alertas em eventos com falha. Padrão `true`.

### Exemplo de objeto

```json
{
  "_id": "66df272bf82f3bfab17dea9b",
  "client": "613a4b978482f60fd31bd7b7",
  "projectFlow": ["613a4b978482f60fd31bd7b8", "613a4b978482f60fd31bd7b9"],
  "batchConfigurations": [],
  "events": ["onboarding_*", "document_liveness_*"],
  "signingSecretPreview": "whsec_••••7e6f",
  "timeoutMs": 10000,
  "statistics": {},
  "isActive": true,
  "name": "KYC & Document Liveness Webhook",
  "url": "https://api.example.com/webhooks/verifik",
  "description": "Receives signed SmartEnroll and Document Liveness callbacks.",
  "notification": {
    "email": "alerts@example.com",
    "success": false,
    "fail": true
  }
}
```

### Recursos

- **Associação ao cliente**: vincula webhooks a clientes específicos
- **Integração com ProjectFlow**: conecta webhooks a múltiplos fluxos de projeto
- **Assinatura HMAC e filtros**: segredo `whsec_`, filtro `events` e `timeoutMs` configurável
- **Configurações de notificação**: alertas por e-mail para falhas ou sucessos
- **Acompanhamento estatístico**: monitora desempenho e uso do webhook
