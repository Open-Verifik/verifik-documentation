# Verificação de empresas no Canadá

> Valide empresas canadenses com a API KYB da Verifik. Conecte-se a fontes oficiais e verifique dados empresariais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/canada/

### Endpoint

**GET** `https://api.verifik.co/v2/ca/company`

Consulta registros empresariais provinciais no Canadá usando business (nome da empresa) e province (código de duas letras). Os campos retornados costumam incluir número de empresa, status, identificadores de registro e endereço. Indicado para KYB, due diligence de fornecedores e compliance.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `business` | `string` | Yes | — | Nome da empresa. Example: `BAI HENG PACKAGING SUPPLIES INC`. |
| `province` | `string` | Yes | — | Código da província canadense. Example: `ON`. |

### Example Query

```json
{
  "business": "BAI HENG PACKAGING SUPPLIES INC",
  "province": "ON"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "business": "BAI HENG PACKAGING SUPPLIES INC",
    "businessNumber": "783439201",
    "businessType": "ONTARIO BUSINESS CORP.",
    "compayName": "BAI HENG PACKAGING SUPPLIES INC.",
    "province": "ON",
    "regOfficeCity": "Richmond Hill",
    "regOfficeProvince": "Ontario",
    "registryId": "2859292",
    "status": "Active",
    "statusDate": "2021-08-10"
  },
  "signature": {
    "dateTime": "October 10, 2025 4:19 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1J9CJ"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

A API de verificação de empresas da Verifik permite autenticar empresas canadenses usando dados oficiais do governo. Foi projetada para automatizar seus processos de KYB (*Know Your Business*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a legitimidade de companhias, parceiros ou fornecedores.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome da empresa e número empresarial**: oferece consultas no registro empresarial canadense por nome da empresa e província.
-   **Informações empresariais**: retorna nome da empresa, número empresarial, tipo de empresa, status, detalhes de registro e endereço.
-   **Correspondência da empresa**: confirma que as informações da empresa correspondem ao registro empresarial.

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

Conectamo-nos diretamente às fontes oficiais do governo canadense para garantir que você receba informações verificadas e atualizadas.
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

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes na América Latina e além.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes de dados oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Canadá e além.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/ca/company
```

- Parâmetros de consulta: `business`, `province`
