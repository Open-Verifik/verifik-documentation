# Registro Civil 証明書照合（チリ）

> GET /v2/cl/registro-civil/certificado により folio と検証コード（Código Verificador）でチリ Registro Civil（SRCEI）証明書を照合します。PDFメタデータと有罪判決登録の詳細を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/chile-certificate-verify/

## API リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/cl/registro-civil/certificado
```

**folio** と **検証コード**（`Código Verificador`）を使用して **Registro Civil（SRCEI）** 証明書を照合します。

### ヘッダー (Headers)

| 名前           | 値                 |
| -------------- | ------------------ |
| Accept         | `application/json` |
| Authorization  | `Bearer <token>`   |

### パラメータ

| 名前                | 型     | 必須     | 説明                                           |
| ------------------- | ------ | -------- | ---------------------------------------------- |
| `folio`             | string | **はい** | 証明書 folio（10〜15 文字）。例: `50070080804`.  |
| `verificationCode`  | string | **はい** | 検証コード。例: `2aacbb9a636a`.                 |

### リクエスト (Request)

#### JavaScript

```javascript
import axios from 'axios';

const { data } = await axios.get('https://api.verifik.co/v2/cl/registro-civil/certificado', {
  params: { folio: '50070080804', verificationCode: '2aacbb9a636a' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <トークン>' },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <トークン>"}
conn.request("GET", "/v2/cl/registro-civil/certificado?folio=50070080804&verificationCode=2aacbb9a636a", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### レスポンス (Response)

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

### 備考

- `folio`: **10〜15** 文字。
- **サンドボックスモード**: `folio=50070080804`、`verificationCode=2aacbb9a636a`; `folio=9004040100001` → **404**。
