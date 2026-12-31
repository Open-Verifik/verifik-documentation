# Tickets de suporte

> Gerencie chamados de suporte e interações de atendimento ao cliente

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/support-tickets/
### Visão geral

Os chamados de suporte são essenciais para gerir dúvidas de clientes e suporte técnico. O sistema de chamados da Verifik ajuda você a acompanhar e resolver problemas com eficiência.

#### Principais componentes

-   **Gestão de chamados** - Crie e acompanhe chamados de suporte
-   **Sistema de threads** - Mantém o histórico das conversas
-   **Níveis de prioridade** - Classifique chamados por urgência
-   **Acompanhamento de status** - Monitore o progresso da resolução
-   **Anexos** - Permite o envio de documentos
-   **Sistema de atribuição** - Atribua chamados a agentes de suporte

### Como funcionam os tickets de suporte

Cada chamado representa uma única interação de atendimento, registrando problemas, dúvidas e solicitações do usuário. Quando alguém envia um pedido de suporte, a Verifik cria um chamado para gerir todo o processo, do envio inicial à resolução.

1. **Criação** - Clientes ou equipe criam chamados pela API
2. **Categorização** - Os chamados são classificados por tipo e prioridade
3. **Atribuição** - Os chamados podem ser atribuídos a agentes de suporte
4. **Comunicação** - As mensagens são adicionadas ao chamado como conversas
5. **Resolução** - Os tickets passam por vários status até serem resolvidos
6. **Encerramento** - Chamados resolvidos são encerrados com notas de resolução

### O que os tickets de suporte acompanham

Os chamados de suporte são sistemas completos de acompanhamento das interações de atendimento:

#### Informações do chamado

-   Título e descrição
-   Categoria e nível de prioridade
-   Status atual
-   Datas de criação e atualização
-   Agente de suporte designado

#### Processo de suporte

-   Evolução do status (open → in_progress → resolved → closed)
-   Escalonamento de prioridade
-   Designação de agente
-   Acompanhamento da resolução

#### Comunicação

-   Conversas entre cliente e suporte
-   Notas e comentários internos
-   Anexos de arquivos
-   Datas e horários das respostas

### Endpoints da API

#### Criar um chamado de suporte

**POST** `/v2/support-tickets`

Cria um novo chamado de suporte com os dados informados.

#### Consultar um chamado de suporte

**GET** `/v2/support-tickets/:id`

Obtém os detalhes de um chamado de suporte específico.

#### Listar todos os chamados de suporte

**GET** `/v2/support-tickets`

Lista todos os chamados de suporte, com filtros opcionais.

### Estrutura do objeto de ticket de suporte

Para informações detalhadas sobre o objeto Chamado de suporte e suas propriedades, veja [O objeto Chamado de suporte](/verifik-pt/resources/the-support-ticket-object).

### Casos de uso

-   **Suporte ao cliente** - Gerencie e acompanhe solicitações de atendimento
-   **Resolução de problemas** - Agilize os processos de solução
-   **Gestão de SLA** - Acompanhe tempos de resposta e métricas de resolução
-   **Comunicação** - Mantenha uma comunicação clara com os usuários
