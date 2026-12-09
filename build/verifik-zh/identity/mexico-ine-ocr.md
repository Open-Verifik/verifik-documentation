# 墨西哥 — INE OCR

> 通过 OCR 从墨西哥 INE 正反面图像中提取个人与证件字段。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/mexico-ine-ocr/

从墨西哥 **INE**（*Credencial para Votar*）正面（以及可选背面）图像提取字段。发送包含以下内容的 JSON：

- **`front`**（必填）— 正面公开 URL 或 base64 图像/PDF
- **`back`**（可选）— 背面公开 URL 或 base64；提高 CIC、OCR、MRZ 准确度

提取成功时返回姓名、CURP、clave de elector、CIC、OCR、地址、有效期及相关元数据。

按标识符验证选举状态请使用 **[墨西哥 — INE 验证](/verifik-zh/identity/mexico-ine)**（`v2/mx/ine`）。CURP 请使用 **[墨西哥公民（CURP）](/verifik-zh/identity/mexico)**（`v2/mx/curp`）。

## API reference

### Endpoint

```
https://api.verifik.co/v2/mx/ine/ocr
```

Submit front (and optional back) images. Verifik runs OCR, then the INE nominal list validation on the extracted numbers, and returns nested `ocr` + `validation` + `validateParamsUsed`. A validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### Parameters

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `front` | string | Yes | Front image as a public URL or base64 string (with or without `data:` prefix). Supported: JPG, JPEG, PNG, GIF, PDF. | `https://example.com/ine-front.jpg` |
| `back` | string | No | Back image as a public URL or base64 string. Improves OCR accuracy. | `https://example.com/ine-back.jpg` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.post(
  "https://api.verifik.co/v2/mx/ine/ocr",
  {
    front: "https://example.com/ine-front.jpg",
    back: "https://example.com/ine-back.jpg",
  },
  {
    timeout: 60000,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
    },
  }
);
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/mx/ine/ocr"
headers = {
    "Content-Type": "application/json",
    "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}",
}
payload = {
    "front": "https://example.com/ine-front.jpg",
    "back": "https://example.com/ine-back.jpg",
}
r = requests.post(url, headers=headers, json=payload, timeout=60)
print(r.json())
```

### Response

#### 200

```json
{
  "data": {
    "ocr": {
      "cic": "187639699",
      "citizenIdentifier": "031206745",
      "curp": "MAFC760611MYNRLR03",
      "documentType": "INE",
      "electorKey": "CSFTGV76061131H400",
      "fullName": "CARLA ISABEL MARTINEZ FERNANDEZ",
      "ocr": "0276031206745",
      "subType": "E",
      "type": "INE"
    },
    "validation": {
      "cic": "187639699",
      "documentNumber": "187639699",
      "documentType": "INE",
      "status": "OK",
      "validity": "31 de diciembre de 2030"
    },
    "validateParamsUsed": {
      "documentType": "INE",
      "documentNumber": "187639699",
      "ocr": "0276031206745",
      "citizenIdentifier": "031206745",
      "model": "E"
    }
  },
  "signature": {
    "dateTime": "July 14, 2026 10:00 AM",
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
  "message": "front is required"
}
```

#### 409 - Timeout

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

### Notes

- `front` is required; `back` is optional but recommended for CIC, OCR, citizen identifier, and MRZ fields.
- Images may be public URLs or base64 (with or without `data:` prefix). Supported formats: JPG, JPEG, PNG, GIF, PDF.
- Identifiers sent to the INE nominal list validation use these formats: `cic` and `citizen_identifier` are 9 digits, `ocr` is 13 digits, `elector_key` is 18 alphanumeric uppercase characters, and `emission_number` is 1–2 digits. Invalid formats are rejected before any charge.
- The INE nominal list validation can take around 50 seconds. Set the client request timeout to at least 60 seconds.
- Billed as **`mexico_api_ine_ocr`** once for the combined Verifik OCR and INE nominal list validation, and only on a successful **200** (including a negative electoral verdict). **4xx** and **5xx** responses are not charged.
- If the lookup cannot finish in time, or the service is temporarily unavailable, the API returns a retryable **409** with message `Endpoint timed out, try again later.` Retrying later is safe and will not double-charge.
- Sandbox: any valid `front` string returns a fixture; a `front` value containing `404` returns **404**.
- Related: [Mexico — INE Validation](/verifik-zh/identity/mexico-ine), [Mexican Citizen (CURP)](/verifik-zh/identity/mexico).
