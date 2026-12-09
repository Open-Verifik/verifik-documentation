# Create a Collection

> Create a new collection for storing faces generated using Verifik's Life Detection services. Collections are required for the majority of biometric services.
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/create-a-collection/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/collections`

Create a new collection for storing faces generated using Verifik's Life Detection services. Collections are required for the majority of biometric services.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | — | Display name for the collection Example: `Test Example`. |
| `description` | `string` | No | — | Optional description Example: `Example on how to create a collection`. |

### Example Request Body

```json
{
  "name": "Test Example",
  "description": "Example on how to create a collection"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "__v": 0,
    "_id": "65175da13e81e4fabc12345",
    "code": "dac2c81b-96a6-4f19-ab54-d1a72d55b64b",
    "name": "Test Example",
    "client": "65175da13e81e4fabc12345",
    "deleted": false,
    "createdAt": "2023-09-29T23:28:33.894Z",
    "updatedAt": "2023-09-29T23:28:33.894Z",
    "description": "Example on how to create a collection"
  }
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "Validation message from server",
  "code": "MissingParameter"
}
```

#### 400

```json
{
  "error": "Invalid request"
}
```

### Notes

- **Authentication**: Send a valid bearer token; the new collection is associated with your client.
- **Name**: `name` is required; `description` is optional but recommended for organization.
- **Errors**: `409` / `MissingParameter` typically indicates missing or invalid body fields per API validation.

Referência Markdown em texto simples

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/collections
```

- Body params: `name`, `description`
