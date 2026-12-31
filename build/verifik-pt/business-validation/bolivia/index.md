# Verificação de empresas na Bolívia

> Valide empresas bolivianas com a API de KYB da Verifik. Conecte-se a fontes oficiais e verifique dados empresariais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/business-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/company`

Consulte uma empresa boliviana usando documentType NIT e documentNumber. Retorna dados de registro para apoiar KYB, triagem de fornecedores e conformidade.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Identificador da empresa. Example: `1234567`. |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: NIT. Values: `NIT`. |

### Example Query

```json
{
  "documentNumber": "1234567",
  "documentType": "NIT"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "businessName": "INETYF AUTOMATIZACION",
    "dateLastState": "",
    "documentNumber": "5287278014",
    "documentType": "NIT",
    "status": "ACTIVO"
  },
  "signature": {
    "dateTime": "October 10, 2025 10:47 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "80NJ4"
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

A API de verificação de empresas da Verifik ajuda você a autenticar empresas bolivianas com dados oficiais do governo. Ela foi projetada para agilizar seus processos de KYB (Know Your Business), prevenir fraudes e garantir que você cumpra facilmente todas as exigências regulatórias.

Criamos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a legitimidade de empresas, parceiros ou fornecedores.

## O que esta API valida?

Nossa API se conecta diretamente aos registros oficiais para validar:

-   **Razão social e número NIT**: suporte ao *Número de Identificación Tributaria* (NIT).
-   **Informações da empresa**: retorna nome, status e dados de registro da empresa.
-   **Correspondência da empresa**: confirma que as informações da empresa correspondem ao número do NIT.

Ao verificar esses dados, você tem a certeza de que a empresa é legítima e está devidamente registrada, reduzindo significativamente o risco de fraude e garantindo a conformidade.

## Referência da API

### Notas

- Entre em contato com o suporte para obter todos os campos do conjunto de dados.

---

## Casos de uso comuns

-   **Onboarding B2B**: verifique empresas instantaneamente no cadastro de parceiros ou fornecedores.
-   **Serviços financeiros**: autentique empresas antes de abrir contas ou processar transações.
-   **Conformidade e due diligence**: valide as informações das empresas nos seus fluxos de KYC/KYB.
-   **E-commerce e marketplaces**: confirme a legitimidade das empresas antes de permitir que vendam na sua plataforma.

## Fontes oficiais e confiabilidade

Conectamos diretamente às fontes oficiais do governo boliviano para garantir que você receba informações verificadas e atualizadas.
Cada consulta é tratada com estrita observância dos padrões de segurança e regulatórios.

## Principais benefícios

-   **Conformidade automatizada**: agilize suas verificações KYB para prevenir fraudes sem criar atrito para seus parceiros comerciais.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para o onboarding de empresas em tempo real.
-   **Dados confiáveis**: conte com dados obtidos diretamente dos registros oficiais.
-   **Integração fácil**: conecte-se facilmente pela nossa API REST ou use nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik usa criptografia avançada (HTTPS/TLS 1.3) e padrões rigorosos de gestão de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24 horas por dia, 7 dias por semana, e oferece controle de acesso por função para manter seguro o acesso da sua equipe.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção de fraudes na América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes oficiais de dados na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, Bolívia e outros países.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/bo/company
```

- Parâmetros de consulta: `documentNumber`, `documentType`
