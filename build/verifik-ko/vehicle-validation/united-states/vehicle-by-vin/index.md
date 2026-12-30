# 🇺🇸 미국 - VIN별 차량 조회

> 17자리 VIN으로 미국 차량 검증(NHTSA 디코딩)
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/united-states/vehicle-by-vin/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle-by-vin`

vin 쿼리 매개변수(정확히 17자)를 사용해 미국 차량을 VIN으로 디코딩합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Yes | — | 17자리 VIN(문자와 숫자, 공백 없음). Example: `1G3AK47A7CM535209`. |

### Example Query

```json
{
  "vin": "1G3AK47A7CM535209"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "make": "OLDSMOBILE",
    "model": "Cutlass",
    "modelYear": "1982",
    "vehicleType": "PASSENGER CAR",
    "vin": "1G3AK47A7CM535209"
  },
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "KFOFL"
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
  "message": "Validation error message for VIN."
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

이 서비스는 미국 시장 차량의 **17자리 차량 식별 번호(VIN)** 를 디코딩하고 NHTSA VPIC 형식 데이터에서 가져온 구조화된 차량 속성(제조사, 모델, 연식, 엔진, 차체 유형 및 관련 필드)을 반환합니다.

## 기능

- **VIN 디코딩**: 17자리 VIN 검증 및 디코딩
- **NHTSA 기준 데이터**: 제공되는 경우 구조화된 기술 및 설명 필드
- **번호판 조회와의 일관성**: 해당되는 경우 미국 번호판 엔드포인트와 동일한 정규화된 차량 객체 구조

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/usa/vehicle-by-vin
```

- 쿼리 매개변수: `vin`
