# 등록자 데이터 삭제(삭제권)

> GDPR 및 Habeas Data에 따라 등록자의 모든 KYC 이미지, 셀피, 개인 식별 정보를 영구 삭제합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/data-retention/delete-app-registration-data/

### Endpoint

**DELETE** `https://api.verifik.co/v2/app-registrations/{id}/data`

단일 등록에 대한 삭제권(GDPR / Ley 1581) 요청을 실행합니다. 연결된 모든 문서 이미지, 얼굴 셀피, 개인 데이터(이름, 날짜, 문서 번호, 원본 및 암호화된 OCR)가 DigitalOcean Spaces와 MongoDB에서 영구 삭제됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 앱 등록 레코드의 고유 식별자 |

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
    "status": "COMPLETED",
    "client": "6266193db77ccc8111730c90",
    "project": "6266193db77ccc8111730c91",
    "retention": {
      "purgedAt": "2026-10-26T22:35:00.000Z",
      "purgeReason": "right_to_erasure"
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
  "message": "App registration not found",
  "code": "NotFound"
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v2/app-registrations/{id}/data
```

- 경로 매개변수: `id`
