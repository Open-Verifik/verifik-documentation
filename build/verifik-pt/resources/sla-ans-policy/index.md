# Acordo de nível de serviço (SLA / ANS)

> Metas oficiais de tempo de resposta e resolução, horário comercial e políticas de chamados abertos pela equipe.

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/sla-ans-policy/
### Visão geral

A Verifik oferece acordos de nível de serviço (SLA / *Acuerdos de Nivel de Servicio - ANS*) claros e garantidos para assistência técnica, dúvidas de cobrança e gestão de incidentes de produção. Cada chamado criado na nossa plataforma de suporte é acompanhado por um mecanismo de conformidade automatizado que mede o tempo da primeira resposta e o tempo total de resolução.

---

### Níveis de prioridade e compromissos de serviço

As solicitações de suporte são classificadas em três níveis oficiais de prioridade:

| Prioridade | Meta de primeira resposta | Meta de resolução | Janela de cobertura |
| :--- | :--- | :--- | :--- |
| **Crítica (`critical`)** | **< 1 hora** | **< 24 horas** | **24/7 contínuo (plantão)** |
| **Alta (`high`)** | **< 4 horas úteis** | **< 2 dias úteis (18h)** | **Horário comercial** |
| **Normal / baixa (`low`)** | **< 8 horas úteis** | **< 5 dias úteis (45h)** | **Horário comercial** |

> [!NOTE]
> > Clientes Enterprise com contrato de **Premium Support** têm contagem contínua 24/7 (`slaContinuous: true`) em todos os níveis de prioridade.

---

### Horário comercial e feriados observados

Para chamados de prioridade **alta** e **normal / baixa**, o SLA é contado durante o horário oficial de suporte:

- **Horário comercial:** segunda a sexta-feira, das **08:00 às 17:00** (America/Bogota, UTC-5).
- **Envio fora do horário:** chamados enviados após as 17:00 ou nos fins de semana iniciam a contagem do SLA às **08:00 America/Bogota do próximo dia útil**.
- **Feriados reconhecidos:** a contagem é pausada automaticamente nos feriados bancários federais e nacionais da **Colômbia**, dos **Estados Unidos** e do **Canadá**.

---

### Política de tickets de saída abertos pela equipe

Para melhorar a comunicação, a equipe da Verifik e assistentes automatizados (como a Pam AI) às vezes abrem chamados proativos diretamente nas contas dos clientes. Exemplos comuns:
- Mensagens de boas-vindas a novos espaços de trabalho (ex.: *Bienvenida a Verifik*).
- Revisões proativas da documentação de KYC e verificação.
- Avisos de manutenção programada e segurança da plataforma.
- Anúncios de recursos e recomendações de otimização.

#### Como o SLA se aplica a chamados abertos pela equipe:
1. **O relógio permanece inativo (`slaAnchorAt: null`):**
   Como esses chamados são contatos proativos, sem solicitação pendente do cliente, o ANS **não** é contado na criação. Os prazos (`firstResponseDueAt`, `resolutionDueAt`) permanecem `null`, e o chamado nunca é marcado como violado.
2. **O relógio começa com a resposta do cliente:**
   Se o cliente responder com uma pergunta ou solicitação, o ANS começa a contar imediatamente, no horário da mensagem do cliente (`slaAnchorAt = clientReply.createdAt`).
3. **Contabilização das respostas:**
   A mensagem inicial da equipe não consome o prazo de resposta; a resposta seguinte da equipe da Verifik é medida como a primeira resposta oficial.

---

### Monitoramento e status pela API

Ao consultar chamados com `GET /v2/support-tickets/{id}`, estes campos de metadados de SLA estão disponíveis:

- **`slaAnchorAt`**: data e hora exatas em que o SLA começou a contar.
- **`firstResponseDueAt`**: prazo para a primeira resposta da equipe.
- **`resolutionDueAt`**: prazo para resolver o chamado.
- **`firstRespondedAt`**: data e hora da primeira resposta válida da equipe.
- **`slaBreached`**: indicador booleano (`true` ou `false`) que mostra se algum prazo foi ultrapassado.
