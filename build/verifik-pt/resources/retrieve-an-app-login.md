# Consultar um login de aplicativo

> Obtenha um único registro de login de aplicativo pelo ID, com campos populados opcionais
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-an-app-login/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins/{id}`

Obtenha um único registro de login de aplicativo pelo ID, com campos populados opcionais

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | O ID único do registro de login de aplicativo que você deseja obter |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | Array que especifica quais campos de validação popular (por exemplo, biometricValidation) |

### Example Path Parameters

```json
{
  "id": "66e464acbad79f3a380d408f"
}
```

### Example Query

```json
{
  "populates[]": [
    "biometricValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "66e464acbad79f3a380d408f",
    "client": "613375a1eab2fe08527f81e2",
    "name": "",
    "status": "pending",
    "project": "6266193db77ccc8111730c90",
    "projectFlow": "658ed28b0990f300134d7b78",
    "type": "faceliveness",
    "biometricValidation": "66e464acbad79f3a380d408d",
    "accessControlLog": "66e464acbad79f3a380d4090",
    "updatedAt": "2024-09-13T16:13:32.942Z",
    "createdAt": "2024-09-13T16:13:32.942Z",
    "__v": 0
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/app-logins/{id}
```

- Parâmetros de caminho: `id`
- Parâmetros de consulta: `populates[]`
