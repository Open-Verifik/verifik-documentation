# 🇨🇴 콜롬비아 — SIGEP 공문서 조회 (by document)

> CC 또는 NIT로 콜롬비아 공직·계약자 SIGEP 정보를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/sigep-public-servant-by-number/

### Endpoint

**GET** `https://api.verifik.co/v2/co/sigep/number`

documentType 과 documentNumber 로 SIGEP 디렉터리를 조회합니다. 이름만으로 검색하려면 SIGEP (이름) 을 사용하세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC 또는 NIT (API 검증). |
| `documentNumber` | `string` | Yes | — | 공백·구두점 없이. Example: `34503110`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "34503110"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "fullName": "FRANCIA ELENA MARQUEZ MINA",
    "documentType": "CC",
    "documentNumber": "34503110",
    "records": [],
    "legend": ""
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 27, 2025 8:49 AM"
  },
  "id": "VMH0I"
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
  "message": "documentType must be one of: [CC,NIT]"
}
```

### 참고(Notes)

- **`documentType`** 은 **`CC`** / **`NIT`** 만 허용됩니다(UI에 다른 값이 보일 수 있음).
- 디렉터리에 없으면 **200**에 빈 **`records`** 와 **`legend`** 가 올 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/sigep/number
```

- Query params: `documentType`, `documentNumber`
