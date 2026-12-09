# 犯罪歴証明書（アルゼンチン）

> GET /v2/ar/dnrec/antecedentes により、PDFに記載された申請コード（Solicitud）とセキュリティコード（Cod. Segur.）でアルゼンチンDNREC犯罪歴証明書を検証します。身分情報と公式証明書から抽出した犯罪歴声明を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/argentina-certificate-verify/

## API リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

公式 PDF に記載された **申請コード**（`Solicitud`）と **セキュリティコード**（`Cod. Segur.`）を使用して、アルゼンチン **DNREC** 犯罪歴証明書を検証します。

### ヘッダー (Headers)

| 名前           | 値                 |
| -------------- | ------------------ |
| Accept         | `application/json` |
| Authorization  | `Bearer <token>`   |

### パラメータ

| 名前            | 型     | 必須     | 説明                                              |
| --------------- | ------ | -------- | ------------------------------------------------- |
| `requestCode`   | string | **はい** | 申請コード（`Solicitud`）。例: `02118499487`.      |
| `securityCode`  | string | **はい** | セキュリティコード（`Cod. Segur.`）。例: `371488F861`. |

### リクエスト (Request)

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/dnrec/antecedentes',
  params: { requestCode: '02118499487', securityCode: '371488F861' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <トークン>' },
};

const { data } = await axios.request(options);
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <トークン>"}
conn.request("GET", "/v2/ar/dnrec/antecedentes?requestCode=02118499487&securityCode=371488F861", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### レスポンス (Response)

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

### 備考

- 両方のパラメータが必須です。欠落時は **409** `MissingParameter` が返されます。
- **サンドボックスモード**: `requestCode=02118499487`、`securityCode=371488F861`; `requestCode=90040401` → **404**。
