# Update a Document Validation

> Update an existing document validation record
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/update-a-document-validation/

### Endpoint

**PUT** `https://api.verifik.co/v2/document-validations/{id}`

Method for updating an existing Document Validation. To make the service work, the _id parameter is required, which is generated when a Document Validation is created correctly.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | Unique id path parameter. |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `status` | `string` | No | — | Update the validation status |
| `documentData` | `object` | No | — | Update document data fields |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### Error

```json
{
  "error": "Method not allowed",
  "message": "method_not_set"
}
```

> **WARNING**
The Document Validation update functionality is currently not implemented in the system. This endpoint will return a "method_not_set" error if called.

### Important Notes

* **Update Not Available**: The Document Validation update functionality is currently not implemented in the system.
* **Alternative Methods**: To modify document validation data, you may need to:
  * Create a new Document Validation record
  * Use the name validation endpoint (`PUT /document-validations/{id}/validate`) for specific validation updates
  * Contact support for manual updates if required

### Important Notes

* **Update Not Available**: The Document Validation update functionality is currently not implemented in the system.
* **Alternative Methods**: To modify document validation data, you may need to:
  * Create a new Document Validation record
  * Use the name validation endpoint (`PUT /document-validations/{id}/validate`) for specific validation updates
  * Contact support for manual updates if required
- **Alternative Methods**: Suggestions for update alternatives
- **Multiple Languages**: Support for JavaScript, Python, PHP, and Swift
- **Error Handling**: Appropriate error response for unimplemented method
- **Complete Documentation**: Detailed information about limitations and alternatives

Referência Markdown em texto simples

### Endpoint

```
PUT https://api.verifik.co/v2/document-validations/{id}
```

- Path params: `id`
- Body params: `status`, `documentData`
