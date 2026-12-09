# 페루 — SETARE 아레키파 택시 면허

> GET /v2/pe/vehiculo/setare-arequipa를 통해 페루 아레키파에서 차량이 유효한 SETARE 택시 운행 허가를 보유하고 있는지 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/peru/setare-arequipa/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/setare-arequipa`

페루 아레키파의 공식 시 기록에서 차량 번호판(plate)으로 SETARE 택시 운행 허가 여부를 확인하고 hasActivePermit, latestPermit, permits를 반환합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 조회할 차량 번호판 (공백·하이픈 없는 6자리 영숫자, 예: V3D236). |

### Example Query

```json
{
  "plate": "V3D236"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "hasActivePermit": true,
    "latestPermit": {
      "permitNumber": "24581",
      "manufactureYear": "2021",
      "plate": "ABC10001",
      "permitType": "Definitivo",
      "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
      "issueDate": "2024-03-15",
      "expirationDate": "2029-03-15",
      "status": "Vigente"
    },
    "permits": [
      {
        "permitNumber": "24581",
        "manufactureYear": "2021",
        "plate": "ABC10001",
        "permitType": "Definitivo",
        "companyName": "EMPRESA DE TAXIS AREQUIPA FORMAL S.A.C.",
        "issueDate": "2024-03-15",
        "expirationDate": "2029-03-15",
        "status": "Vigente"
      }
    ],
    "plate": "ABC10001"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### 참고

- `plate`는 공백이나 하이픈 없이 6자리 영숫자로 전달하세요.
- **샌드박스 모드**에서는 `ABC10001`이 유효 허가(`Vigente`), `ABC10002`가 만료 허가(`Vencido`) 예시를 반환합니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/setare-arequipa
```

- Query params: `plate`
