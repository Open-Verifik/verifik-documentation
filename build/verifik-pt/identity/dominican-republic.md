# Verificação de identidade na República Dominicana

> Valide a identidade de pessoas na República Dominicana com a API de KYC da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.
> Canonical docs: https://docs.verifik.co/verifik-pt/identity/dominican-republic/

### Endpoint

**GET** `https://api.verifik.co/v2/do/cedula`

Valide a identidade de pessoas na República Dominicana com a API de KYC da Verifik. Conecte-se a fontes oficiais e verifique dados pessoais em segundos.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Valor permitido: CIE. Values: `CIE`. |
| `documentNumber` | `string` | Yes | — | Número do documento. Example: `123456789`. |

### Example Query

```json
{
  "documentNumber": "123456789",
  "documentType": "CIE"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "documentNumber": "12345678909876",
    "documentType": "CIE",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "lastName": "VERIFIK"
  },
  "signature": {
    "dateTime": "July 3, 2024 3:24 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "YOESE"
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
  "message": "missing documentType\n. missing documentNumber\n"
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

A API de verificação de identidade da Verifik ajuda você a autenticar cidadãos dominicanos com dados oficiais do governo. Ela foi projetada para agilizar seus processos de KYC (Know Your Customer), prevenir fraudes e garantir o cumprimento de todas as exigências regulatórias sem esforço.

Criamos esta integração para empresas que precisam de uma forma rápida, segura e automatizada de confirmar a verdadeira identidade de usuários, funcionários ou clientes.

## O que esta API valida?

Nossa API se conecta diretamente aos registros oficiais para validar:

-   **Nome completo e número da CIE**: aceita a *Cédula de Identidad y Electoral* (CIE).
-   **Correspondência de identidade**: confirma que o nome informado corresponde ao número da CIE.

Ao verificar esses dados, você tem a certeza de que a pessoa é real e possui um documento válido, reduzindo significativamente o risco de falsidade ideológica e fraude.

## Referência da API

### Notas

- `documentType` deve ser `CIE`.

---

## Casos de uso comuns

-   **Fintechs e bancos**: verifique identidades instantaneamente na abertura de contas ou em pedidos de empréstimo.
-   **E-commerce e entregas**: autentique usuários e entregadores antes que fiquem ativos na sua plataforma.
-   **RH e recrutamento**: valide os documentos dos candidatos no seu processo de contratação.
-   **Seguros e saúde**: confirme identidades antes de emitir apólices ou conceder benefícios médicos.

## Fontes oficiais e confiabilidade

Conectamos diretamente a fontes oficiais do governo dominicano para que você receba informações verificadas e atualizadas em tempo real.
Cada consulta é tratada com estrita observância dos padrões de segurança e regulatórios.

## Principais benefícios

-   **Conformidade automatizada**: agilize suas verificações KYC para prevenir fraudes sem criar atrito para seus usuários.
-   **Resultados instantâneos**: processe verificações em segundos, ideal para onboarding digital em tempo real.
-   **Dados confiáveis**: conte com dados obtidos diretamente dos registros oficiais.
-   **Integração fácil**: conecte-se facilmente pela nossa API REST ou use nossos SDKs compatíveis.

## Conformidade e segurança

Priorizamos a segurança dos seus dados. A Verifik usa criptografia avançada (HTTPS/TLS 1.3) e padrões rigorosos de gestão de privacidade para garantir a confidencialidade.
Nosso serviço é monitorado 24 horas por dia, 7 dias por semana, e oferece controle de acesso por função para manter seguro o acesso da sua equipe.

## Sobre a Verifik

A Verifik é uma plataforma líder em verificação de identidade, conformidade e prevenção de fraudes na América Latina.
Nossas APIs automatizam processos de KYC, KYB, AML e validação biométrica, conectando empresas a fontes oficiais de dados na Colômbia, México, Peru, Chile, Uruguai, Argentina, Brasil, República Dominicana e outros países.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/do/cedula
```

- Parâmetros de consulta: `documentType`, `documentNumber`
