# Criar um registro de aplicativo

> Crie um novo registro de aplicativo para autenticação e validação de usuários
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/create-an-app-registration/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations`

Crie uma instância de registro de aplicativo que inicia o onboarding do usuário, a validação KYC e a autenticação para um projeto e fluxo de projeto específicos. Retorna um token JWT de escopo limitado, válido por 120 minutos, para vincular as validações de documento, e-mail, telefone e biometria.

- Ponto de entrada do SmartEnroll hospedado
- TTL do token de sessão: 120 minutos
- Nenhuma criação de sessão duplicada

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | O ID único do projeto associado a este registro. Example: `507f1f77bcf86cd799439011`. |
| `projectFlow` | `string` | Yes | — | O ID único do fluxo de projeto que define o processo de registro e validação. Example: `507f1f77bcf86cd799439015`. |
| `email` | `string` | Conditional | — | O endereço de e-mail do usuário a ser registrado. É obrigatório informar `email` ou `phone`. Example: `user@example.com`. |
| `phone` | `string` | Conditional | — | The phone number for the user to be registered (digits only, no spaces). Either `email` or `phone` is required. Example: `1234567890`. |
| `countryCode` | `string` | Conditional | — | O código do país associado ao número de telefone. Obrigatório se `phone` for informado. Formato: `+123` (1 a 3 dígitos). |
| `fullName` | `string` | No | — | O nome completo da pessoa a ser registrada. Example: `John Doe`. |
| `firstName` | `string` | No | — | O primeiro nome da pessoa a ser registrada. |
| `lastName` | `string` | No | — | O sobrenome da pessoa a ser registrada. |
| `language` | `string` | No | `en` | Locale for OTP and related emails during registration (for example `en`, `es`). The hosted SmartEnroll SDK sends the enrollee's active UI language. This is **not** controlled by which language tab you last edited in the project-flow email template editor. Values: `en`, `es`, `fr`, `pt`. |

Informe pelo menos `email` ou `phone` (com `countryCode`). Para retomar um cadastro incompleto após a criação, chame `POST /v2/app-registrations/{id}/resend-link` em vez de chamar este endpoint novamente.

### Example Request Body

```json
{
  "project": "507f1f77bcf86cd799439011",
  "projectFlow": "507f1f77bcf86cd799439015",
  "email": "user@example.com",
  "phone": "1234567890",
  "countryCode": "+1",
  "fullName": "John Doe",
  "language": "en"
}
```

### Sample Responses

#### 200 OK

Registro de aplicativo criado com status inicial STARTED e token de registro válido por 120 minutos.

```json
{
  "data": {
    "appRegistration": {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "STARTED",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    },
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### 409 Missing Contact

Nem e-mail nem telefone foi informado.

```json
{
  "message": "Needs an email or a phone at least",
  "code": "MissingParameter",
  "status": 409
}
```

#### 409 Email Domain

Domínio de e-mail bloqueado pela política do fluxo de projeto.

```json
{
  "message": "email domain not allowed",
  "code": "PreconditionFailed",
  "status": 409
}
```

#### 409 Country Code

Telefone informado sem o countryCode obrigatório.

```json
{
  "message": "missing countryCode",
  "code": "MissingParameter",
  "status": 409
}
```

> **WARNING: Token de sessão e retomada de cadastros**
Ao criar um registro de aplicativo, um `token` é retornado. Você deve usar esse token para criar [validações de documento](/verifik-pt/resources/app-registrations/create-an-app-registration-document-validation), [validações de e-mail](/verifik-pt/resources/app-registrations/create-an-app-registration-email-validation), [validações de telefone](/verifik-pt/resources/app-registrations/create-an-app-registration-phone-validation) e [validações biométricas](/verifik-pt/resources/app-registrations/create-an-app-registration-biometric-validation) **para registros de aplicativo**. Isso garante que as validações estejam vinculadas à pessoa registrada.

O token de criação é válido por **120 minutos**. **Não** chame este endpoint novamente com o mesmo `email` ou `phone` para “renovar” a sessão — isso retorna `409:email_is_registered_already` ou `409:phone_is_registered_already`. Para retomar um cadastro hospedado incompleto, chame [Reenviar um link de registro de aplicativo](/verifik-pt/resources/app-registrations/resend-an-app-registration-link) e redirecione o usuário para `data.link`. Guia do produto: [Retomar um cadastro incompleto](/verifik-pt/smartenroll/resume).

## Notas

- **Geração de token**: a resposta retorna um token JWT que deve ser usado nas requisições de validação seguintes (e-mail, telefone, documento, biometria).
- **Informações de contato**: é obrigatório informar `email` ou `phone` (com `countryCode`). Ambos podem ser informados.
- **Campos de nome**: você pode usar `fullName` ou a combinação `firstName`/`lastName`.
- **Formato do telefone**: os números de telefone devem conter apenas dígitos (sem espaços, hífens ou outros caracteres).
- **Código do país**: deve estar no formato `+XXX`, em que X são dígitos (de 1 a 3 dígitos no máximo).
- **Status**: novos registros de aplicativo começam com o status `STARTED`.
- **Idioma**: o padrão é `"en"` se não informado.
- **Retomar uma sessão incompleta**: use [Reenviar um link de registro de aplicativo](/verifik-pt/resources/app-registrations/resend-an-app-registration-link). Não recrie o registro com os mesmos dados de contato.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/app-registrations
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Parâmetros obrigatórios: `project`, `projectFlow` e pelo menos `email` ou `phone` (com `countryCode`).
- Parâmetros opcionais: `fullName`, `firstName`, `lastName`, `language` (padrão `"en"`).
