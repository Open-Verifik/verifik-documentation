# 생체 검증 삭제

> DELETE /v2/biometric-validations/{id}를 통해 생체 검증 레코드를 영구 삭제하고 App Registration 및 Person 연결을 해제합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/delete-a-biometric-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/biometric-validations/{id}`

앱 등록과 연결된 생체 인증 검증을 영구 삭제하고 biometricValidation 및 person 참조를 모두 깔끔하게 해제하여 사용자가 다시 등록하거나 데이터를 완전히 삭제할 수 있게 합니다.

- 되돌릴 수 없는 영구 삭제
- AppRegistration 및 Person 연결 해제

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 삭제할 앱 등록/생체 인증 검증의 24자리 16진수 ObjectId입니다. Example: `674de8df21c72be3cc42b8a7`. |

### Example Path Parameters

```json
{
  "id": "674de8df21c72be3cc42b8a7"
}
```

### Sample Responses

#### 200 OK

생체 인증 검증이 삭제되고 앱 등록에서 연결 해제되었습니다.

```json
{
  "data": {
    "deleted": true,
    "_id": "674de8df21c72be3cc42b8a7"
  }
}
```

#### 403 Forbidden

토큰에 필수 `appRegistrationId` 클레임 또는 삭제 권한이 없습니다.

```json
{
  "code": "Forbidden",
  "message": "access_denied"
}
```

#### 404 Not Found

연결된 앱 등록 또는 생체 인증 검증을 찾을 수 없습니다.

```json
{
  "code": "NotFound",
  "message": "appRegistration_not_found"
}
```

> **WARNING: 영구 작업**
생체 인증 검증을 삭제하면 생체 인증 레코드가 영구 제거되고 연결된 `AppRegistration`의 `biometricValidation` 링크가 지워집니다.

일반 텍스트 Markdown 참조

### Endpoint

```
DELETE https://api.verifik.co/v2/biometric-validations/{id}
```

- 헤더: `Accept: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id` (필수).
