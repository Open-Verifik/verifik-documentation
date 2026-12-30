# 哥伦比亚 — Cédula 条形码（PDF417）

> 通过 POST /v2/co/cedula/barcode，从背面图像解码哥伦比亚 cédula 背面的 PDF417 条码，并可选择进行交叉核对。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity-validation/colombia/colombian-cedula-barcode/

### Endpoint

**POST** `https://api.verifik.co/v2/co/cedula/barcode`

应用主机上的路径相同：POST https://verifik.app/v2/co/cedula/barcode。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `backImage` | `string` | Yes | — | cédula 背面的 base64（可带或不带 data: 前缀），或图像的公开 HTTPS URL。条码必须清晰可见且对焦准确。 Example: `https://example.com/sample-cedula-back.jpg`. |
| `documentType` | `string` | No | `s` | 证件类型。默认为 CC。 |
| `documentNumber` | `string` | No | — | 交叉核对：用于与条码数据比对的 NUIP / 证件号码。 |
| `firstName` | `string` | No | — | 交叉核对：用于比对的名字。 |
| `lastName` | `string` | No | — | 交叉核对：用于比对的姓氏。 |
| `gender` | `string` | No | — | 交叉核对：用于比对的性别代码或标签。 |
| `dateOfBirth` | `string` | No | — | 交叉核对：用于比对的出生日期（使用您为该人员存储的相同格式，例如 DD/MM/YYYY）。 |
| `bloodType` | `string` | No | — | 交叉核对：用于比对的血型。 |
| `crossCheck` | `object` | No | — | 可替代顶层交叉核对字段。键名相同：documentNumber、firstName、lastName、gender、dateOfBirth、bloodType。如果两者都发送，API 会将其合并，并以请求体中显式指定的字段为准。 |
| `barcodeReadAttempts` | `number` | No | `retry` | 当图像难以识读（反光、模糊）时，内部读取尝试次数的可选上限。省略时，服务使用默认重试次数。 |

### Example Request Body

```json
{
  "backImage": "https://example.com/sample-cedula-back.jpg",
  "documentType": "CC",
  "crossCheck": {
    "documentNumber": "1234567890",
    "firstName": "MARIA",
    "lastName": "LOPEZ GARCIA",
    "gender": "F",
    "dateOfBirth": "15/03/1992",
    "bloodType": "O+"
  }
}
```

### Sample Responses

#### 200 (decoded)

```json
{
  "data": {
    "verdict": "decoded",
    "attempts": 1,
    "decoded": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    },
    "barcode": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    }
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:30 PM"
  },
  "id": "BC9A2"
}
```

#### 200 (cross-check confirmed)

```json
{
  "data": {
    "verdict": "confirmed",
    "attempts": 2,
    "barcode": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    },
    "matchScores": {
      "documentNumber": 1,
      "firstName": 0.98,
      "lastName": 0.97,
      "gender": 1,
      "dateOfBirth": 1,
      "bloodType": 1
    },
    "disagreements": []
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:31 PM"
  },
  "id": "BC9A3"
}
```

#### 200 (cross-check mismatch)

```json
{
  "data": {
    "verdict": "mismatch",
    "attempts": 1,
    "barcode": {
      "documentNumber": "1234567890",
      "primerNombre": "MARIA",
      "segundoNombre": "ELENA",
      "primerApellido": "LOPEZ",
      "segundoApellido": "GARCIA",
      "gender": "F",
      "dateOfBirth": "15/03/1992",
      "bloodType": "O+",
      "fullName": "MARIA ELENA LOPEZ GARCIA"
    },
    "matchScores": {
      "documentNumber": 1,
      "lastName": 0.42
    },
    "disagreements": [
      "lastName"
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:32 PM"
  },
  "id": "BC9A4"
}
```

#### 200 (unreadable)

```json
{
  "data": {
    "verdict": "unreadable",
    "attempts": 3,
    "reason": "Barcode could not be read from the supplied image."
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 21, 2026 2:33 PM"
  },
  "id": "BC9A5"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "backImage is required"
}
```

读取哥伦比亚 *cédula de ciudadanía*（CC）**背面**印刷的 **PDF417 条码**。如果您已有证件背面的采集图像，并希望从条码中获取机器可读的身份字段，请使用此接口；还可选择与您从其他途径（OCR、用户输入或先前的 `/v2/co/cedula` 查询）收集的值进行模糊匹配。

