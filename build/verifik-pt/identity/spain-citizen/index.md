# Verificação de identidade na Espanha

> Valide a identidade de pessoas na Espanha com a API KYC da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/spain-citizen/

### Endpoint

**GET** `https://api.verifik.co/v2/es/cedula`

Verifica a identidade de uma pessoa física na Espanha em fontes oficiais com documentType (DNIES ou NIE), documentNumber (sem espaços) e expirationDate (DD/MM/AAAA) para DNIES e NIE que não começam com X, Y ou Z (como NIE iniciados por M). NIE que começam com X, Y ou Z exigem supportNumber (C + 8 dígitos para o certificado de registro…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valores permitidos: DNIES, NIE. Values: `DNIES`, `NIE`. |
| `documentNumber` | `string` | Yes | — | Número do documento sem espaços. Example: `123456789`. |
| `expirationDate` | `string` | Conditional | — | Data de validade no formato DD/MM/AAAA. Obrigatória para DNIES e para NIE que não começam com X, Y ou Z (ex.: NIE com M). Não é aceita como única prova para NIE com X, Y ou Z. Example: `17/07/2024`. |
| `supportNumber` | `string` | Conditional | — | Obrigatório para NIE que começam com X, Y ou Z. Formatos aceitos: C + 8 dígitos (certificado de registro da UE) ou E + 8 dígitos (cartão de residência TIE). Valores de C ou E com 1 a 7 dígitos são completados com zeros após a letra; espaços e hifens são ignorados. |

### Example Query

```json
{
  "documentType": "DNIES",
  "documentNumber": "123456789",
  "expirationDate": "17/07/2024"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "DNIES",
    "documentNumber": "123456789",
    "fullName": "Juan Pérez",
    "names": [
      "Juan",
      "Pérez"
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  },
  "id": "ES001"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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
  "message": "supportNumber is required for NIE numbers starting with X, Y or Z. Use C followed by 8 digits for the EU registration certificate, or E followed by 8 digits for the TIE. expirationDate is not accepted as proof for this NIE type."
}
```

A API de verificação de identidade da Verifik permite autenticar cidadãos e residentes espanhóis usando dados oficiais do governo. Foi projetada para automatizar seus processos de KYC (*Know Your Customer*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a verdadeira identidade de usuários, funcionários ou clientes.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome completo e número do documento**: suporta o *Documento Nacional de Identidad* (DNI) e o *Número de Identidad de Extranjero* (NIE).
-   **Correspondência de identidade**: confirma que o nome informado corresponde ao número do documento.
-   **Verificação de data de expiração**: valida a data de expiração do documento.

Ao validar esses elementos, você pode confiar que a pessoa com quem está negociando é real e possui um documento válido, reduzindo significativamente os riscos de personificação e fraude.

## Referência da API

### Observações

- `expirationDate` deve seguir o formato `DD/MM/AAAA` e é obrigatório para `DNIES` e para `NIE` que não começam com `X`, `Y` ou `Z` (como NIE iniciados por `M`).
- `NIE` que começam com `X`, `Y` ou `Z` exigem `supportNumber` (`C` + 8 dígitos no certificado da UE, `E` + 8 dígitos no TIE). A ausência ou formato inválido retorna `409` sem cobrança.

---

## Casos de uso comuns

-   **Fintech e bancos**: verifique identidades instantaneamente durante a abertura de contas ou solicitações de empréstimo.
-   **E-commerce e entregas**: autentique usuários e entregadores antes que se tornem ativos em sua plataforma.
-   **RH e recrutamento**: valide documentos de candidatos como parte do seu fluxo de contratação.
-   **Seguros e saúde**: confirme identidades antes de emitir apólices ou conceder benefícios médicos.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente às fontes oficiais do governo espanhol para garantir que você receba informações verificadas e atualizadas.
Cada consulta é tratada com estrita aderência a padrões de segurança e regulação.

## Principais benefícios

-   **Conformidade automatizada**: simplifique seus controles de KYC para prevenir fraudes sem adicionar atrito para seus usuários.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding digital em tempo real.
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
GET https://api.verifik.co/v2/es/cedula
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `expirationDate`, `supportNumber`
