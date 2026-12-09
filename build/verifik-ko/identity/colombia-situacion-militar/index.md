# 🇨🇴 콜롬비아 — 군 복무(징병) 상태

> 콜롬비아 시민증(CC) 번호로 군 복무(situación militar) 상태를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/colombia-situacion-militar/

### Endpoint

**GET** `https://api.verifik.co/v2/co/situacion-militar`

쿼리로 documentType=CC 와 documentNumber 를 보냅니다. CC(시민증)만 허용됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 반드시 CC. CE·PPT 등은 이 엔드포인트에서 거절됩니다. |
| `documentNumber` | `string` | Yes | — | 조회할 시민증 번호. Example: `1121329661`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1121329661"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "adress": "출처에 따른 주소 또는 안내 문구",
    "documentNumber": "1121329661",
    "documentType": "CC",
    "fullName": "성 이름",
    "place": "기록상 장소 텍스트",
    "remissSince": "해당 시 날짜 또는 상태 텍스트",
    "state": "군 복무 상황 텍스트"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "April 20, 2026 10:00 AM"
  },
  "id": "ABC12"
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
  "message": "유효성 오류(쿼리 누락 또는 documentType이 CC가 아님)."
}
```

### 참고(Notes)

- **`documentType`** 은 **`CC`** 만 유효합니다. UI에 다른 신분 유형이 보여도 **`CC`** 가 아니면 **409** 가 납니다.
- 필드 내용은 공식 출처·레코드에 따라 달라질 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/situacion-militar
```

- Query params: `documentType`, `documentNumber`
