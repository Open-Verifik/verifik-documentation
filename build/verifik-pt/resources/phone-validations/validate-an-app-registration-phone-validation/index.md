# Validar uma Validação de Telefone de App Registration

> Valide um OTP enviado ao número de telefone de um usuário durante o processo de app registration
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/phone-validations/validate-an-app-registration-phone-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/phone-validations`

Este endpoint valida uma senha de uso único (OTP) enviada ao número de telefone de um usuário durante o processo de app registration (onboarding). Ele garante que o OTP informado pelo usuário está correto e atualiza o status de verificação de acordo. Esta rota é projetada especificamente para usuários que estão no meio de um fluxo de a…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | O número de telefone usado para criar a validação de telefone. Espaços serão removidos automaticamente durante o processamento Example: `62647737`. |
| `countryCode` | `string` | Yes | — | O código do país do número de telefone no formato +XXX (ex.: +507 para o Panamá, +1 para os Estados Unidos). Deve corresponder ao formato + seguido de 1 a 3 dígitos |
| `otp` | `number` | Yes | — | A senha de uso único (OTP) que foi enviada ao número de telefone do usuário Example: `123456`. |
| `project` | `string` | No | — | O identificador único do projeto. Opcional, ajuda a restringir a validação |
| `projectFlow` | `string` | No | — | O identificador único do fluxo de projeto. Opcional, ajuda a restringir a validação |
| `phoneGateway` | `string` | No | — | O método de entrega usado: sms, whatsapp ou none |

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
O token JWT que você deve usar ao validar `App Registration Phone Validations` é fornecido na criação do `App Registration`. Você deve usar o token retornado ao criar um [App Registration](https://docs.verifik.co/resources/app-registrations/create-an-app-registration) para autenticar esta requisição.

### Observações

- **Fluxo de onboarding**: Este endpoint é projetado especificamente para usuários no processo de app registration, em que a validação de telefone faz parte da jornada de onboarding.
- **Expiração do OTP**: Os OTPs têm vida útil limitada (normalmente 10 minutos) e expiram após o tempo predefinido. OTPs expirados não podem ser validados.
- **Atualizações de status**: A validação bem-sucedida atualiza automaticamente o status da validação de telefone para "validated" e pode acionar etapas adicionais de onboarding.
- **Eventos de webhook**: Eventos de validação disparam notificações de webhook para rastreamento e integração.
- **Face Liveness**: Alguns fluxos de projeto podem recomendar verificação de face liveness após a validação de telefone como parte do processo de onboarding.
- **Vinculação ao App Registration**: Quando validada por este endpoint, a validação de telefone é vinculada automaticamente ao registro de app registration do usuário.
- **Formatação do número de telefone**: Espaços nos números de telefone são removidos automaticamente durante o processamento.
- **Formato do Country Code**: O código do país deve estar no formato `+XXX`, em que X são dígitos (máximo de 1 a 3 dígitos).

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/phone-validations
```

- Parâmetros do corpo: `phone`, `countryCode`, `otp`, `project`, `projectFlow`, `phoneGateway`
