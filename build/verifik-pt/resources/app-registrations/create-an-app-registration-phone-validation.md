# Criar uma validação de telefone de registro de aplicativo

> Crie uma validação de telefone para um registro de aplicativo a fim de verificar o número de telefone dos usuários
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/create-an-app-registration-phone-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/phone-validations/app-registration`

Uma validação de telefone é uma instância no sistema da Verifik que permite processar e validar números de telefone durante o registro de aplicativo. Esse processo garante a autenticidade dos números de telefone dos usuários e oferece verificação segura por SMS ou WhatsApp.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | O identificador único do projeto em que esta validação de telefone será usada Example: `507f1f77bcf86cd799439011`. |
| `validationMethod` | `string` | Yes | — | O método de validação. Deve ser verificationCode |
| `phone` | `string` | Yes | — | O número de telefone que será validado. Os espaços são removidos automaticamente durante o processamento Example: `62647737`. |
| `countryCode` | `string` | Yes | — | Código do país do telefone no formato +XXX (ex.: +507 para o Panamá, +1 para os Estados Unidos). Deve ter + seguido de 1 a 3 dígitos |
| `type` | `string` | Yes | — | Tipo de validação. Deve ser um dos seguintes: validation, login, onboarding ou oneTimeLink Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | Data de expiração opcional do código de validação. Se não informada, será usado um prazo de expiração padrão. Formato: ISO 8601 (por exemplo, 2024-12-31T23:59:59.000Z) |
| `redirectUrl` | `string` | No | — | URL opcional para redirecionamento após a validação |
| `webhookUrl` | `string` | No | — | URL opcional de webhook para notificações de validação |
| `identityUrl` | `string` | No | — | URL opcional de verificação de identidade |
| `requires2FA` | `boolean` | No | `s` | Indicador opcional que informa se a autenticação de dois fatores é obrigatória. O padrão é false |
| `ipAddress` | `string` | No | — | Endereço IP opcional do usuário |

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "validationMethod": "verificationCode",
  "phone": "62647737",
  "countryCode": "+507",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "client": "507f1f77bcf86cd799439013",
    "project": "507f1f77bcf86cd799439011",
    "projectFlow": "507f1f77bcf86cd799439015",
    "status": "sent",
    "countryCode": "+507",
    "phone": "62647737",
    "phoneGateway": "whatsapp",
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-12-02T17:15:35.000Z",
    "phoneData": {},
    "type": "validation",
    "redirectUrl": "https://api.verifik.co",
    "requires2FA": false,
    "ipAddress": "172.17.0.1",
    "language": "en",
    "_id": "674de8df21c72be3cc42b8a7",
    "updatedAt": "2024-12-02T17:05:36.788Z",
    "createdAt": "2024-12-02T17:05:36.788Z",
    "__v": 0,
    "new": true
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing project\n. missing validationMethod\n. missing phone\n. missing countryCode\n. missing type"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

#### 404 (Project Not Found)

```json
{
  "code": "project_not_found",
  "message": "404:project_not_found"
}
```

#### 404 (Project Flow Not Found)

```json
{
  "code": "projectFlow_not_found",
  "message": "404:projectFlow_not_found"
}
```

> **WARNING**
O token JWT que você deve usar ao criar `App Registration Phone Validations` é fornecido pelo `App Registration` na criação. Você deve usar o token retornado ao criar um [registro de aplicativo](/verifik-pt/resources/app-registrations/create-an-app-registration) para autenticar esta requisição.

#### Valores do método de validação

| Valor | Descrição |
| --- | --- |
| `verificationCode` | Envia uma senha de uso único (OTP) ao número de telefone para verificação |

#### Valores de tipo

| Valor | Descrição |
| --- | --- |
| `onboarding` | Verificação de telefone durante o registro do usuário (recomendado para registros de aplicativo) |
| `validation` | Validação geral de número de telefone |
| `login` | Verificação de telefone durante o login do usuário |
| `oneTimeLink` | Validação por link de uso único |

### Notas

- **Formato do código do país**: `countryCode` deve estar no formato `+XXX`, em que X são dígitos (de 1 a 3 dígitos no máximo). Por exemplo: `+1`, `+507`, `+52`.
- **Número de telefone**: os espaços nos números de telefone são removidos automaticamente durante o processamento.
- **Segurança do OTP**: por segurança, o OTP é criptografado com bcrypt antes do armazenamento.
- **Gateway padrão**: as validações de telefone usam o WhatsApp como método de envio padrão, conforme a configuração do seu fluxo de projeto.
- **Vínculo automático**: quando criada pelo endpoint app-registration, a validação de telefone é vinculada automaticamente ao registro de aplicativo do usuário.
- **Cobrança de créditos**: este endpoint debita automaticamente créditos do seu plano SmartEnroll.
- **Registro de aplicativo obrigatório**: este endpoint exige uma sessão ativa de registro de aplicativo. Use o token retornado ao criar o registro de aplicativo.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/phone-validations/app-registration
```

- Parâmetros do corpo: `project`, `validationMethod`, `phone`, `countryCode`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`, `ipAddress`
