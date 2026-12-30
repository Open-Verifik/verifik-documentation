# Renove seu token (JWT)

> Renove seu token de acesso para estender o período de validade. Este método renova o token de acesso gerado pelos outros endpoints de login, que tem validade de 30 dias.
> Canonical docs: https://docs.verifik.co/verifik-pt/authentication/renew-your-token-jwt/

### Endpoint

**GET** `https://api.verifik.co/v2/auth/session`

Estenda a validade de um token de acesso JWT da Verifik ativo antes da expiração de 30 dias. Envie seu token válido atual no cabeçalho Authorization com origin=refresh e uma duração expiresIn opcional em meses.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `origin` | `string` | No | — | Define o que será feito com o token. Neste caso, a ação será "refresh". |
| `expiresIn` | `number` | No | — | Número que pode ir de 1 até o valor que você desejar. Cada unidade representa um mês, ou seja, 1: 1 mês, 2: dois meses, 100: 100 meses. Example: `120`. |

### Example Query

```json
{
  "origin": "refresh",
  "expiresIn": 120
}
```

### Sample Responses

#### 200

```json
{
  "accessToken": "eyJhbGcpXVCJ9.eyJjbGllbnR...JZCIYiUzNjEaIWxYShWeBaRs",
  "tokenType": "bearer"
}
```

#### 401

```json
{
  "code": "Unauthorized",
  "message": "Invalid or expired token.",
  "signature": {
    "dateTime": "August 31, 2022 3:24 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing Authorization header"
}
```

### Recursos

-   **Renovação de token**: renove tokens de acesso para estender o período de validade
-   **Validade de 30 dias**: tokens estendidos permanecem válidos por 30 dias
-   **Processo simples**: requer apenas o token válido existente
-   **Resposta estruturada**: formato de dados organizado para fácil integração
-   **Várias linguagens de programação**: suporte a JavaScript, Python, PHP e Swift
-   **Tratamento de erros**: respostas de erro completas para diversos cenários

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/auth/session
```

- Parâmetros de consulta: `origin`, `expiresIn`
