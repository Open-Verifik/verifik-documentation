# Delete a Biometric Validation

> Permanently delete a Biometric Validation record and unlink its associated App Registration and Person via DELETE /v2/biometric-validations/{id}.
> Canonical docs: https://docs.verifik.co/resources/delete-a-biometric-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/biometric-validations/{id}`

Permanently deletes the Biometric Validation associated with an App Registration and cleanly unlinks both the biometricValidation and person references so the user can re-enroll or be purged.

- Permanent irreversible delete
- Unlinks AppRegistration & Person

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 24-character hexadecimal ObjectId of the App Registration / Biometric Validation to delete. Example: `674de8df21c72be3cc42b8a7`. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Sample Responses

#### 200 OK

Biometric Validation deleted and unlinked from the App Registration.

```json
{
  "data": {
    "deleted": true,
    "_id": "674de8df21c72be3cc42b8a7"
  }
}
```

#### 403 Forbidden

Token lacks required `appRegistrationId` claim or delete permission.

```json
{
  "code": "Forbidden",
  "message": "access_denied"
}
```

#### 404 Not Found

Associated App Registration or Biometric Validation not found.

```json
{
  "code": "NotFound",
  "message": "appRegistration_not_found"
}
```

> **WARNING: Permanent action**
Deleting a Biometric Validation permanently removes the biometric record and clears the `biometricValidation` link on the associated `AppRegistration`.

Plaintext Markdown Reference

### Endpoint

```
DELETE https://api.verifik.co/v2/biometric-validations/{id}
```

- Headers: `Accept: application/json`, `Authorization: Bearer <token>`
- Path params: `id` (required).
