# Validar o telefone de um registro de aplicativo

> Valide um OTP enviado ao telefone do usuário durante o registro de aplicativo
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/validate-an-app-registration-phone-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/phone-validations`

Este endpoint valida uma senha de uso único (OTP) enviada ao telefone do usuário durante o processo de registro de aplicativo (onboarding). Ele garante que o OTP informado está correto e atualiza o status da verificação. Esta rota foi criada especificamente para usuários que estão no meio de um fluxo de registro de aplicativo.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | O número de telefone usado para criar a validação de telefone. Os espaços são removidos automaticamente durante o processamento Example: `62647737`. |
| `countryCode` | `string` | Yes | — | Código do país do telefone no formato +XXX (ex.: +507 para o Panamá, +1 para os Estados Unidos). Deve ter + seguido de 1 a 3 dígitos |
| `otp` | `number` | Yes | — | A senha de uso único (OTP) enviada ao telefone do usuário Example: `123456`. |
| `project` | `string` | No | — | Identificador único do projeto. Opcional, ajuda a localizar a validação |
| `projectFlow` | `string` | No | — | Identificador único do fluxo de projeto. Opcional, ajuda a localizar a validação |
| `phoneGateway` | `string` | No | — | O método de envio usado: sms, whatsapp ou none |

### Example Request Body

```json
{
  "phone": "62647737",
  "countryCode": "+507",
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
    "countryCode": "+507",
    "phone": "62647737",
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
  "code": "phone_validation_not_found",
  "message": "404:phone_validation_not_found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing phone\n. missing countryCode\n. missing otp"
}
```

#### 409 (Invalid Country Code Format)

```json
{
  "code": "MissingParameter",
  "message": "Invalid countryCode format. CountryCode should be in the format + followed by 1 to 3 digits."
}
```

> **WARNING**
O token JWT que você deve usar ao validar `App Registration Phone Validations` é fornecido na criação do `App Registration`. Use o token retornado ao criar um [registro de aplicativo](/verifik-pt/resources/app-registrations/create-an-app-registration) para autenticar esta requisição.

### Notas

- **Fluxo de onboarding**: este endpoint foi criado especificamente para usuários em processo de registro de aplicativo, em que a validação de telefone faz parte da jornada de onboarding.
- **Expiração do OTP**: os OTPs têm vida útil limitada (normalmente 10 minutos) e expiram após o tempo predefinido. OTPs expirados não podem ser validados.
- **Atualizações de status**: uma validação bem-sucedida atualiza automaticamente o status da validação de telefone para "validated" e pode acionar outras etapas de onboarding.
- **Eventos de webhook**: os eventos de validação disparam notificações de webhook para fins de acompanhamento e integração.
- **Prova de vida facial**: alguns fluxos de projeto podem recomendar a prova de vida facial após a validação de telefone como parte do onboarding.
- **Vínculo com o registro de aplicativo**: quando validada por este endpoint, a validação de telefone é vinculada automaticamente ao registro de aplicativo do usuário.
- **Formatação do telefone**: os espaços dos números de telefone são removidos automaticamente durante o processamento.
- **Formato do código do país**: o código do país deve estar no formato `+XXX`, em que X são dígitos (de 1 a 3 dígitos no máximo).

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/phone-validations
```

- Parâmetros do corpo: `phone`, `countryCode`, `otp`, `project`, `projectFlow`, `phoneGateway`
