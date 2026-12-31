# Criar projeto

> Crie um novo projeto de KYC com configuração opcional de fluxo de projeto
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/projects/projects-create/

### Endpoint

**POST** `https://api.verifik.co/v3/projects`

Crie um novo projeto de KYC com configuração completa. Você pode criar um projeto básico com campos mínimos ou incluir a configuração completa do fluxo de projeto em uma única requisição.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Nome do projeto (máx. 60 caracteres) Example: `My KYC Project`. |
| `allowedCountries` | `array` | Yes | — | Países autorizados a se cadastrar. Use nomes de países (por exemplo, "United States") ou "All" para todos os países. A aceitação de documentos continua sendo configurada por país no fluxo de projeto. |
| `defaultLanguage` | `string` | No | `en` | Idioma padrão da interface e do OTP para quem se cadastra quando a requisição omite language (por exemplo, en, es). Padrão: "en". |
| `contactEmail` | `string` | Yes | — | E-mail de contato (formato de e-mail válido) Example: `admin@example.com`. |
| `privacyUrl` | `string` | Yes | — | URL da política de privacidade (formato de URL válido) Example: `https://example.com/privacy`. |
| `termsAndConditionsUrl` | `string` | Yes | — | URL dos termos e condições (formato de URL válido) Example: `https://example.com/terms`. |
| `dataProtection` | `object` | Yes | — | Informações do encarregado de proteção de dados |
| `identifier` | `string` | No | — | Identificador do projeto |
| `currentStep` | `number` | No | — | Etapa atual da configuração |
| `lastStep` | `number` | No | — | Última etapa concluída |
| `demoMode` | `boolean` | No | — | Habilitar o modo de demonstração para testes |
| `demoOTP` | `string` | No | — | OTP de demonstração (6 dígitos) - gerado automaticamente se não for informado |
| `branding` | `object` | No | — | Configuração da marca do projeto |
| `projectFlow` | `object` | No | — | Configuração do fluxo de projeto |
| `projectFlowType` | `string` | No | — | Tipo do fluxo de projeto (obrigatório se projectFlow for informado) |

### Example Request Body

```json
{
  "name": "My KYC Project",
  "allowedCountries": [
    "United States"
  ],
  "contactEmail": "admin@example.com",
  "privacyUrl": "https://example.com/privacy",
  "termsAndConditionsUrl": "https://example.com/terms",
  "dataProtection": {
    "name": "John Doe",
    "email": "dpo@example.com",
    "address": "123 Main St",
    "city": "New York",
    "country": "United States",
    "postalCode": "10001"
  }
}
```

### Sample Responses

#### 201

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "My KYC Project",
    "identifier": null,
    "contactEmail": "admin@example.com",
    "privacyUrl": "https://example.com/privacy",
    "termsAndConditionsUrl": "https://example.com/terms",
    "status": "draft",
    "currentStep": 0,
    "lastStep": 0,
    "demoMode": false,
    "demoOTP": null,
    "allowedCountries": [
      "United States",
      "Canada"
    ],
    "dataProtection": {
      "name": "John Doe",
      "email": "dpo@example.com",
      "address": "123 Main St",
      "address2": "",
      "city": "New York",
      "country": "United States",
      "postalCode": "10001"
    },
    "branding": {
      "bgColor": "#01236D",
      "tabColor": "#01236D",
      "borderColor": "#B2BDD3",
      "buttonColor": "#B2BDD3",
      "buttonTxtColor": "#FFFFFF",
      "secondaryButtonColor": "#B2BDD3",
      "secondaryButtonTextColor": "#FFFFFF",
      "txtColor": "#8091B6",
      "titleColor": "#000000",
      "logo": null,
      "rightImage": null,
      "rightImagePosition": "center center",
      "rightBackgroundColor": "white"
    },
    "projectFlows": "64a1b2c3d4e5f6789012346",
    "version": 2,
    "createdAt": "2023-07-01T10:00:00.000Z",
    "updatedAt": "2023-07-01T10:00:00.000Z"
  }
}
```

#### 400

```json
{
  "message": "Invalid request body",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 403,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 409

```json
{
  "message": "Country not supported. contact support to help you include your country to our list.",
  "code": "MissingParameter",
  "status": 409,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### Objeto de proteção de dados

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `name` | string | Sim | Nome do DPO |
| `email` | string | Sim | E-mail do DPO (formato de e-mail válido) |
| `address` | string | Sim | Endereço principal |
| `address2` | string | No | Endereço secundário |
| `city` | string | Sim | Cidade |
| `country` | string | Sim | País |
| `postalCode` | string | Sim | Código postal (3 a 12 caracteres alfanuméricos, com espaços e hífens) |

#### Objeto de fluxo de projeto

| Nome | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| `target` | string | Sim | Público-alvo (`personal`) |
| `type` | string | Sim | Tipo de fluxo (`onboarding`) |
| `signUpForm` | object | No | Configuração do formulário de cadastro |
| `documents` | object | No | Configurações de verificação de documento |
| `liveness` | object | No | Configurações de verificação biométrica |
| `steps` | object | No | Configuração das etapas |
| `integrations` | object | No | Configurações de integração |

### Notas

- **Modo de demonstração**: quando `demoMode: true` sem `demoOTP`, o sistema gera automaticamente um OTP aleatório de 6 dígitos. Em ambientes de desenvolvimento, o modo de demonstração é habilitado automaticamente.
- **Fluxo de projeto**: para uso em produção, crie projetos completos com a configuração projectFlow em uma única requisição para garantir consistência.
- **Validação**: todos os campos são validados; campos obrigatórios ausentes ou valores inválidos resultam em erros de validação.
- **Proteção de dados**: o `postalCode` deve ter de 3 a 12 caracteres alfanuméricos, sendo permitidos espaços e hífens.
- **Tipos de documento**: quando `steps.document` não é "skip", `verificationMethods` e `documentTypes` são obrigatórios.
- **Prova de vida**: intervalo de `minScore`: 0.52–0.9; intervalo de `searchMinScore`: 0.7–0.95.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v3/projects
```

- Parâmetros do corpo: `name`, `allowedCountries`, `defaultLanguage`, `contactEmail`, `privacyUrl`, `termsAndConditionsUrl`, `dataProtection`, `identifier`, `currentStep`, `lastStep`, `demoMode`, `demoOTP`, `branding`, `projectFlow`, `projectFlowType`
