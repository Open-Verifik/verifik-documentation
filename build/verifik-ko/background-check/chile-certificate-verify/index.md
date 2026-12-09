# Registro Civil 증명서 검증 (칠레)

> GET /v2/cl/registro-civil/certificado를 통해 folio와 검증 코드(Código Verificador)로 칠레 Registro Civil(SRCEI) 증명서를 확인합니다. PDF 메타데이터와 유죄 판결 등록 세부 정보를 반환합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/chile-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/registro-civil/certificado`

folio와 검증 코드(Código Verificador)를 사용하여 Registro Civil (SRCEI) 증명서를 확인합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `folio` | `string` | Yes | — | 증명서 folio(10–15자). 예: 50070080804. |
| `verificationCode` | `string` | Yes | — | 검증 코드. 예: 2aacbb9a636a. |

### Example Query

```json
{
  "folio": "50070080804",
  "verificationCode": "2aacbb9a636a"
}
```

### Sample Responses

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

## API 참조

### 참고

- `folio`: **10~15**자.
- **샌드박스 모드**: `folio=50070080804`, `verificationCode=2aacbb9a636a`; `folio=9004040100001` → **404**.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

- Query params: `folio`, `verificationCode`
