# Get App Registration

> Retrieve a specific app registration by ID
> Canonical docs: https://docs.verifik.co/verifik-pt/resources/app-registrations/retrieve-an-app-registration/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations/{id}`

Retrieve detailed information about a specific app registration by its ID. You can populate related objects like validations, project, and project flow.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | The unique identifier of the app registration |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `populates[]` | `array` | No | — | Populate related objects. Available: project, projectFlow, emailValidation, phoneValidation, biometricValidation, documentValidation, informationValidation, person, face, documentFace, compareFaceVerification, cryptoValidation, formSubmittion, signature, accessControlLog |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Example Query

```json
{
  "populates[]": [
    "project",
    "projectFlow",
    "emailValidation"
  ]
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "674de8df21c72be3cc42b8a7",
    "client": "507f1f77bcf86cd799439013",
    "project": {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Example Project"
    },
    "projectFlow": {
      "_id": "507f1f77bcf86cd799439015",
      "type": "onboarding",
      "target": "personal"
    },
    "status": "ONGOING",
    "email": "user@example.com",
    "phone": "1234567890",
    "countryCode": "+1",
    "currentStep": "1",
    "language": "en",
    "emailValidation": {
      "_id": "674de8df21c72be3cc42b8a8",
      "email": "user@example.com",
      "status": "validated"
    },
    "phoneValidation": {
      "_id": "674de8df21c72be3cc42b8a9",
      "phone": "1234567890",
      "status": "validated"
    },
    "biometricValidation": null,
    "documentValidation": null,
    "informationValidation": {
      "_id": "674de8df21c72be3cc42b8a10",
      "fullName": "John Doe",
      "firstName": "John",
      "lastName": "Doe"
    },
    "createdAt": "2024-12-02T17:05:36.788Z",
    "updatedAt": "2024-12-02T17:05:36.788Z"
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

#### 404

```json
{
  "message": "AppRegistration_not_found",
  "code": "NotFound"
}
```

### Reading face-comparison scores (SmartEnroll)

There is **no** public `GET /v2/face-verifications/:id` (or similar) to load a FaceVerification by id alone. After a hosted face compare, the score lives on the linked `FaceVerification` document referenced by `compareFaceVerification` on the app registration.

```
GET https://api.verifik.co/v2/app-registrations/{id}?populates[]=compareFaceVerification
```

The populated object includes fields such as `result.score`, `result.passed`, `result.compare_min_score`, and `comparedAt`. FaceVerification records use a TTL of about **90 days** in production (shorter in development); after expiry the populate may be empty even if the app registration remains.

### Notes

- **Populates**: Use `populates[]` query parameter to include related objects in the response. This reduces the need for additional API calls.
- **No continuation URL**: This response does not include a hosted resume `link`. Use [Resend an App Registration Link](/resources/app-registrations/resend-an-app-registration-link) when the user needs to continue SmartEnroll.
- **Token Access**: When using an app registration token, you can access your own registration by using the `/me` endpoint or by omitting the ID.
- **Status Values**: Status can be `STARTED`, `ONGOING`, `COMPLETED`, `COMPLETED_WITHOUT_KYC`, `FAILED`, `NEEDS_MANUAL_VERIFICATION`, or `EXPIRED`.
- **Related Objects**: Populated objects include full details instead of just identifier references.

Referência Markdown em texto simples

### Endpoint

```
GET https://api.verifik.co/v2/app-registrations/{id}
```

- Path params: `id`
- Query params: `populates[]`
