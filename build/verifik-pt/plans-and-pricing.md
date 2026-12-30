# Planos e preços

> Os planos de assinatura global unificada da Verifik (Pay-as-you-go, SmartBasic, SmartPlus, SmartBusiness, SmartEnterprise), que cobrem SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan e vivacidade de documento.
> Canonical docs: https://docs.verifik.co/verifik-pt/plans-and-pricing/

A Verifik usa um modelo de **assinatura global unificada**: um único plano por workspace libera descontos por chamada em **todos os produtos Verifik**, sem planos separados para SmartCheck, SmartEnroll, SmartAccess e SmartFleet.

---

## Níveis da assinatura global unificada

| Plano | Mensal | Anual *(2 meses grátis)* | Produtos incluídos | Ideal para |
| --- | ---: | ---: | --- | --- |
| **Pagamento por uso** | **US$ 0 / mês** | — | Todas as APIs a preço de tabela (recarga mínima de créditos: `$10`) | Protótipos, equipes de baixo volume e testes |
| **SmartBasic** | **US$ 129 / mês** | **US$ 1.290 / ano** | SmartCheck, SmartEnroll + HumanID, SmartAccess, SmartFleet, SmartScan, vivacidade de documento | Aplicativos em crescimento e primeiros fluxos de KYC/KYB |
| **SmartPlus** | **US$ 299 / mês** | **US$ 2.990 / ano** | Todos os produtos, com descontos por chamada maiores e suporte prioritário | Plataformas de fintech, mobilidade e marketplaces em expansão |
| **SmartBusiness** | **US$ 649 / mês** | **US$ 6.490 / ano** | Todos os produtos, com descontos unitários para alto volume e suporte dedicado | Equipes corporativas de verificação de alto volume |
| **SmartEnterprise** | **US$ 1.300 / mês** | **US$ 13.000 / ano** | Descontos máximos por chamada (por exemplo, `$0.04` por documento em vivacidade de documento), SLAs sob medida e conformidade corporativa | Instituições financeiras reguladas e frotas globais |

