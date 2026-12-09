# 犯罪歴証明書（アルゼンチン）

> GET /v2/ar/dnrec/antecedentes により、PDFに記載された申請コード（Solicitud）とセキュリティコード（Cod. Segur.）でアルゼンチンDNREC犯罪歴証明書を検証します。身分情報と公式証明書から抽出した犯罪歴声明を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/argentina-certificate-verify/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/dnrec/antecedentes`

公式 PDF に記載された 申請コード（Solicitud）と セキュリティコード（Cod. Segur.）を使用して、アルゼンチン DNREC 犯罪歴証明書を検証します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `requestCode` | `string` | Yes | — | 申請コード（Solicitud）。例: 02118499487. |
| `securityCode` | `string` | Yes | — | セキュリティコード（Cod. Segur.）。例: 371488F861. |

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

## API リファレンス

### 備考

- 両方のパラメータが必須です。欠落時は **409** `MissingParameter` が返されます。
- **サンドボックスモード**: `requestCode=02118499487`、`securityCode=371488F861`; `requestCode=90040401` → **404**。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

- Query params: `requestCode`, `securityCode`
