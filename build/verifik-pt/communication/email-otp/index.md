# OTP por e-mail

> Envie por POST um código de uso único por e-mail. A rota real é POST /v2/communication/email.
> Canonical docs: https://docs.verifik.co/verifik-pt/communication/email-otp/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/email`

Um envio bem-sucedido devolve a validação de e-mail com estado sent. Confirme o código com o endpoint de validação de e-mail que o projeto já usa.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `project` | `string` | Yes | — | Id do projeto dono do OTP de e-mail. Example: `project_id`. |
| `validationMethod` | `string` | Yes | — | manual ou verificationCode. |
| `email` | `string` | Yes | — | Caixa que recebe o código. Um endereço inválido é 409. Example: `person@example.com`. |
| `type` | `string` | Yes | — | validation, login, onboarding ou oneTimeLink. |

### Example Request Body

```json
{
  "project": "project_id",
  "validationMethod": "verificationCode",
  "email": "person@example.com",
  "type": "validation"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "email": "person@example.com",
    "status": "sent",
    "type": "validation",
    "validationMethod": "verificationCode"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Parâmetro ausente)

```json
{
  "code": "MissingParameter",
  "message": "\"project\" is required"
}
```

#### 404 (Não encontrado)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (Não autorizado)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (Fonte indisponível)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**OTP por e-mail** envia um código de uso único. O método real é **POST** `https://api.verifik.co/v2/communication/email`, não GET. O corpo exige `project`, `validationMethod` (`manual` ou `verificationCode`), `email` e `type` (`validation`, `login`, `onboarding` ou `oneTimeLink`). Campos opcionais: `expiresAt`, `redirectUrl`, `webhookUrl`, `identityUrl`, `requires2FA`, `ipAddress` e `language`.

## O que a chamada devolve

- `email` e `status`
- `type` e `validationMethod`

## Casos de uso

- Envie um código de acesso a uma caixa.
- Inicie uma admissão que segue por e-mail.
- Anexe um webhook do estado de entrega.

---

## Referência da API

### Notas

- Esta rota é POST, não GET.
- `project`, `validationMethod`, `email` e `type` são obrigatórios.
- Um endereço que não é e-mail é 409.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | o corpo de exemplo | 200 quando o código é enviado. |
| Valor obrigatório ausente | Omita `project` | 409 MissingParameter. |
| Valor desconhecido | `email: "not-an-email"` | 409 se o formato do e-mail for inválido. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/communication/email
```

- Parâmetros do corpo: `project`, `validationMethod`, `email`, `type`
