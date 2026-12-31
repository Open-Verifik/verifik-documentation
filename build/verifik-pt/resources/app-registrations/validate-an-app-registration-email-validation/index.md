# Validar o e-mail de um registro de aplicativo

> Valide um OTP enviado ao endereço de e-mail do usuário durante o registro de aplicativo
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/validate-an-app-registration-email-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/email-validations/{id}`

Este endpoint valida uma senha de uso único (OTP) enviada ao e-mail do usuário durante o processo de onboarding (registro de aplicativo). Ele garante que o OTP informado está correto e atualiza o status da verificação. Esta rota foi criada especificamente para usuários que estão no meio de um fluxo de registro de aplicativo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Identificador único da validação de e-mail que você deseja validar. É o _id retornado na criação da validação de e-mail |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `email` | `string` | Yes | — | O endereço de e-mail usado para criar a validação de e-mail. Os espaços são removidos e o texto é convertido em minúsculas automaticamente Example: `user@example.com`. |
| `otp` | `number` | Yes | — | A senha de uso único (OTP) enviada ao endereço de e-mail do usuário Example: `123456`. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "email": "user@example.com",
  "otp": 123456
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "status": "validated",
    "email": "user@example.com",
    "type": "onboarding",
    "showFaceLivenessRecommendation": false
  }
}
```

#### 403

```json
{
  "code": "otp_does_not_match",
  "message": "403:otp_does_not_match"
}
```

#### 404

```json
{
  "code": "email_validation_not_found",
  "message": "404:email_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing_email_and_otp"
}
```

#### 412

```json
{
  "code": "emailValidation_has_expired",
  "message": "412:emailValidation_has_expired"
}
```

> **WARNING**
O token JWT que você deve usar ao validar `Onboarding Email Validations` é fornecido na criação do `App Registration`. Use o token retornado ao criar um [registro de aplicativo](/verifik-pt/resources/app-registrations/create-an-app-registration) para autenticar esta requisição.

### Notas

- **Fluxo de onboarding**: este endpoint foi criado especificamente para usuários em processo de registro de aplicativo, em que a validação de e-mail faz parte da jornada de onboarding.
- **Expiração do OTP**: os OTPs têm vida útil limitada (normalmente 10 minutos) e expiram após o tempo predefinido. OTPs expirados não podem ser validados.
- **Atualizações de status**: uma validação bem-sucedida atualiza automaticamente o status da validação de e-mail para "validated" e pode acionar outras etapas de onboarding.
- **Eventos de webhook**: os eventos de validação disparam notificações de webhook para fins de acompanhamento e integração.
- **Vínculo com o registro de aplicativo**: quando validada por este endpoint, a validação de e-mail é vinculada automaticamente ao registro de aplicativo do usuário.
- **Formatação do e-mail**: durante o processamento, os endereços de e-mail são convertidos em minúsculas e têm os espaços removidos automaticamente.
- **Modo de demonstração**: se o projeto estiver em modo de demonstração, OTPs especiais podem ser aceitos para fins de teste.

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/email-validations/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `email`, `otp`
