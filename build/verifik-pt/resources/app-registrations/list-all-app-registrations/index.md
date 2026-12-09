# List App Registrations

> Retrieve all app registrations with optional filtering and pagination
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/list-all-app-registrations/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations`

Retrieve a paginated list of all app registrations associated with the authenticated user. You can filter by status, project, and other criteria.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | Page number (default: 1) |
| `limit` | `integer` | No | `10` | Number of items per page (default: 10, max: 100) |
| `wherestatus` | `string` | No | — | Filter by status (STARTED, ONGOING, COMPLETED, COMPLETED_WITHOUT_KYC, FAILED, NEEDS_MANUAL_VERIFICATION, EXPIRED) |
| `whereproject` | `string` | No | — | Filter by project ID |
| `whereprojectFlow` | `string` | No | — | Filter by project flow ID |
| `instatus` | `array` | No | — | Filter by multiple statuses (["ONGOING", "COMPLETED"]) |
| `populates[]` | `array` | No | — | Populate related objects. Available: project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "where_status": "ONGOING"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "ONGOING",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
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
  "message": "Invalid parameter: limit must be between 1 and 100",
  "code": "MissingParameter"
}
```

### Notes

-   **Pagination**: Use `page` and `limit` parameters to navigate through results. Default limit is 10 items per page, maximum is 100.
-   **Filtering**: Combine multiple query parameters to filter results. Example: `?where_status=ONGOING&where_project=507f1f77bcf86cd799439011`
-   **Multiple Statuses**: Use `in_status` as an array to filter by multiple statuses: `?in_status[]=ONGOING&in_status[]=COMPLETED`
-   **Response Metadata**: The response includes `total` (total count), `limit`, `page`, and `pages` for pagination control.
-   **Populates**: Use `populates[]` to include related objects in the response, reducing the need for additional API calls.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/app-registrations
```

- Query params: `page`, `limit`, `wherestatus`, `whereproject`, `whereprojectFlow`, `instatus`, `populates[]`
