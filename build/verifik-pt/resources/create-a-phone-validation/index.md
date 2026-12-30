# Criar uma Validação de Telefone

> Crie uma nova solicitação de validação de telefone
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-phone-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations`

Uma Validação de Telefone é uma instância no sistema da Verifik que permite processar e validar números de telefone durante processos de autenticação e cadastro. Esse processo garante a autenticidade dos números de telefone dos usuários e oferece verificação segura por meio de métodos de entrega SMS ou WhatsApp.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `String` | Yes | — | O identificador único do projeto em que esta validação de telefone será usada. Example: `project_123456789`. |
| `validationMethod` | `String` | Yes | — | O método de validação, definido como verificationCode ou manual. |
| `phone` | `String` | Yes | — | O número de telefone que será validado (espaços serão removidos automaticamente). Example: `1234567890`. |
| `countryCode` | `String` | Yes | — | O código do país do número de telefone no formato +XXX (ex.: +507 para o Panamá). Example: `+1`. |
| `type` | `String` | Yes | — | Tipo de validação: validation, login, onboarding ou oneTimeLink. |
| `expiresAt` | `String` | No | — | Data de expiração opcional para o código de validação. Example: `2024-01-15T11:30:00Z`. |
| `redirectUrl` | `String` | No | — | URL opcional para redirecionamento após a validação. Example: `https://example.com/success`. |
| `webhookUrl` | `String` | No | — | URL de webhook opcional para notificações de validação. Example: `https://example.com/webhook`. |
| `identityUrl` | `String` | No | — | URL opcional de verificação de identidade. |
| `requires2FA` | `Boolean` | No | — | Flag opcional que indica se a autenticação de dois fatores é necessária. Example: `false`. |

### Example Request Body

```json
{
  "project": "project_123456789",
  "validationMethod": "verificationCode",
  "phone": "1234567890",
  "countryCode": "+1",
  "type": "validation",
  "expiresAt": "2024-01-15T11:30:00Z",
  "redirectUrl": "https://example.com/success",
  "webhookUrl": "https://example.com/webhook",
  "requires2FA": false,
  "ipAddress": "192.168.1.1"
}
```

### Sample Responses

#### 200 OK

```json
{
  "success": true,
  "data": {
    "_id": "phone_validation_123456789",
    "client": "client_123456789",
    "project": "project_123456789",
    "projectFlow": "flow_123456789",
    "status": "sent",
    "countryCode": "+1",
    "phone": "1234567890",
    "type": "validation",
    "validationMethod": "verificationCode",
    "verificationCode": "123456",
    "expiresAt": "2024-01-15T11:30:00Z",
    "redirectUrl": "https://example.com/success",
    "webhookUrl": "https://example.com/webhook",
    "requires2FA": false,
    "ipAddress": "192.168.1.1",
    "attempts": 0,
    "maxAttempts": 3,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### Erro

```json
{
  "success": false,
  "error": "Invalid phone number",
  "code": "INVALID_PHONE"
}
```

> **CAUTION: Prefira os endpoints dedicados de criação**
Para **Smart Tools / OTPs independentes** (sem projeto), use
[`POST /v2/phone-validations/manual`](/verifik-pt/resources/create-a-manual-phone-validation).

Para fluxos de **Smart Enroll / App Registration**, use
[`POST /v2/phone-validations/app-registration`](/verifik-pt/resources/phone-validations/create-an-app-registration-phone-validation).

Comece pela [visão geral de Validações de Telefone](/verifik-pt/resources/phone-validations) se não tiver certeza de qual caminho usar.

#### `Content-Type`

**Tipo:** String
**Obrigatório:** Obrigatório
**Valor:** `application/json`

#### `Authorization`

**Tipo:** String
**Obrigatório:** Obrigatório
**Valor:** `Bearer {YOUR_ACCESS_TOKEN}`

### Valores de `validationMethod`

| Valor              | Descrição                                                           |
| ------------------ | --------------------------------------------------------------------- |
| `verificationCode` | Envia uma senha de uso único (OTP) ao número de telefone para verificação. |
| `manual`           | Processo de verificação manual sem OTP.                              |

### Valores de `type`

| Valor        | Descrição                                                                                                                                                                                                                  |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `validation` | Validação geral de número de telefone.                                                                                                                                                                                             |
| `login`      | Verificação de telefone durante o login do usuário.                                                                                                                                                                                        |
| `onboarding` | Verificação de telefone durante o cadastro do usuário. Para onboarding — você deve usar create-an-app-registration-phone-validation |

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/phone-validations
```

- Parâmetros do corpo: `project`, `validationMethod`, `phone`, `countryCode`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`
