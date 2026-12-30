# Créditos

> Canonical docs: https://docs.verifik.co/verifik-pt/resources/credits/
### Visão geral

Os créditos são a moeda universal para acessar e consumir nosso conjunto de serviços, incluindo SmartCheck, SmartAccess, SmartEnroll e outros. Eles simplificam a cobrança e o acompanhamento do uso ao consolidar todas as interações, seja por API ou por soluções no-code, em uma única conta fácil de gerenciar. O sistema foi projetado para oferecer flexibilidade e escalabilidade aos clientes, permitindo que tanto a equipe quanto os sistemas integrados usem os serviços da Verifik sem complicações.

### Por que usamos créditos

Os créditos são a base do modelo de consumo de serviços da Verifik. Veja por quê:

* **Acesso unificado:** os créditos permitem que os clientes acessem todos os serviços da Verifik, como SmartCheck (verificação), SmartAccess (acesso seguro) e SmartEnroll (automação de cadastro), em uma única conta. Isso elimina a necessidade de cobrança ou acompanhamento separados por serviço.
* **Colaboração em equipe:** os clientes podem adicionar funcionários à conta, e todos os membros da equipe podem usar créditos em suas tarefas, seja por chamadas de API ou por soluções no-code prontas.
* **Flexibilidade via API:** a maioria das interações com a Verifik ocorre por meio das nossas APIs, e os créditos são debitados conforme o uso (por exemplo, requisições de API). Isso garante um modelo de pagamento conforme o uso que acompanha suas necessidades.
* **Simplicidade no-code:** para clientes que preferem soluções prontas para usar, nossas ferramentas no-code funcionam com o mesmo sistema de créditos, permitindo que usuários não técnicos aproveitem os recursos da Verifik sem desenvolvimento personalizado.
* **Transparência e controle:** os créditos oferecem uma forma clara de monitorar o uso, gerenciar orçamentos e acompanhar o consumo de serviços ao longo do tempo.

### Endpoints da API

#### Listar todos os registros de crédito
```http
GET https://api.verifik.co/v2/credits
```

#### Obter um registro de crédito
```http
GET https://api.verifik.co/v2/credits/{creditId}
```

### Estrutura do objeto de crédito

```json
{
  "id": "credit_123456789",
  "amount": 1000,
  "used": 250,
  "remaining": 750,
  "expiresAt": "2024-12-31T23:59:59Z",
  "service": "smartcheck",
  "description": "SmartCheck verification credits",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### Tipos de crédito

- **Créditos SmartCheck**: para verificação de identidade e de documentos
- **Créditos SmartAccess**: para acesso seguro e autenticação
- **Créditos SmartEnroll**: para cadastro e onboarding de usuários
- **Créditos de API**: para uso direto da API
- **Créditos biométricos**: para serviços de verificação biométrica

### Gestão de créditos

#### Compra de créditos
Os créditos podem ser comprados no painel da Verifik ou por integração de API com o seu sistema de cobrança.

#### Acompanhamento de uso
Todo o uso de créditos é registrado em tempo real e pode ser monitorado por meio de:
- Análises no painel
- Endpoints da API
- Notificações por webhook

#### Expiração
Os créditos têm data de validade para garantir o uso ativo e evitar o acúmulo de créditos não utilizados.

### Casos de uso

- **Pagamento conforme o uso**: ajuste seu consumo às necessidades reais
- **Gestão de equipe**: compartilhe créditos entre os membros da equipe
- **Controle de orçamento**: defina limites e monitore os gastos
- **Integração de serviços**: use os créditos em todos os serviços da Verifik
- **Transparência**: visibilidade clara do consumo dos serviços