> **INFO: Um só plano para toda a plataforma**
Subir de nível na assinatura unificada reduz automaticamente o preço por chamada em:
- **SmartCheck**: mais de 240 endpoints documentados de identidade, empresas (KYB), veículos e trânsito, e antecedentes em 51 países
- **SmartEnroll + HumanID**: cadastro KYC/KYB hospedado ou auto-hospedado com credenciais HumanID unificadas de conhecimento zero
- **SmartAccess**: autenticação sem senha, passkeys, links mágicos, MFA e sessões OIDC. As primeiras **50.000 pessoas por mês são grátis em todos os planos** ([preços do SmartAccess](#smartaccess-pricing))
- **SmartFleet**: regras e alertas de monitoramento contínuo de veículos e motoristas da frota
- **SmartScan (Scan Agent e Scan Prompt)**: OCR de documentos com IA e histórico de validações
- **Vivacidade de documento**: proteção contra fraude de documentos em 4 verificações (de `$0.24` no Pay-as-you-go até `$0.04` por documento no SmartEnterprise; relatório forense de IA opcional incluído por `$0` a mais)

---

## Exemplo de preços unitários: vivacidade de documento

| Plano | Preço / documento | 1 verificação | 2 verificações | 3 verificações | As 4 verificações |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pagamento por uso** | `$0.24` | `$0.06` | `$0.12` | `$0.18` | `$0.24` |
| **SmartBasic** | `$0.19` | `$0.0475` | `$0.095` | `$0.1425` | `$0.19` |
| **SmartPlus** | `$0.14` | `$0.035` | `$0.07` | `$0.105` | `$0.14` |
| **SmartBusiness** | `$0.09` | `$0.0225` | `$0.045` | `$0.0675` | `$0.09` |
| **SmartEnterprise** | `$0.04` | `$0.01` | `$0.02` | `$0.03` | `$0.04` |

As consultas a registros oficiais no SmartCheck começam em **US$ 0,05** por chamada (preço de tabela mediano: **US$ 0,30**). Alguns registros especializados de terceiros mantêm preço fixo em todos os níveis; consulte sempre os preços atuais de cada endpoint no seu workspace antes de executar processos em massa.

---

## Preços do SmartAccess {#smartaccess-pricing}

**As primeiras 50.000 pessoas que fazem login a cada mês são grátis em todos os planos, inclusive no Pay-as-you-go.** Logins com passkey e link mágico não têm tarifa por login. Os códigos por e-mail, SMS e WhatsApp são pagos com seus créditos. Adicione o **HumanID** quando precisar da prova de que uma pessoa real e verificada está fazendo login, e pague por usuário ativo ou por verificação.

| Plano | Pessoas grátis / mês | Cada pessoa acima de 50.000 | HumanID por usuário ativo / mês | HumanID por verificação | Desconto HumanID |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Pagamento por uso** | 50,000 | `$0.02` | `$0.20` | `$0.10` | — |
| **SmartBasic** | 50,000 | `$0.015` (25% de desconto) | `$0.19` | `$0.095` | 5% de desconto |
| **SmartPlus** | 50,000 | `$0.012` (40% de desconto) | `$0.17` | `$0.085` | 15% de desconto |
| **SmartBusiness** | 50,000 | `$0.009` (55% de desconto) | `$0.15` | `$0.075` | 25% de desconto |
| **SmartEnterprise** | 50,000 | `$0.005` (75% de desconto) | `$0.14` | `$0.07` | 30% de desconto |

- **Por usuário ativo (recomendado):** uma cobrança por pessoa por mês calendário, com logins HumanID ilimitados naquele mês.
- **Por verificação:** uma cobrança para cada login HumanID bem-sucedido.

Um usuário ativo custa sempre o mesmo que duas verificações, então **o preço por usuário ativo compensa a partir do terceiro login do mês, em todos os planos**.

> **TIP: Exemplo**
1.000 pessoas que fazem login com HumanID 8 vezes por mês custam **US$ 200** por usuário ativo ou **US$ 800** por verificação no Pay-as-you-go. No SmartBusiness, o mesmo mês custa **US$ 150** por usuário ativo.

A mensalidade de cada plano pago também volta como créditos, que você pode gastar em qualquer produto Verifik. Veja os [preços do SmartAccess em detalhe](/verifik-pt/smartaccess#pricing) para saber o que conta como uma pessoa, a configuração de projeto `humanIdBilling` e as regras de cobrança.

---

## Como consultar seu plano ativo e os preços atuais dos endpoints

### Pela API REST
- **Listar os planos de assinatura unificada**: `GET https://api.verifik.co/v2/subscription-plans`
- **Consultar seu plano ativo**: `GET https://api.verifik.co/v2/client-subscription-plans/current`
- **Consultar o custo por chamada nas APIs compatíveis**: envie `?includeCost=true` para receber os créditos exatos cobrados nos metadados da resposta.

### Pelo Verifik MCP (consulta gratuita)
Agentes de IA conectados a `https://mcp.verifik.co/mcp` podem consultar seu nível exato e os preços dos endpoints por **US$ 0**:
- `verifik_account_status`: retorna o nível da assinatura ativa, o saldo de créditos e o modo sandbox.
- `verifik_list_subscription_plans` / `verifik_get_my_subscription`: lista os níveis unificados e os descontos da sua assinatura ativa.
- `verifik_get_feature`: retorna o preço exato em créditos de qualquer endpoint do catálogo no seu nível atual.

---

## Regras de cobrança e controle de custos

- **Modo Sandbox (`$0.00`)**: teste integrações sem descontar créditos quando sua conta ou token está em modo Sandbox.
- **Sem cobrança por verificações não executadas**: rejeições na validação prévia (`400`, `409`, `413`, `422`) e indisponibilidade da fonte (`503`) devolvem os créditos automaticamente. Veja a [política de cobrança](/verifik-pt/legal/billing-policy) para os termos completos.
- **Centros de custo e orçamentos por subequipe**: limite os gastos por departamento ou integração nos [centros de custo do Smart-Agent](https://ai.verifik.co/settings/cost-centers).
- **Página de preços atualizada**: veja os valores comerciais atuais em [verifik.co/en/pricing](https://verifik.co/en/pricing/).

## Recursos relacionados

- [Política de cobrança](/verifik-pt/legal/billing-policy): regras detalhadas de créditos, consultas dinâmicas e reembolsos
- [Preços e confiabilidade da vivacidade de documento](/verifik-pt/resources/document-liveness/capture-pricing-and-reliability)
- [Configuração de IA e MCP](/verifik-pt/ai/mcp): consulta gratuita de conta e preços para agentes de IA
