# Criar uma validação de e-mail de registro de aplicativo

> Crie uma validação de e-mail para um registro de aplicativo a fim de verificar o endereço de e-mail dos usuários
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/create-an-app-registration-email-validation/

### Endpoint

**POST** `https://api.verifik.co/v2/email-validations/app-registration`

Este endpoint cria um processo de validação de e-mail específico para usuários que estão no meio de um fluxo de registro de aplicativo. Ele vincula automaticamente a validação de e-mail ao registro de aplicativo do usuário e trata a cobrança de créditos do seu plano SmartEnroll. Uma resposta bem-sucedida (200) indica que a Verifik enviou um e-mail com um OTP…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | O ID do projeto em que esta validação de e-mail será realizada. É o _id gerado ao criar um projeto Example: `6266193db77ccc8111730c90`. |
| `validationMethod` | `string` | Yes | — | Define como o e-mail será validado. Deve ser manual ou verificationCode |
| `email` | `string` | Yes | — | O endereço de e-mail que será validado. Este campo é obrigatório; ele é convertido automaticamente para minúsculas e os espaços são removidos Example: `user@example.com`. |
| `type` | `string` | Yes | — | O tipo de processo a que se destina esta validação de e-mail. Deve ser um dos seguintes: validation, login, onboarding ou oneTimeLink Values: `validation`, `login`, `onboarding`, `oneTimeLink`. |
| `expiresAt` | `string` | No | `expiration` | Data e hora opcionais de expiração do código OTP. Se não informadas, será usado um prazo de expiração padrão. Formato: ISO 8601 (por exemplo, 2024-12-31T23:59:59.000Z) |
| `redirectUrl` | `string` | No | — | URL opcional para a qual os usuários serão redirecionados após concluir a validação de e-mail |
| `webhookUrl` | `string` | No | — | URL opcional de webhook externo para receber notificações em tempo real sobre mudanças de status da validação |
| `requires2FA` | `boolean` | No | `s` | Booleano opcional que indica se a autenticação de dois fatores é obrigatória. O padrão é false |
| `ipAddress` | `string` | No | — | Endereço IP opcional do usuário que solicita a validação de e-mail |
| `language` | `string` | No | `s` | Idioma do e-mail de OTP deste envio (por exemplo, en, es). É este valor que determina o idioma do e-mail de OTP. Se omitido, o padrão é en. Não depende de qual aba de idioma foi editada por último no editor de modelos de e-mail do fluxo de projeto. |

### Example Request Body

```json
{
  "project": "6266193db77ccc8111730c90",
  "validationMethod": "verificationCode",
  "email": "user@example.com",
  "type": "onboarding"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "status": "sent",
    "validationMethod": "verificationCode",
    "extraParams": [],
    "type": "onboarding",
    "requires2FA": false,
    "deleted": false,
    "_id": "65c28d66c3abd708cc9b12e2",
    "email": "user@example.com",
    "project": "6266193db77ccc8322530c90",
    "projectFlow": "658ed28b02589f325134d7b78",
    "ipAddress": "4.246.194.90",
    "emailData": {
      "firstName": "John",
      "title": "Verifik Client App",
      "projectName": "Verifik Client App",
      "contactEmail": "support@verifik.co",
      "logo": "https://cdn.verifik.co/access/verifikprojectlogo.png",
      "authLink": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...&otp="
    },
    "otp": "<bcrypt_hashed_otp>",
    "expiresAt": "2024-02-06T19:59:58.000Z",
    "client": "613375a1eab2fe01237f81e2",
    "updatedAt": "2024-02-06T19:49:59.397Z",
    "createdAt": "2024-02-06T19:49:59.397Z",
    "__v": 0,
    "existing": false,
    "sent": true
  }
}
```

#### 409

```json
{
  "message": "missing project\n. missing validationMethod\n. missing email\n. missing type",
  "code": "MissingParameter"
}
```

#### 409 (Invalid Email Format)

```json
{
  "message": "Invalid email format",
  "code": "MissingParameter"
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
O token JWT que você deve usar ao criar `App Registration Email Validations` é fornecido pelo `App Registration` na criação. Você deve usar o token retornado ao criar um [registro de aplicativo](/verifik-pt/resources/app-registrations/create-an-app-registration) para autenticar esta requisição.

#### Valores do método de validação

| Valor | Descrição |
| --- | --- |
| `verificationCode` | Envia o código OTP por e-mail para verificação do usuário |
| `manual` | Processo de verificação manual sem OTP |

#### Valores de tipo

| Valor | Descrição |
| --- | --- |
| `onboarding` | Processo de registro de usuários (recomendado para registros de aplicativo) |
| `validation` | Processo geral de validação por e-mail |
| `login` | Processo de autenticação de usuário |
| `oneTimeLink` | Validação por link de uso único |

### Notas

- **Vínculo com o registro de aplicativo**: este endpoint vincula automaticamente a validação de e-mail ao registro de aplicativo do usuário usando o `appRegistrationId` do token de autenticação.
- **Cobrança de créditos**: cada solicitação de validação de e-mail consome créditos do seu plano SmartEnroll (processado automaticamente).
- **Dados de e-mail enriquecidos**: o sistema preenche automaticamente dados adicionais do e-mail, incluindo o primeiro nome do usuário obtido da validação de informações, se disponível.
- **Geração de link de autenticação**: em fluxos de onboarding, o sistema gera um token JWT seguro e um link de autenticação para uma experiência fluida.
- **Prevenção de duplicidade**: se já existir uma validação de e-mail ativa para o mesmo e-mail, fluxo de projeto e tipo, o sistema reenvia o OTP existente em vez de criar um novo.
- **Recursos de segurança**: o sistema valida as políticas de segurança de e-mail e os requisitos de verificação de identidade com base na configuração do seu fluxo de projeto.
- **Formato do e-mail**: o endereço de e-mail é convertido automaticamente para minúsculas e os espaços são removidos.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/email-validations/app-registration
```

- Parâmetros do corpo: `project`, `validationMethod`, `email`, `type`, `expiresAt`, `redirectUrl`, `webhookUrl`, `requires2FA`, `ipAddress`, `language`
