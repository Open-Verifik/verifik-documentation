# 🇦🇷 아르헨티나 — 차량 v3

> 번호판으로 아르헨티나 차량 상세 정보(차량 식별자, 활성 보험 상태, 기술 시트 데이터 등)를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/argentina/vehicle-v3/

### Endpoint

```
GET https://api.verifik.co/v3/ar/vehicle
```

이 엔드포인트를 사용하여 번호판으로 아르헨티나 차량 상세 정보를 조회합니다. 응답에는 엔진 번호, 섀시, 브랜드, 모델, 연식, 색상, 차량 유형, 활성 보험 상태 및 기술 시트 필드(가능한 경우)가 포함됩니다.

### Headers

| Name          | Value              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| 이름 | 유형 | 필수 | 설명 |
| ---- | ---- | -------- | ----------- |
| `plate` | string | **Yes** | 메르코수르 형식 `AA-123-BB` (`AA123BB`로 전송, 공백 및 구두점 없음). |

### Request

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v3/ar/vehicle', {
  params: { plate: 'AA123BB' },
  headers: {
    Accept: 'application/json',
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});

console.log(data);
```

#### Python

```python
import os
import requests

url = "https://api.verifik.co/v3/ar/vehicle"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "AA123BB"}
response = requests.get(url, headers=headers, params=params)
print(response.json())
```

### Response

#### 200

```json
{
  "data": {
    "brand": "TOYOTA",
    "chassis": "AR10000001CH",
    "color": "BLANCO",
    "engineNumber": "AR10000001M",
    "isActivePolicyFound": false,
    "model": "COROLLA 2020",
    "modelGroup": "COROLLA",
    "plate": "AA123BB",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.6L",
        "fuel": "NAFTA",
        "powerHp": "110"
      },
      "performance": {
        "cityConsumption": "10 km/L",
        "highwayConsumption": "14 km/L"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5"
      }
    },
    "type": "AUTOMOVIL",
    "year": "2020"
  },
  "signature": {
    "dateTime": "July 1, 2026 10:00 AM",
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

### 응답 필드

| 필드 | 유형 | 설명 |
| ----- | ---- | ----------- |
| `plate` | string | 정규화된 차량 번호판. |
| `engineNumber` | string \| null | 가능한 경우 엔진 번호. |
| `chassis` | string \| null | 가능한 경우 섀시 식별자. |
| `year` | string \| null | 차량 연식. |
| `brand` | string \| null | 차량 브랜드. |
| `modelGroup` | string \| null | 모델군. |
| `model` | string \| null | 모델/버전 라벨. |
| `color` | string \| null | 등록 색상. |
| `type` | string \| null | 차량 유형. |
| `isActivePolicyFound` | boolean | 활성 보험이 발견되었는지 여부. |
| `technicalSheet` | object \| null | 가능한 경우 기술 시트 데이터. |

### Notes

- 일치하는 기술 데이터가 없으면 `technicalSheet`는 `null`이거나 부분적으로 채워질 수 있습니다.
- 서비스는 조회 전에 번호판 대소문자를 정규화합니다.
