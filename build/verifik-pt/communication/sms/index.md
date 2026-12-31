# Mensageria SMS

> Envie por POST um código SMS de uso único. A rota fixa phoneGateway em sms.
> Canonical docs: https://docs.verifik.co/verifik-pt/communication/sms/

### Endpoint

**POST** `https://api.verifik.co/v2/communication/sms`

Um envio bem-sucedido devolve phoneGateway sms e estado sent. A cobrança ocorre quando o OTP é entregue.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <seutoken>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phone` | `string` | Yes | — | Só o número nacional. Não inclua o indicativo. Example: `3001234567`. |
| `countryCode` | `string` | Yes | — | Indicativo que começa com +. Example: `+57`. |
| `title` | `string` | No | — | Nome de remetente opcional, de 1 a 15 caracteres. Example: `ACME`. |
| `language` | `string` | No | — | Idioma opcional do modelo. Example: `es`. |

### Example Request Body

```json
{
  "phone": "3001234567",
  "countryCode": "+57"
}
```

### Sample Responses

#### 200 (Registro encontrado)

```json
{
  "data": {
    "phone": "3001234567",
    "countryCode": "+57",
    "phoneGateway": "sms",
    "status": "sent"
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
  "message": "\"phone\" is required"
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

**Mensageria SMS** é **POST** `https://api.verifik.co/v2/communication/sms`, não GET. O corpo exige `phone` e `countryCode` (um indicativo que começa com `+`). A rota fixa `phoneGateway` em `sms`, então não envie esse campo. `title` opcional tem de 1 a 15 caracteres e `language` escolhe o texto. Tokens do dono da conta podem chamá-la. Um usuário staff precisa da permissão de execução do Smart Tools.

## O que a chamada devolve

- `phone` e `countryCode`
- `phoneGateway` em `sms`
- `status`

## Casos de uso

- Envie um código de acesso por SMS.
- Use um número nacional mais o indicativo.
- Deixe a rota escolher o gateway SMS.

---

## Referência da API

### Notas

- Esta rota é POST, não GET.
- `phone` e `countryCode` são obrigatórios. `countryCode` deve começar com `+`.
- Não envie `phoneGateway`; a rota o fixa em `sms`.
- Envie um JWT Bearer no cabeçalho `Authorization`.
- O JSON de exemplo ilustra os campos. Uma chamada real devolve o registro dos valores enviados.
- Não envie um indicador de bypass de cache. Esta página documenta apenas os parâmetros de cliente.

---

## Sandbox

| Cenário | Parâmetros | Resultado |
| :--- | :--- | :--- |
| Registro na fonte | `phone: "3001234567"`, `countryCode: "+57"` | 200 quando o OTP SMS é enviado. |
| Valor obrigatório ausente | Omita `phone` | 409 MissingParameter. |
| Valor desconhecido | `countryCode: "57"` | 409 se countryCode não começar com +. |

401 quando o token Bearer está ausente ou é rejeitado.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/communication/sms
```

- Parâmetros do corpo: `phone`, `countryCode`, `title`, `language`
