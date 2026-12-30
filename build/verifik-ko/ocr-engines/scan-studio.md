# Scan Studio

> Scan Studio는 최첨단 광학 문자 인식(OCR) 기술로 스캔한 문서에서 중요한 정보를 매끄럽고 효율적으로 추출하는 솔루션입니다. 고급 OCR 기술을 바탕으로 다양한 스캔 문서의 데이터를 정확하게 추출하고 해석하며, 추출한 정보를 구조화된 OCR 텍스트와 해당 라벨로 제공하여 쉽게 연동하고 사용할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/ocr-engines/scan-studio/

> **WARNING: 지원 중단 예정 — Scan Agent로 마이그레이션하세요**
**Scan Studio는 지원 중단 예정이며 [Scan Agent](/verifik-ko/ocr-engines/scan-agent)(`POST /v2/ocr/scan-agent`)로 대체되었습니다.** 새로운 연동에서는 전 세계 문서에 대한 더 높은 정확도, 기본 제공되는 MRZ 및 콜롬비아 PDF417 바코드 교차 확인, SmartScan 및 문서 라이브니스와의 원활한 연동을 위해 **Scan Agent**를 사용해야 합니다.

### Endpoint

**POST** `https://api.verifik.co/v3/ocr/scan-studio`

레거시 Scan Studio OCR 엔드포인트입니다. 모든 새로운 연동에서는 Scan Agent(POST /v2/ocr/scan-agent)를 사용하세요.

- 지원 중단 — Scan Agent를 사용하세요
- 정규화된 필드 및 신뢰도 점수
- v2 지원 중단(2026년 11월 25일 제거)

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64로 인코딩된 이미지 또는 문서 이미지가 호스팅된 HTTPS URL. Example: `/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=`. |
| `documentType` | `string` | Yes | — | The document type to extract structured OCR fields from. Supported values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. Values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. |

### Example Request Body

```json
{
  "image": "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
  "documentType": "CCVE"
}
```

### Sample Responses

#### 200 OK (v3)

