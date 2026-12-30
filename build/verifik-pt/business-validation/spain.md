# Verificação de empresas na Espanha

> Valide empresas espanholas com a API KYB da Verifik. Conecte-se a fontes oficiais e verifique dados empresariais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/spain/

### Endpoint

**GET** `https://api.verifik.co/v2/es/company`

Consulta uma pessoa jurídica espanhola com documentType (CIF ou NIF) e documentNumber (identificador fiscal). Devolve campos voltados ao registro para KYB, due diligence e compliance.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento (CIF ou NIF). |
| `documentNumber` | `string` | Yes | — | Identificador da empresa. Example: `33011826`. |

### Example Query

```json
{
  "documentType": "CIF",
  "documentNumber": "33011826"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "C/ MATEMATICO PEDRAYES, 23 33005, OVIEDO, ASTURIAS",
    "businessName": "SERESCO SA.",
    "cnae": "6209 Otros servicios relacionados con las tecnologías de la información y la informática",
    "constitutionDate": "",
    "documentNumber": "33011826",
    "documentType": "CIF",
    "legalForm": "SOCIEDAD ANONIMA",
    "phone": "985235364",
    "sic": "7379 Servicios relacionados con computación SC",
    "socialObject": ""
  },
  "signature": {
    "dateTime": "May 18, 2026 10:30 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "BC529"
}
```

#### 400

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [NIF,CIF]"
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

A API de verificação de empresas da Verifik permite autenticar empresas espanholas usando dados oficiais do governo. Foi projetada para automatizar seus processos de KYB (*Know Your Business*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a legitimidade de companhias, parceiros ou fornecedores.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome da empresa e identificador**: suporta identificadores empresariais espanhóis (CIF/NIF).
-   **Informações empresariais**: retorna nome da empresa e status.
-   **Correspondência da empresa**: confirma que as informações da empresa correspondem ao identificador.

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

Conectamo-nos diretamente às fontes oficiais do governo espanhol para garantir que você receba informações verificadas e atualizadas.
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

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes em toda a América Latina e na Europa.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes de dados oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Espanha e além.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/es/company
```

- Parâmetros de consulta: `documentType`, `documentNumber`
