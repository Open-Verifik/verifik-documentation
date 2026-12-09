# 🇨🇴 콜롬비아 — SIGEP 공무원 검색 (이름)

> 전체 이름으로 콜롬비아 SIGEP 공직·계약자 디렉터리를 검색합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/sigep-public-servant-by-name/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sigep/name`

fullName 쿼리로 SIGEP 디렉터리를 검색합니다. 문서 번호가 있으면 SIGEP (문서번호)를 사용하세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Yes | — | 검색할 전체 이름. Example: `FRANCIA ELENA MARQUEZ MINA`. |

### Example Query

```json
{
  "fullName": "FRANCIA ELENA MARQUEZ MINA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fullName": "FRANCIA ELENA MARQUEZ MINA",
    "legend": "",
    "records": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 27, 2025 8:46 AM"
  },
  "id": "4ROH0"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing fullName\n"
}
```

### 참고(Notes)

- **`fullName`** 이 없으면 **409** 가 흔합니다.
- **200** 이어도 **`records`** 가 비어 있을 수 있습니다.
- SIGEP 원천 장애 시 **409** `Endpoint_out_of_service` 가 나올 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/name
```

- Query params: `fullName`
