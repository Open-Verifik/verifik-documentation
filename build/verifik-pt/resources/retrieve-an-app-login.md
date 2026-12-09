# Retrieve an App Login

> Retrieve a single app login record by its ID with optional populated fields
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/retrieve-an-app-login/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins/{id}`

Retrieve a single app login record by its ID with optional populated fields

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique ID of the app login record you want to retrieve |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | An array specifying which validation fields to populate (e.g., biometricValidation) |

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

- Path params: `id`
- Query params: `populates[]`
