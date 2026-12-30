# 문서 파일 삭제

> 검증 결과는 유지하면서 DigitalOcean Spaces에 저장된 문서 이미지를 삭제합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/data-retention/delete-document-validation-files/

### Endpoint

**DELETE** `https://api.verifik.co/v2/document-validations/{id}/files`

단일 검증 레코드의 문서 앞면 및 뒷면 이미지 파일을 스토리지에서 영구 제거합니다. 검증 메타데이터, 상태, 점수는 청구 및 보고용으로 유지됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 문서 검증 레코드의 고유 식별자 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6add0c680b29eb28766c82ce",
    "status": "ACTIVE_BUT_UNVERIFIED",
    "documentType": "CC",
    "files": [],
    "url": null,
    "backUrl": null,
    "hasFrontImage": false,
    "hasBackImage": false,
    "retention": {
      "purgedAt": "2026-10-26T22:30:00.000Z",
      "purgeReason": "manual_delete"
    }
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Document validation not found",
  "code": "NotFound"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v2/document-validations/{id}/files
```

- 경로 매개변수: `id`
