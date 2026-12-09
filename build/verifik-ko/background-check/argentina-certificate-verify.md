# 범죄 경력 증명서 (아르헨티나)

> GET /v2/ar/dnrec/antecedentes를 통해 PDF의 신청 코드(Solicitud)와 보안 코드(Cod. Segur.)로 아르헨티나 DNREC 범죄 경력 증명서를 확인합니다. 신원 정보와 공식 증명서에서 추출한 범죄 경력 진술을 반환합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/argentina-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/dnrec/antecedentes`

공식 PDF에 인쇄된 신청 코드(Solicitud)와 보안 코드(Cod. Segur.)를 사용하여 아르헨티나 DNREC 범죄 경력 증명서를 확인합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `requestCode` | `string` | Yes | — | 신청 코드(Solicitud). 예: 02118499487. |
| `securityCode` | `string` | Yes | — | 보안 코드(Cod. Segur.). 예: 371488F861. |

### Example Query

```json
{
  "requestCode": "02118499487",
  "securityCode": "371488F861"
}
```

### Sample Responses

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

## API 참조

### 참고

- 두 매개변수 모두 필수이며, 누락 시 **409** `MissingParameter`가 반환됩니다.
- **샌드박스 모드**: `requestCode=02118499487`, `securityCode=371488F861`; `requestCode=90040401` → **404**.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

- Query params: `requestCode`, `securityCode`
