# 범죄 경력 증명서 (아르헨티나)

> GET /v2/ar/dnrec/antecedentes를 통해 PDF의 신청 코드(Solicitud)와 보안 코드(Cod. Segur.)로 아르헨티나 DNREC 범죄 경력 증명서를 확인합니다. 신원 정보와 공식 증명서에서 추출한 범죄 경력 진술을 반환합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/argentina-certificate-verify/

## API 참조

### 엔드포인트

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

공식 PDF에 인쇄된 **신청 코드**(`Solicitud`)와 **보안 코드**(`Cod. Segur.`)를 사용하여 아르헨티나 **DNREC** 범죄 경력 증명서를 확인합니다.

### 헤더 (Headers)

| 이름           | 값                 |
| -------------- | ------------------ |
| Accept         | `application/json` |
| Authorization  | `Bearer <token>`   |

### 매개변수

| 이름            | 형식   | 필수   | 설명                                              |
| --------------- | ------ | ------ | ------------------------------------------------- |
| `requestCode`   | string | **예** | 신청 코드(`Solicitud`). 예: `02118499487`.         |
| `securityCode`  | string | **예** | 보안 코드(`Cod. Segur.`). 예: `371488F861`.      |

### 요청 (Request)

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/dnrec/antecedentes',
  params: { requestCode: '02118499487', securityCode: '371488F861' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <토큰>' },
};

const { data } = await axios.request(options);
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <토큰>"}
conn.request("GET", "/v2/ar/dnrec/antecedentes?requestCode=02118499487&securityCode=371488F861", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### 응답 (Response)

#### 200

```json
{
  "data": {
    "urlPDF": "https://www.dnrec.jus.gov.ar/ConsultaCAP/Certificado.aspx?solic=02118499487&segur=371488F861",
    "pdfBase64": "JVBERi0xLjMKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cv...",
    "requestCode": "02118499487",
    "securityCode": "371488F861",
    "details": {
      "name": "MARIA ELENA LOPEZ",
      "dni": "27123456",
      "dateOfBirth": "15/03/1985",
      "nationality": "ARGENTINA",
      "procedureCode": "DNREC01",
      "issueDate": "10 de junio de 2024",
      "criminalRecordStatement": "No registra antecedentes penales a informar por esta Reparticion"
    }
  },
  "signature": {
    "dateTime": "June 23, 2026 10:00 AM",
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
  "message": "missing requestCode\n. missing securityCode\n"
}
```

### 참고

- 두 매개변수 모두 필수이며, 누락 시 **409** `MissingParameter`가 반환됩니다.
- **샌드박스 모드**: `requestCode=02118499487`, `securityCode=371488F861`; `requestCode=90040401` → **404**.
