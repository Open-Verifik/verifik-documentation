# Reenviar um link de registro de aplicativo

> Gere uma nova URL hospedada do SmartEnroll para continuar um registro de aplicativo incompleto
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/resend-an-app-registration-link/

### Endpoint

**POST** `https://api.verifik.co/v2/app-registrations/{id}/resend-link`

Gere uma nova URL hospedada do SmartEnroll para continuar um registro de aplicativo existente e incompleto. Redirecione o usuário final para data.link para que ele retome da etapa atual em vez de iniciar um novo cadastro.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | _id do registro de aplicativo a ser retomado. Parâmetro de caminho. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `sendEmail` | `boolean` | No | — | Se true (ou "true"), envia o link de continuação por e-mail à pessoa cadastrada. Se omitido ou false, retorna apenas token e link. |
| `recipientEmail` | `string` | No | — | Substitui o destinatário do e-mail. Somente para superadministradores. Tokens de cliente devem omitir este campo; será usado o e-mail da pessoa cadastrada no registro. |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Request Body

```json
{
  "sendEmail": false
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "link": "https://access.verifik.co/verify/6266193db77ccc8111730c90?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "firstName": "Alex",
    "lastName": "Rivera",
    "fullName": "Alex Rivera",
    "email": "alex.rivera@example.com",
    "step": "signUpForm",
    "steps": {
      "signUpForm": "mandatory",
      "basicInformation": "skip",
      "document": "optional",
      "liveness": "optional",
      "form": "skip"
    },
    "appRegistrationId": "6a98727a47eb5690a7f0b68f",
    "status": "ONGOING",
    "expiresAt": "2026-09-09 22:14:14",
    "accessType": "app_registration_initiated",
    "issuedAt": 1788990254,
    "emailSent": null
  }
}
```

#### 200 (2)

```json
{
  "sent": true,
  "email": "alex.rivera@example.com",
  "mailgunId": "<message-id>"
}
```

#### 403

```json
{
  "code": "access_denied",
  "message": "403:access_denied"
}
```

#### 404

```json
{
  "code": "AppRegistration_not_found",
  "message": "404:AppRegistration_not_found"
}
```

#### 409

```json
{
  "code": "cannot_resend_link_for_this_status",
  "message": "409:cannot_resend_link_for_this_status"
}
```

### Notas

- **Hosted URL**: `data.link` is `{accessAppUrl}/verify/{projectId}?token={token}`. Production host is `https://access.verifik.co`.
- **Retome, não recrie**: não chame `POST /v2/app-registrations` novamente com o mesmo e-mail ou telefone. Isso retorna `409:email_is_registered_already` ou `409:phone_is_registered_already`.
- **Validade do token de criação**: o JWT da criação é válido por **120 minutos**. Depois que expirar, gere um novo link aqui em vez de reutilizar a URL original.
- **Não é uma URL de retomada**: [`GET /v2/app-registrations/{id}`](/verifik-pt/resources/app-registrations/retrieve-an-app-registration) e [`PUT /{id}/sync`](/verifik-pt/resources/app-registrations/sync-app-registration-status) não geram uma URL hospedada de continuação. `smartLink` no objeto App Registration é o produto OneTimeLink (`link.verifik.co`), não este fluxo.
- **Autorização**: tokens de sessão da pessoa cadastrada não podem chamar este endpoint. Use o token de API do cliente proprietário do projeto.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/app-registrations/{id}/resend-link
```

- Parâmetros de caminho: `id`
- Parâmetros do corpo: `sendEmail`, `recipientEmail`
