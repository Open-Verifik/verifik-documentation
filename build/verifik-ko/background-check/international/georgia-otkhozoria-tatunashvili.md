# 조지아 오트호조리아–타투나슈빌리 명단

> 조지아 정부가 공개한 조지아 오트호조리아–타투나슈빌리 명단에서 개인 또는 조직을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/georgia-otkhozoria-tatunashvili/

개인 또는 조직이 **조지아 오트호조리아–타투나슈빌리 명단**에 등재되어 있는지 조회합니다. 조지아 정부가 조지아 관련 목록으로 이 명단을 공개합니다.

조지아는 그 국가 지정 제도에 따라 이름이 오른 사람의 오트호조리아–타투나슈빌리 명단을 공개합니다. 조지아 관련 관계를 맺기 전에 공개된 이름을 조회하십시오.

`fullName`, `documentNumber` 또는 둘 다 보낼 수 있습니다. 둘 중 하나 이상은 필수입니다. 조회가 공개 기록과 일치하면 응답의 `foundInGeorgiaOtkhozoriaTatunashvili`는 `true`이고, 일치하지 않으면 `false`입니다. 일치하면 `details`에 등재 이름, 실체 유형, 레짐 또는 프로그램, 조치, 국가, 식별자, 비고 포함됩니다. KYC, AML/CFT, 공급업체 온보딩, 지급 심사에 사용하십시오. 결과를 그대로 쓰기 전에 일치 건을 검토하십시오. 이 호출은 공식 명단을 대체하지 않으며 법적 판단이 아닙니다.

## API 레퍼런스

### Endpoint

```http
GET https://api.verifik.co/v2/georgia-otkhozoria-tatunashvili
```

성공 응답에는 `data.fullName`, 원천 기록이 이름을 나눌 때의 `data.firstName` 및 `data.lastName`, 요청에 포함한 경우 `data.documentNumber`, `data.foundInGeorgiaOtkhozoriaTatunashvili`, `data.details`가 있습니다. 일치하면 `details`에는 등재 이름, 실체 유형, 레짐 또는 프로그램, 조치, 국가, 식별자, 비고이(가) 포함됩니다. `signature` 객체에는 `dateTime`과 메시지 `Certified by Verifik.co`가 있습니다. `foundInGeorgiaOtkhozoriaTatunashvili`가 `false`이면 `details`는 빈 객체입니다.

### Headers

| 이름            | 값                  | 설명          |
| ------------- | ------------------ | ----------- |
| Content-Type  | `application/json` | 요청 형식       |
| Accept        | `application/json` | 응답 형식       |
| Authorization | `Bearer <token>`   | Verifik JWT |

### Parameters

| 파라미터             | 유형     | 필수  | 예시                       | 설명                                                      |
| ---------------- | ------ | --- | ------------------------ | ------------------------------------------------------- |
| `fullName`       | string | 조건부 | `SAMPLE DESIGNATED NAME` | 개인 또는 조직의 법적 명칭입니다. `documentNumber`를 보내지 않을 때 필요합니다.   |
| `documentNumber` | string | 조건부 | `A1234567`               | 공백 없는 신분증 번호 또는 법인 등록번호입니다. `fullName`을 보내지 않을 때 필요합니다. |

### 사용 사례

- **제재 스크리닝:** 온보딩이나 지급 전에 고객, 거래 상대방, 수익자를 조회합니다.
- **AML/CFT 검토:** 이 관할의 공개 조치에 대한 조회를 기록합니다.
- **감사 추적:** 인증된 응답을 사건 파일에 보관합니다.

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/georgia-otkhozoria-tatunashvili",
  params: {
    fullName: "SAMPLE DESIGNATED NAME",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/georgia-otkhozoria-tatunashvili"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <token>",
}
params = {
    "fullName": "SAMPLE DESIGNATED NAME",
}

response = requests.get(url, headers=headers, params=params)
response.raise_for_status()
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/georgia-otkhozoria-tatunashvili?fullName=SAMPLE%20DESIGNATED%20NAME" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <token>"
```

### Response

#### 200 (일치)

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInGeorgiaOtkhozoriaTatunashvili": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Georgian Otkhozoria–Tatunashvili List",
      "sourceList": "georgia-otkhozoria-tatunashvili",
      "regime": "Georgian Otkhozoria–Tatunashvili List",
      "measures": [
        "Asset freeze"
      ],
      "country": "Georgia",
      "identifiers": [
        "SAMPLE-ID-001"
      ],
      "remarks": "Sample match payload for this sanctions list."
    }
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (불일치)

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE NAME",
    "firstName": "CLEAN",
    "lastName": "SAMPLE NAME",
    "foundInGeorgiaOtkhozoriaTatunashvili": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (파라미터 누락)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

### Notes

- `fullName` 또는 `documentNumber`를 보내십시오. 하나 이상은 필수입니다. 둘 다 없으면 API는 HTTP 409, 코드 `MissingParameter`, 메시지 `Either fullName or documentNumber must be provided`를 반환합니다.
- `foundInGeorgiaOtkhozoriaTatunashvili`는 이 목록의 기록과 일치하면 `true`이고, 그렇지 않으면 `false`입니다. 불일치이면 `details`는 빈 객체입니다.
- 일치 예시는 응답 형식을 보여 줍니다. 실제 일치는 이 목록에 공개된 해당 기록의 속성을 반환합니다.
- 일치는 컴플라이언스 검토를 위한 스크리닝 결과입니다. 법적 판단이 아니며 공식 출처를 대체하지 않습니다.
- `Authorization` 헤더에 Bearer JWT로 인증하십시오.
- 결과는 호출 시점의 목록을 반영합니다. 이후 결과가 필요하면 새로 요청하십시오.
