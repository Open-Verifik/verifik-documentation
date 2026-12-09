# Registro Civil 증명서 검증 (칠레)

> GET /v2/cl/registro-civil/certificado를 통해 folio와 검증 코드(Código Verificador)로 칠레 Registro Civil(SRCEI) 증명서를 확인합니다. PDF 메타데이터와 유죄 판결 등록 세부 정보를 반환합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/chile-certificate-verify/

## API 참조

### 엔드포인트

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

**folio**와 **검증 코드**(`Código Verificador`)를 사용하여 **Registro Civil (SRCEI)** 증명서를 확인합니다.

### 헤더 (Headers)

| 이름           | 값                 |
| -------------- | ------------------ |
| Accept         | `application/json` |
| Authorization  | `Bearer <token>`   |

### 매개변수

| 이름                | 형식   | 필수   | 설명                                           |
| ------------------- | ------ | ------ | ---------------------------------------------- |
| `folio`             | string | **예** | 증명서 folio(10–15자). 예: `50070080804`.       |
| `verificationCode`  | string | **예** | 검증 코드. 예: `2aacbb9a636a`.                  |

### 요청 (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/cl/registro-civil/certificado', {
  params: { folio: '50070080804', verificationCode: '2aacbb9a636a' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <토큰>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <토큰>"}
conn.request("GET", "/v2/cl/registro-civil/certificado?folio=50070080804&verificationCode=2aacbb9a636a", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### 응답 (Response)

#### 200

```json
{
  "data": {
    "response": "Certificado verificado correctamente",
    "urlPDF": "https://www.registrocivil.cl/OficinaInternet/verificacion/sandbox-50070080804.pdf",
    "pdfBase64": "JVBERi0xLjMKJeLjz9MKMSAwIG9iago8PC9UeXBlL0NhdGFsb2cv...",
    "verificationCode": "2aacbb9a636a",
    "folio": "50070080804",
    "details": {
      "name": "JUAN CARLOS PEREZ GONZALEZ",
      "run": "12.345.678-9",
      "dateOfBirth": "15/08/1985",
      "registers": [
        {
          "register": "Registro General de Condenas",
          "run": "12.345.678-9",
          "fines": "No registra anotaciones"
        }
      ]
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
  "message": "missing folio\n. missing verificationCode\n"
}
```

### 참고

- `folio`: **10~15**자.
- **샌드박스 모드**: `folio=50070080804`, `verificationCode=2aacbb9a636a`; `folio=9004040100001` → **404**.
