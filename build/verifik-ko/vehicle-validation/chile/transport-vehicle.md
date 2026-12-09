# 🇨🇱 칠레 — 대중교통 차량

> GET /v2/cl/transport-vehicle로 칠레 대중교통 RNT를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/chile/transport-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/transport-vehicle`

GET /v2/cl/transport-vehicle로 칠레 대중교통 RNT를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Chilean license plate. Example: `BBCC12`. |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

칠레 대중교통 차량 검증 서비스는 **RNT** 등록을 조회하여 버스 등 대중교통 번호판의 운영자, 서비스 및 차량 정보를 확인할 수 있습니다.

## 대중교통 차량 조회

### 참고

- Sandbox: plates `BBCC12`–`BBCC21`; `ERR404` → 404.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

- Query params: `plate`
