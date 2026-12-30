# Criar um novo token e revogar os anteriores

> Crie um novo token e revogue todos os tokens anteriores por segurança
> Canonical docs: https://docs.verifik.co/verifik-pt/authentication/create-new-token-and-revoke-previous-tokens/

### Endpoint

**POST** `https://api.verifik.co/v2/auth/renew-and-revoke`

Expira todos os tokens anteriores e emite um novo JWT da Verifik válido por 30 dias, usando seu token ativo atual.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Sample Responses

#### 200

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

## Expirar e renovar o token (POST)

Este serviço executa duas ações:

1. Expira todos os tokens gerados anteriormente com qualquer um dos outros serviços mencionados.
2. Cria um token totalmente novo. Ele expira em 30 dias, como um token normal da Verifik.

Basta fornecer um token válido, e o serviço faz o resto. Depois de usar este serviço, o único token utilizável será o gerado por ele.

**Use este serviço se achar que um dos seus tokens está sendo usado por outra pessoa, ou se não tiver certeza de que você e sua equipe são os únicos usando os serviços da Verifik.**

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```
