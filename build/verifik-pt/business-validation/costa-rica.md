# Verificação de empresas na Costa Rica

> Consulta KYB de empresa na Costa Rica via GET /v2/cr/company com documentType NITE e documentNumber para registro e conformidade.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/costa-rica/

### Endpoint

**GET** `https://api.verifik.co/v2/cr/company`

Use este endpoint para confirmar registros de NITE (*Número de Identificación Tributaria de Empresas*) para pessoas jurídicas costarriquenses. Informe documentType NITE e o documentNumber da empresa; a resposta retorna identificadores empresariais registrados e campos relacionados para KYB e onboarding.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: NITE. |
| `documentNumber` | `string` | Yes | — | Identificador da empresa. Example: `3101122876`. |

### Example Query

```json
{
  "documentType": "NITE",
  "documentNumber": "3101122876"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "ENLACES CASUALES COSTA RICA SOCIEDAD ANONIMA",
    "documentNumber": "3101122876",
    "documentType": "NITE"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:18 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "U6IYC"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [NITE]"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

A API de verificação de empresas da Verifik permite autenticar empresas costarriquenses usando dados oficiais do governo. Foi projetada para automatizar seus processos de KYB (*Know Your Business*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a legitimidade de companhias, parceiros ou fornecedores.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome da empresa e número do NITE**: suporta o *Número de Identificación Tributaria de Empresas* (NITE).
-   **Informações empresariais**: retorna nome da empresa e detalhes de registro.
-   **Correspondência da empresa**: confirma que as informações da empresa correspondem ao número do NITE.

Ao validar esses elementos, você pode confiar que a empresa com a qual está negociando é legítima e está devidamente registrada, reduzindo significativamente os riscos de fraude e garantindo conformidade.

## Referência da API

### Observações

- Entre em contato com o suporte para conhecer todos os campos do conjunto de dados.

---

## Casos de uso comuns

-   **Onboarding B2B**: verifique empresas instantaneamente durante o cadastro de parceiros ou fornecedores.
-   **Serviços financeiros**: autentique empresas antes de abrir contas ou processar transações.
-   **Conformidade e diligência**: valide informações empresariais como parte de seus fluxos KYC/KYB.
-   **E-commerce e marketplaces**: confirme a legitimidade de empresas antes de permitir vendas em sua plataforma.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente às fontes oficiais do governo costarriquense para garantir que você receba informações verificadas e atualizadas.
Cada consulta é tratada com estrita aderência a padrões de segurança e regulação.

## Principais benefícios

-   **Conformidade automatizada**: simplifique seus controles de KYB para prevenir fraudes sem adicionar atrito para seus parceiros de negócio.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding empresarial em tempo real.
-   **Dados confiáveis**: apoie-se em dados obtidos diretamente dos registros oficiais.
-   **Integração simples**: conecte-se facilmente via nossa API REST ou utilize nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik utiliza criptografia avançada (HTTPS / TLS 1.3) e padrões rigorosos de gerenciamento de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24/7 quanto à disponibilidade e oferece controles de acesso baseados em funções para manter o acesso da sua equipe seguro.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes em toda a América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes de dados oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Costa Rica e além.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/cr/company
```

- Parâmetros de consulta: `documentType`, `documentNumber`
