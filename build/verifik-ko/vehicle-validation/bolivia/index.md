# 🇧🇴 볼리비아 — 차량 정보

> 번호판으로 볼리비아 차량 정보를 조회하는 차량 검증 서비스입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/bolivia/

### Endpoint

**GET** `https://api.verifik.co/v2/bo/vehicle`

번호판(plate)으로 볼리비아 차량을 조회합니다. 차량 상세·등록 정보 등을 반환하여 차량 검증 및 컴플라이언스에 활용할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 조회할 차량 번호판. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "Policy": "180680443",
    "brand": "BAJAJ",
    "clase": "MOTOCICLETA - TRABAJO",
    "declaratory": "GRAL. SAAVEDRA",
    "plate": "1234ZYL",
    "service": "PARTICULAR",
    "type": "BOXER 150"
  },
  "signature": {
    "dateTime": "July 26, 2024 4:55 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ZX35K"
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

본 서비스는 번호판으로 볼리비아에 등록된 차량의 상세 정보를 조회합니다. 보험 증권 번호, 브랜드, 등급(예: 업무용 오토바이), 등록지, 서비스 유형(예: 자가용), 모델 등을 반환합니다.

## 기능

- **차량 정보 조회**: 볼리비아 차량 등록부에서 상세 정보를 가져옵니다.
- **번호판 검증**: 국내 등록 번호판을 조회합니다.
- **보험 정보**: 차량 보험 증권 번호를 조회합니다.
- **차량 분류**: 등급(예: 업무용 오토바이) 등 상세 정보를 제공합니다.
- **등록지**: 등록 관할 정보에 접근합니다.
- **서비스 유형**: 자가용·상업용 등 구분을 확인합니다.
- **브랜드·모델**: 제조사 및 모델 정보를 조회합니다.
- **다국어 샘플**: JavaScript, Python, PHP, Swift 예제 제공
- **실시간 데이터**: 최신 차량 정보에 접근합니다.
- **오류 처리**: 다양한 시나리오에 대한 오류 응답을 반환합니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/bo/vehicle
```

- Query params: `plate`
