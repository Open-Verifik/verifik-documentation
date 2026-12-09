# OTP por e-mail

> Envie por POST um código de uso único por e-mail. A rota real é POST /v2/communication/email.
> Canonical docs: https://docs.verifik.co/verifik-pt/communication/email-otp/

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

### Endpoint

```http
POST https://api.verifik.co/v2/communication/email
```

Um envio bem-sucedido devolve a validação de e-mail com estado `sent`. Confirme o código com o endpoint de validação de e-mail que o projeto já usa.

### Headers

| Nome | Valor | Descrição |
| :--- | :--- | :--- |
| Content-Type | `application/json` | Formato da solicitação |
| Accept | `application/json` | Formato da resposta |
| Authorization | `Bearer <seu_token>` | JWT do cliente |

### Parameters

| Nome | Tipo | Obrigatório | Exemplo | Descrição |
| :--- | :--- | :--- | :--- | :--- |
| `project` | string | **Sim** | `project_id` | Id do projeto dono do OTP de e-mail. |
| `validationMethod` | string | **Sim** | `verificationCode` | `manual` ou `verificationCode`. |
| `email` | string | **Sim** | `person@example.com` | Caixa que recebe o código. Um endereço inválido é 409. |
| `type` | string | **Sim** | `validation` | `validation`, `login`, `onboarding` ou `oneTimeLink`. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "POST",
  url: "https://api.verifik.co/v2/communication/email",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
  data: {
    "project": "project_id",
    "validationMethod": "verificationCode",
    "email": "person@example.com",
    "type": "validation"
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/communication/email"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
payload = {
    "project": "project_id",
    "validationMethod": "verificationCode",
    "email": "person@example.com",
    "type": "validation",
}

response = requests.post(url, headers=headers, json=payload)
print(response.json())
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/communication/email" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"project":"project_id","validationMethod":"verificationCode","email":"person@example.com","type":"validation"}'
```

---

### Response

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

---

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
| Registro na fonte | the example body | 200 quando o código é enviado. |
| Valor obrigatório ausente | Omit `project` | 409 MissingParameter. |
| Valor desconhecido | `email: "not-an-email"` | 409 se o formato do e-mail for inválido. |

401 when the bearer token is missing or rejected.