정규화된 값, 경계 다각형, 필드별 신뢰도가 포함된 구조화된 v3 OCR 추출.

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "country": "Venezuela",
    "documentCategory": "ID",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "firstNameMatchPercentage": 0,
    "fullNameMatchPercentage": 0,
    "gender": "Male",
    "imageValidated": false,
    "infoValidationSupported": true,
    "inputMethod": "NOT_SET",
    "lastNameMatchPercentage": 0,
    "namesMatch": false,
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "fields": [
          {
            "id": "0",
            "type": "civilStatus",
            "mentionText": "SOLTERO",
            "confidence": 0.999997,
            "textAnchor": {
              "textSegments": [
                {
                  "startIndex": "167",
                  "endIndex": "174"
                }
              ]
            },
            "pageAnchor": {
              "pageRefs": [
                {
                  "boundingPoly": {
                    "normalizedVertices": [
                      {
                        "x": 0.45555556,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.603211
                      },
                      {
                        "x": 0.45555556,
                        "y": 0.603211
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            "id": "1",
            "type": "dateOfBirth",
            "mentionText": "15/02/1986",
            "confidence": 0.9999982,
            "normalizedValue": {
              "text": "1986-02-15",
              "dateValue": {
                "year": 1986,
                "month": 2,
                "day": 15
              }
            }
          },
          {
            "id": "2",
            "type": "documentNumber",
            "mentionText": "18.016.774",
            "confidence": 0.99998796
          },
          {
            "id": "5",
            "type": "firstName",
            "mentionText": "JOSE DEL CARMEN",
            "confidence": 0.999974
          },
          {
            "id": "8",
            "type": "lastName",
            "mentionText": "TOVAR RATTIA",
            "confidence": 0.99997365
          },
          {
            "id": "9",
            "type": "nationality",
            "mentionText": "VENEZOLANO",
            "confidence": 0.9999981
          }
        ]
      },
      "documentType": "CCVE",
      "civilStatus": "SOLTERO",
      "gender": "Male",
      "dateOfBirth": "15/02/1986",
      "age": 39,
      "documentNumber": "18.016.774",
      "expeditionDate": "22/02/2023",
      "expireDate": "02/2033",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA",
      "issuingOffice": "117",
      "lastName": "TOVAR RATTIA",
      "nationality": "VENEZOLANO",
      "country": "Venezuela",
      "category": "ID"
    },
    "requiresBackSide": false,
    "scoreValidated": false,
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "url": "https://cdn.verifik.co/ocr/68f18d25aafc7dbd2a0bd416/1761260917592-png",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab57f46bb6a2e90510c8b",
    "updatedAt": "2025-10-23T23:08:47.863Z",
    "createdAt": "2025-10-23T23:08:47.863Z",
    "__v": 0
  },
  "signature": {
    "dateTime": "October 23, 2025 11:08 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GR48F"
}
```

#### 400 Invalid Request

요청 페이로드 형식이 잘못되었거나 이미지를 읽을 수 없습니다.

```json
{
  "error": "Invalid request"
}
```

#### 409 Invalid Document Type

documentType이 누락되었거나 지원되는 enum 목록에 없습니다.

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,RUT,PA,ENSAPA,DNI,CCVE,RIFVE,TLCC]"
}
```

> **WARNING: 지원 중단 안내**
**Scan Studio API 버전 2는 지원 중단 예정이며 2026년 11월 25일에 제거됩니다.** 지속적인 지원과 향상된 기능을 위해 새로운 v3 엔드포인트(`POST https://api.verifik.co/v3/ocr/scan-studio`)로 마이그레이션하세요.

## v2와 v3의 주요 차이점

| 기능 | 버전 2 | 버전 3 |
|---------|-----------|-----------|
| **필드 구조** | 필드가 `kind`, `value`, `content`, `confidence`를 포함하는 `fields` 객체로 구성됨 | 필드가 `type`, `mentionText`, `confidence`, `textAnchor`, `pageAnchor`를 포함하는 배열로 구성됨 |
| **경계 영역** | 절대 픽셀 값의 `polygon` 좌표 사용 | 상대 좌표(0~1)의 `normalizedVertices` 사용 |
| **신뢰도 점수** | 필드당 단일 신뢰도 | 더 정밀해진 신뢰도 점수 |
| **추가 필드** | 기본 문서 필드 | `country`, `documentCategory`, `nationality` 등의 추가 필드 |
| **정규화된 값** | 추출된 원시 텍스트만 제공 | 날짜 및 기타 구조화 데이터용 `normalizedValue` 포함 |
| **응답 구조** | `age`, `gender` 필드 포함 | `age`, `gender` 필드와 함께 `country`, `documentCategory`도 포함 |
| **필드 식별** | 필드 이름을 키로 사용 | 필드를 더 잘 식별할 수 있도록 `id`와 `type` 사용 |

### 마이그레이션의 장점

- **향상된 정확도**: 더 나은 신뢰도 점수와 함께 OCR 정확도 개선
- **더 나은 구조**: 정규화된 좌표로 더욱 체계적인 필드 데이터
- **추가 데이터**: 더욱 포괄적인 문서 정보 추출
- **미래 대비**: v3에 대한 활발한 개발 및 지원

### 기능

- **사전 학습 모델**: Verifik이 개발한 사전 학습 모델을 활용하여 뛰어난 성능 제공
- **높은 정확도**: 필드별 신뢰도 점수와 함께 우수한 데이터 추출 정확도
- **구조화된 데이터**: 경계 영역과 신뢰도 수준이 포함된 체계적인 필드 데이터 반환
- **다양한 문서 유형**: 정부가 발급한 여러 신분증과 문서 지원
- **검증 절차**: 추출된 모든 정보는 엄격한 검증과 확인을 거칩니다
- `cropFace` 매개변수는 문서 내용에 집중하여 정확도를 높이는 데 도움이 됩니다.

### 신분증 예시

- [콜롬비아 신분증](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690232072151-image.jpeg)
- [멕시코 INE](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690301869522-image.png)

---

## 버전 2(지원 중단)

> **DANGER: 지원 중단**
**이 버전은 지원 중단 예정이며 2026년 11월 25일에 제거됩니다.** 지속적인 지원을 받으려면 v3로 마이그레이션하세요.

레거시 버전 2 엔드포인트 참조 보기(POST /v2/ocr/scan-studio)

**엔드포인트:** `POST https://api.verifik.co/v2/ocr/scan-studio`

레거시 v2 엔드포인트는 동일한 `image` 및 `documentType`(`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`) 매개변수를 받으며, 필드 이름을 키로 하는 `OCRExtraction.details.fields`와 `https://api.verifik.co/v3/ocr/scan-studio`를 가리키는 `deprecation` 알림 객체를 반환합니다.

#### Node.js (v2)

```javascript
const response = await fetch("https://api.verifik.co/v2/ocr/scan-studio", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
  body: JSON.stringify({
    image: "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
    documentType: "CC",
  }),
});
console.log(await response.json());
```

#### 200 Response (v2)

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentCategory": "Unknown",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "gender": "Male",
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "docType": "VE",
        "confidence": 0.987,
        "fields": {
          "documentNumber": { "kind": "string", "value": "18.016.774", "confidence": 0.941 },
          "lastName": { "kind": "string", "value": "TOVAR RATTIA", "confidence": 0.92 },
          "firstName": { "kind": "string", "value": "JOSE DEL CARMEN", "confidence": 0.915 }
        }
      },
      "documentNumber": "18.016.774",
      "lastName": "TOVAR RATTIA",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA"
    },
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab14516e502ba73138dd9"
  },
  "signature": {
    "dateTime": "October 23, 2025 10:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5G4EJ",
  "deprecation": {
    "message": "This endpoint is deprecated. Please use the new endpoint instead.",
    "code": "DEPRECATED",
    "details": {
      "documentation": "https://docs.verifik.co/ocr-engines/scan-studio",
      "endpoint": "https://api.verifik.co/v2/ocr/scan-studio",
      "replacement": "https://api.verifik.co/v3/ocr/scan-studio"
    }
  }
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
POST https://api.verifik.co/v3/ocr/scan-studio
```

- 헤더: `Content-Type: application/json`, `Authorization: Bearer <token>`
- 필수 본문 매개변수: `image`(Base64 문자열 또는 HTTPS URL), `documentType`(`CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`).
