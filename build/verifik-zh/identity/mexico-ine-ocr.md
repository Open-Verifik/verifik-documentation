# 墨西哥 — INE OCR

> 通过 OCR 从墨西哥 INE 正反面图像中提取个人与证件字段。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/mexico-ine-ocr/

### Endpoint

**POST** `https://api.verifik.co/v2/mx/ine/ocr`

Submit front (and optional back) images. Verifik runs OCR, then the INE nominal list validation on the extracted numbers, and returns nested ocr + validation + validateParamsUsed. A validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `front` | `string` | Yes | — | Front image as a public URL or base64 string (with or without data: prefix). Supported: JPG, JPEG, PNG, GIF, PDF. Example: `https://example.com/ine-front.jpg`. |
| `back` | `string` | No | — | Back image as a public URL or base64 string. Improves OCR accuracy. Example: `https://example.com/ine-back.jpg`. |

### Example Request Body

```json
{
  "front": "https://example.com/ine-front.jpg",
  "back": "https://example.com/ine-back.jpg"
}
```

### Sample Responses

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

从墨西哥 **INE**（*Credencial para Votar*）正面（以及可选背面）图像提取字段。发送包含以下内容的 JSON：

- **`front`**（必填）— 正面公开 URL 或 base64 图像/PDF
- **`back`**（可选）— 背面公开 URL 或 base64；提高 CIC、OCR、MRZ 准确度

提取成功时返回姓名、CURP、clave de elector、CIC、OCR、地址、有效期及相关元数据。

按标识符验证选举状态请使用 **[墨西哥 — INE 验证](/verifik-zh/identity/mexico-ine)**（`v2/mx/ine`）。CURP 请使用 **[墨西哥公民（CURP）](/verifik-zh/identity/mexico)**（`v2/mx/curp`）。

## API 参考

### 备注

- `front` is required; `back` is optional but recommended for CIC, OCR, citizen identifier, and MRZ fields.
- Images may be public URLs or base64 (with or without `data:` prefix). Supported formats: JPG, JPEG, PNG, GIF, PDF.
- 发送至 INE 选民名册验证的标识符格式如下：`cic` 和 `citizen_identifier` 为 9 位数字，`ocr` 为 13 位数字，`elector_key` 为 18 位大写字母数字字符，`emission_number` 为 1–2 位数字。格式无效的请求会在计费前被拒绝。
- INE 选民名册验证可能需要约 50 秒。请将客户端请求超时设置为至少 60 秒。
- Verifik OCR 与 INE 选民名册验证合并按 **`mexico_api_ine_ocr`** 计费一次，且仅在成功返回 **200** 时计费（包括否定的选民判定结果）。**4xx** 和 **5xx** 响应不计费。
- 如果查询无法及时完成或服务暂时不可用，API 会返回可重试的 **409**，消息为 `Endpoint timed out, try again later.` 稍后重试是安全的，不会重复计费。
- Sandbox: any valid `front` string returns a fixture; a `front` value containing `404` returns **404**.
- Related: [Mexico — INE Validation](/verifik-zh/identity/mexico-ine), [Mexican Citizen (CURP)](/verifik-zh/identity/mexico).

纯文本 Markdown 参考

### Endpoint

```
POST https://api.verifik.co/v2/mx/ine/ocr
```

- 请求体参数：`front`、`back`
