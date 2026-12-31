# Verificação de identidade no Peru

> Verifique a identidade de cidadãos peruanos usando o DNI com a API KYC v3 da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/peru/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/cedula`

Consulta padrão de DNI peruano (v3) em fontes oficiais derivadas do RENIEC: valida o número do documento e retorna dados básicos de identidade. Use documentType=DNI e documentNumber com 8 dígitos. Os campos de endereço são department (departamento ou região), province (província), district (distrito) e homeDistrict (o mesmo valor de district). area não é retornado.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: DNI. |
| `documentNumber` | `string` | Yes | — | Número do documento da pessoa a ser consultada. Example: `1234567`. |

### Example Query

```json
{
  "documentType": "DNI",
  "documentNumber": "1234567"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "CARACALLA",
    "arrayName": [
      "FELIPE",
      "TRUJILLO",
      "HERNANDEZ"
    ],
    "civilStatus": "SOLTERO",
    "dateOfBirth": "19-12-1995",
    "documentNumber": "71647369",
    "documentType": "DNI",
    "firstName": "FELIPE",
    "fullName": "FELIPE TRUJILLO HERNANDEZ",
    "lastName": "TRUJILLO HERNANDEZ",
    "sex": "M",
    "ubigeoReniec": "070101",
    "verificationDigit": "2",
    "department": "CALLAO",
    "province": "CALLAO",
    "district": "CALLAO",
    "homeDistrict": "CALLAO"
  },
  "signature": {
    "dateTime": "April 16, 2025 2:43 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FHBCC"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - documentNumber ausente

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 - Tamanho de documentNumber inválido

```json
{
  "code": "MissingParameter",
  "message": "documentNumber maximum length: 8\n"
}
```

A API de verificação de identidade da Verifik permite autenticar cidadãos peruanos usando o Documento Nacional de Identidade (DNI). Foi projetada para automatizar seus processos de KYC (*Know Your Customer*), prevenir fraudes e garantir o cumprimento de todos os requisitos regulatórios sem esforço.

Construímos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a verdadeira identidade de usuários, funcionários ou clientes.

## O que esta API valida?

Nossa API conecta-se diretamente aos registros oficiais para validar:

-   **Nome completo e DNI**: suporta o *Documento Nacional de Identidad* (DNI).
-   **Detalhes pessoais**: retorna data de nascimento, gênero, estado civil e endereço (`department`, `province`, `district` e `homeDistrict`).
-   **Correspondência de identidade**: confirma que o nome informado corresponde ao número do DNI.

Ao validar esses elementos, você pode confiar que a pessoa com quem está negociando é real e possui um documento válido, reduzindo significativamente os riscos de personificação e fraude.

## Referência da API

### Campos da resposta

| Campo | Valor típico | Notas |
| ----- | ------------ | ----- |
| `department` | String, por exemplo `CALLAO` ou `ANCASH` | Departamento ou região. |
| `province` | String, por exemplo `CALLAO` ou `HUAYLAS` | Província. |
| `district` | String, por exemplo `CALLAO` ou `CARAZ` | Distrito. |
| `homeDistrict` | O mesmo valor de `district` | Distrito. Neste endpoint coincide com `district`. |
| `address` | String | Rua ou localidade. |

`area` não é retornado.

---

## Casos de uso comuns

-   **Fintech e bancos**: verifique identidades instantaneamente durante a abertura de contas ou solicitações de empréstimo.
-   **E-commerce e entregas**: autentique usuários e entregadores antes que se tornem ativos em sua plataforma.
-   **RH e recrutamento**: valide documentos de candidatos como parte do seu fluxo de contratação.
-   **Seguros e saúde**: confirme identidades antes de emitir apólices ou conceder benefícios médicos.

## Fontes oficiais e confiabilidade

Conectamo-nos diretamente a fontes oficiais derivadas do RENIEC para garantir que você receba informações verificadas e atualizadas.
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

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção a fraudes em toda a América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes de dados oficiais na Colômbia, México, Peru, Chile, Uruguai, Argentina e além.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v3/pe/cedula
```

- Parâmetros de consulta: `documentType`, `documentNumber`
