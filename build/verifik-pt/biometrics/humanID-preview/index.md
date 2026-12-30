# Prévia do HumanID

> Examine um HumanID para ver seus metadados e configuração sem realizar verificação biométrica
> Canonical docs: https://docs.verifik.co/verifik-pt/biometrics/humanID-preview/

### Endpoint

**POST** `https://api.verifik.co/v2/human-id/preview`

Consulte publicData, passwordLayer e requireLiveness de um token HumanID sem realizar verificação biométrica nem consumir créditos.

- Consulta gratuita (0 créditos)
- Nenhuma verificação biométrica realizada

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `humanID` | `string` | Yes | — | O token HumanID criptografado a ser examinado. Example: `AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFF...`. |
| `os` | `string` | No | — | Indicação opcional do sistema operacional (`DESKTOP`, `ANDROID`, `IOS`). Values: `DESKTOP`, `ANDROID`, `IOS`. |
| `verifierKey` | `string` | No | — | Chave de verificador opcional para validação adicional. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "humanID": "AudwN6Jmxms3tEOYQg5fyZCEYLwiDuFFheQfYTmKQCUAJ99y4MWI..."
}
```

### Sample Responses

#### 200 OK

Metadados públicos e configuração de segurança do HumanID.

```json
{
  "data": {
    "passwordLayer": "WithPassword",
    "publicData": {
      "role": "verified_member",
      "country": "CO",
      "kycTier": "level_2"
    },
    "requireLiveness": true
  }
}
```

#### 401 Unauthorized

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 409 MissingParameter

```json
{
  "message": "\"humanID\" is required",
  "code": "MissingParameter"
}
```

## Notas

- `passwordLayer` indica se uma senha é obrigatória (`WithPassword` ou `WithoutPassword`).
- Os `metadata` privados permanecem criptografados e nunca são retornados por `preview`.
- Nenhum crédito é cobrado por chamadas de pré-visualização.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/human-id/preview
```

- Cabeçalhos: `Content-Type: application/json`, `Authorization: Bearer <token>`
- Corpo obrigatório: `humanID`. Opcional: `os`, `verifierKey`.
