# O objeto Chamado de suporte

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/the-support-ticket-object/
### Visão geral

O objeto Chamado de suporte representa os chamados e suas conversas para atendimento ao cliente e acompanhamento de problemas. Ele contém todas as informações necessárias para gerir e acompanhar as solicitações.

### Atributos

#### `title`

**Tipo:** String
**Obrigatório:** Sim

Título ou assunto do chamado de suporte.

#### `description`

**Tipo:** String
**Obrigatório:** Sim

Descrição detalhada do problema ou da solicitação.

#### `status`

**Tipo:** String
**Obrigatório:** Sim

Status atual do chamado. Pode ser:

* `open` - O chamado está aberto e aguarda resposta
* `pending` - O chamado aguarda uma ação
* `in_progress` - O chamado está em atendimento
* `resolved` - O ticket foi resolvido
* `closed` - O chamado está encerrado

#### `priority`

**Tipo:** String
**Obrigatório:** Sim

Nível de prioridade do chamado. Pode ser:

* `low` - Prioridade baixa
* `medium` - Prioridade média
* `high` - Prioridade alta
* `urgent` - Prioridade urgente

#### `category`

**Tipo:** String
**Obrigatório:** Sim

Categoria do chamado. Pode ser:

* `technical` - Problemas técnicos
* `billing` - Problemas de cobrança e pagamento
* `account` - Problemas relacionados à conta
* `feature_request` - Solicitações de recursos
* `general` - Dúvidas gerais

#### `client`

**Tipo:** string (id de referência)
**Obrigatório:** Sim

Referência ao cliente que criou o chamado.

#### `assignedTo`

**Tipo:** string (id de referência)
**Obrigatório:** Não

Referência ao agente de suporte responsável pelo chamado.

#### `threads`

**Tipo:** Array
**Obrigatório:** Não

Array de conversas do chamado:

* `author` - Autor da mensagem
* `message` - Conteúdo da mensagem
* `timestamp` - Quando a mensagem foi enviada
* `type` - Tipo de mensagem (user, agent, system)

#### `attachments`

**Tipo:** Array
**Obrigatório:** Não

Array de anexos:

* `filename` - Nome do arquivo
* `url` - URL para acessar o arquivo
* `size` - Tamanho do arquivo em bytes
* `type` - Tipo de arquivo / tipo MIME

#### `tags`

**Tipo:** Array
**Obrigatório:** Não

Array de tags para categorizar e filtrar chamados.

#### `resolution`

**Tipo:** String
**Obrigatório:** Não

Detalhes da resolução quando o chamado é resolvido.

#### `createdAt`

**Tipo:** Date
**Obrigatório:** Sim

Data e hora de criação do chamado.

#### `updatedAt`

**Tipo:** Date
**Obrigatório:** Sim

Data e hora da última atualização do chamado.

#### `resolvedAt`

**Tipo:** Date
**Obrigatório:** Não

Data e hora em que o chamado foi resolvido.

#### `slaAnchorAt`

**Tipo:** Date
**Obrigatório:** Não

Data e hora em que o acordo de nível de serviço (ANS / SLA) começa a contar. Em chamados abertos pelo cliente, o padrão é `createdAt`. Em chamados abertos pela equipe (mensagens da Verifik ou da Pam AI), permanece `null` até a primeira resposta do cliente.

#### `firstResponseDueAt`

**Tipo:** Date
**Obrigatório:** Não

Prazo-alvo para a primeira resposta da equipe. Calculado conforme a prioridade do chamado e o horário comercial (ou contagem contínua para chamados críticos).

#### `resolutionDueAt`

**Tipo:** Date
**Obrigatório:** Não

Prazo-alvo para a resolução do chamado.

#### `firstRespondedAt`

**Tipo:** Date
**Obrigatório:** Não

Data e hora em que a primeira resposta válida da equipe foi enviada ao cliente.

#### `slaBreached`

**Tipo:** Boolean
**Obrigatório:** Não
**Padrão:** `false`

Indica se o prazo da primeira resposta ou o da resolução foi perdido.

#### `slaContinuous`

**Tipo:** Boolean
**Obrigatório:** Não
**Padrão:** `false`

Indica se o SLA conta continuamente 24/7 (ex.: prioridade crítica ou contratos Enterprise Premium Support) em vez de pausar fora do horário comercial.

### Objeto de exemplo

```json
{
  "_id": "671e549f2b84260012e84c91",
  "number": 1678,
  "title": "API Integration Issue",
  "subject": "401 Unauthorized on Biometrics",
  "status": "pending",
  "priority": "high",
  "category": "technical",
  "client": "62e92c64b1f63b9e8fc92c64",
  "assignee": "6abf38677f9941c247005c81",
  "source": "client",
  "threads": [
    {
      "client": "62e92c64b1f63b9e8fc92c64",
      "message": "We are getting 401 errors when calling the biometric validation endpoint.",
      "createdAt": "2026-10-27T14:30:00.000Z",
      "updatedAt": "2026-10-27T14:30:00.000Z"
    }
  ],
  "slaAnchorAt": "2026-10-27T14:30:00.000Z",
  "firstResponseDueAt": "2026-10-27T18:30:00.000Z",
  "resolutionDueAt": "2026-10-29T17:00:00.000Z",
  "firstRespondedAt": null,
  "slaBreached": false,
  "slaContinuous": false,
  "createdAt": "2026-10-27T14:30:00.000Z",
  "updatedAt": "2026-10-27T14:30:00.000Z",
  "resolvedAt": null
}
```