这**不是** Registraduría 或 Procuraduría 的身份查询。如需通过证件号码获取官方姓名，请使用[哥伦比亚公民](/verifik-zh/identity-validation/colombia/colombian-citizen)（`GET/POST /v2/co/cedula`）。如需在 SmartScan 流程中验证条码，请参阅 [Scan Agent — 哥伦比亚条码](/verifik-zh/ocr-engines/scan-agent#colombian-barcode-validation)。

:::important 反欺诈与证件篡改检测
此接口专门设计为**关键的反欺诈机制**。在真实欺诈场景中，不法分子通常会篡改 cédula 正面的印刷文字或照片，却无法伪造背面专有的 2D PDF417 条码。将条码与正面 OCR 进行交叉核对，可立即暴露物理篡改（**`verdict: "mismatch"`**）。此外，任何篡改或涂污条码本身的行为都会破坏其 Reed-Solomon 纠错码字，导致读取完全失败（**`verdict: "unreadable"`**）。

## 欺诈防范：如何识别被篡改的 Cédula

在哥伦比亚身份欺诈中，诈骗者很少从零伪造有效的 2D 条码，而是通常使用图形软件或物理手段，篡改被盗或合成证件正面的印刷文字或照片（例如更改证件号码或替换持有人姓名）。

### 两种主要攻击手段及其失败原因

1. **篡改正面（更改姓名或 NUIP）**
   - 欺诈者修改了正面文字，但背面的 **PDF417 条码保持不变**，仍保留由 *Registraduría Nacional del Estado Civil* 编码的真实公民数据。
   - 当您通过 `crossCheck` 提供正面 OCR 值（或在 SmartScan / SmartEnroll 中启用条码验证）时，Verifik 会将正面的值与解码后的条码进行交叉比对。
   - 任何不一致都会返回 **`verdict: "mismatch"`**，并在 **`disagreements`** 中精确指出被篡改的字段（例如 `["documentNumber", "firstName"]`）。在 SmartEnroll 和托管注册流程中，这会自动中止自动化开户，并将该记录标记为需要人工核验（`NEEDS_MANUAL_VERIFICATION`）。

2. **篡改条码或植入伪造条码**
   - 如果欺诈者为隐瞒身份或匹配伪造的正面而物理改动、涂抹或拼接条码矩阵，**PDF417 Reed-Solomon 纠错**码字就会校验失败。
   - 解码引擎无法重建条码符号，返回 **`verdict: "unreadable"`** 以及 `reason: "barcode_not_detected"`。
   - 如果欺诈者试图生成任意的自制条码，Verifik 的解析器会验证 Registraduría 的官方字节结构。任何无效格式都会被拒绝，或在与正面字段交叉核对时返回 `mismatch`。

> **TIP: 反欺诈最佳实践**
在自动化开户和 KYC 风险评估中，请务必同时采集哥伦比亚 Cédula 的**正面**和**背面**图像。任何 `verdict: "mismatch"` 结果都应视为证件被篡改、伪造或存在欺诈的明确信号。

### 计费

- **HTTP 200** 响应会**计费**，包括 `data.verdict` 为 **`unreadable`** 的情况（服务已尝试进行计费的条码读取）。
- 根据[计费与额度消耗政策](/verifik-zh/legal/billing-policy)，**HTTP 409** 验证错误（缺少 `backImage`、载荷无效等）**不**计费。
- 额度数量取决于您**配置的功能定价**（可通过客户面板、Postman 集合或客户经理查询）。本页不列出固定价格。

### 说明

- 请使用 PDF417 条码完整可见的**背面**图像；仅拍摄正面将返回 **`unreadable`**。
- `backImage` 接受与其他 Verifik 视觉接口（例如[人脸检测](/verifik-biometrics-apis/liveness/face-detection)）相同的 **base64** 或 **HTTPS URL** 格式。
- 交叉核对是将您提供的值与条码载荷进行比较；它**不会**代您调用 `/v2/co/cedula` 或查询 Registraduría。
- 相关内容：[哥伦比亚身份证件指南](/verifik-zh/identity-validation/colombia/colombia-identity-documents-guide) · [SmartScan Scan Agent](/verifik-zh/ocr-engines/scan-agent) · [应用注册证件验证](/verifik-zh/resources/document-validations/create-an-app-registration-document-validation)。

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v2/co/cedula/barcode
```

- 请求体参数：`backImage`、`documentType`、`documentNumber`、`firstName`、`lastName`、`gender`、`dateOfBirth`、`bloodType`、`crossCheck`、`barcodeReadAttempts`
