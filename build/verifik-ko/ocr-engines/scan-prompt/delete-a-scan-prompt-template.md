# Scan Prompt 템플릿 삭제

> Scan Prompt 템플릿을 삭제합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/ocr-engines/scan-prompt/delete-a-scan-prompt-template/

### Endpoint

**DELETE** `https://api.verifik.co/v2/ocr/scan-prompt/template/{id}`

클라이언트 소유의 Scan Prompt 템플릿을 영구적으로 삭제합니다. 시스템 템플릿은 클라이언트 토큰으로 삭제할 수 없습니다.

- 영구 삭제
- 시스템 템플릿 보호

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 삭제할 템플릿의 고유 ObjectId. Example: `template_id_123`. |

### Example Path Parameters

```json
{
  "id": "template_id_123"
}
```

### Sample Responses

#### 200 OK

삭제된 템플릿 확인 정보.

```json
{
  "data": {
    "_id": "template_id_123",
    "name": "Custom CC Template",
    "deleted": true
  }
}
```

#### 403 Forbidden

시스템 템플릿을 삭제하려고 했습니다.

```json
{
  "code": "FORBIDDEN",
  "message": "Clients cannot delete system templates"
}
```

#### 404 Not Found

템플릿을 찾을 수 없습니다.

```json
{
  "code": "NOT_FOUND",
  "message": "Template not found"
}
```

## 기능

- **템플릿 삭제**: 템플릿을 영구 삭제
- **접근 제어**: 클라이언트는 자신의 템플릿만 삭제할 수 있습니다
- **시스템 템플릿 보호**: 클라이언트는 시스템 템플릿을 삭제할 수 없습니다
- **안전한 삭제**: 삭제 전에 템플릿 소유권 확인

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v2/ocr/scan-prompt/template/{id}
```

- 헤더: `Accept: application/json`, `Authorization: Bearer <token>`
- 경로 매개변수: `id` (필수).
