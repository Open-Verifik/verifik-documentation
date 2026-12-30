# 문서 검증 삭제

> 특정 문서 검증 레코드를 영구 제거합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/delete-a-document-validation/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}`

Verifik 계정에서 특정 문서 검증 레코드를 영구 삭제합니다. 감사 메타데이터는 유지하고 저장된 문서 이미지만 제거하려면 DELETE /v2/document-validations/{id}/files를 사용하세요.

- 되돌릴 수 없는 영구 삭제
- 테넌트 범위

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 영구 제거할 문서 검증의 고유 ObjectId입니다. Example: `document_validation_123456789`. |

### Example Path Parameters

```json
{
  "id": "document_validation_123456789"
}
```

### Sample Responses

#### 200 OK

문서 검증이 삭제되었습니다.

```json
{
  "success": true,
  "message": "Document validation deleted successfully",
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 Not Found

```json
{
  "error": "Document validation not found",
  "message": "DOCUMENT_VALIDATION_NOT_FOUND"
}
```

#### 401 Unauthorized

```json
{
  "error": "Unauthorized",
  "message": "UNAUTHORIZED"
}
```

> **WARNING: 영구 삭제**
이 작업은 되돌릴 수 없으며 관련 앱 등록이나 프로젝트 플로우 레코드에 영향을 줄 수 있습니다. 삭제하기 전에 감사 데이터를 내보내는 것이 좋습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v2/document-validations/{id}
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id` (필수).
