# 犯罪记录证明（阿根廷）

> 通过 GET /v2/ar/dnrec/antecedentes，使用 PDF 上的申请代码（Solicitud）和安全代码（Cod. Segur.）验证阿根廷 DNREC 犯罪记录证明。返回身份字段及从官方证明中提取的犯罪记录声明。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/argentina-certificate-verify/

## API 参考

### Endpoint

```
GET https://api.verifik.co/v2/ar/dnrec/antecedentes
```

使用官方 PDF 上的 **申请代码**（`Solicitud`）和 **安全代码**（`Cod. Segur.`）验证阿根廷 **DNREC** 犯罪记录证明。

### 请求头（Headers）

| 名称           | 取值               |
| -------------- | ------------------ |
| Accept         | `application/json` |
| Authorization  | `Bearer <token>`   |

### 参数（Parameters）

| 名称            | 类型   | 必填   | 描述                                              |
| --------------- | ------ | ------ | ------------------------------------------------- |
| `requestCode`   | string | **是** | 申请代码（`Solicitud`）。示例：`02118499487`。     |
| `securityCode`  | string | **是** | 安全代码（`Cod. Segur.`）。示例：`371488F861`。   |

### 请求（Request）

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/dnrec/antecedentes',
  params: { requestCode: '02118499487', securityCode: '371488F861' },
  headers: { Accept: 'application/json', Authorization: 'Bearer <您的令牌>' },
};

const { data } = await axios.request(options);
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {"Accept": "application/json", "Authorization": "Bearer <您的令牌>"}
conn.request("GET", "/v2/ar/dnrec/antecedentes?requestCode=02118499487&securityCode=371488F861", headers=headers)
print(conn.getresponse().read().decode("utf-8"))
```

### 响应（Response）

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

### 说明

- 两个参数均为必填；否则返回 **409** `MissingParameter`。
- **沙盒模式**：`requestCode=02118499487`，`securityCode=371488F861`；`requestCode=90040401` → **404**。
