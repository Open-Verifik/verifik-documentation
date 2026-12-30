# Scan Studio

> Scan Studio 通过先进的光学字符识别（OCR）技术，为从扫描证件中提取关键信息提供流畅高效的解决方案。凭借先进的 OCR 技术，Scan Studio 能够准确提取并解读各类扫描证件中的数据，并以结构化 OCR 文本及对应标签的形式返回提取的信息，便于集成和使用。
> Canonical docs: https://docs.verifik.co/verifik-zh/ocr-engines/scan-studio/

> **WARNING: 已弃用 — 请迁移至 Scan Agent**
**Scan Studio 已弃用，由 [Scan Agent](/verifik-zh/ocr-engines/scan-agent)（`POST /v2/ocr/scan-agent`）取代。** 新的集成应使用 **Scan Agent**，以获得更高的全球证件识别准确率、原生 MRZ 与哥伦比亚 PDF417 条码交叉核对，以及与 SmartScan 和证件活体检测的无缝集成。

### Endpoint

**POST** `https://api.verifik.co/v3/ocr/scan-studio`

旧版 Scan Studio OCR 接口。所有新的集成请使用 Scan Agent（POST /v2/ocr/scan-agent）。

- 已弃用 — 请使用 Scan Agent
- 规范化字段与置信度分数
- v2 已弃用（2026 年 11 月 25 日移除）

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `image` | `string` | Yes | — | Base64 编码的图像，或托管证件图像的 HTTPS URL。 Example: `/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=`. |
| `documentType` | `string` | Yes | — | The document type to extract structured OCR fields from. Supported values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. Values: `CC`, `RUT`, `PA`, `ENSAPA`, `DNI`, `CCVE`, `RIFVE`, `TLCC`. |

### Example Request Body

```json
{
  "image": "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
  "documentType": "CCVE"
}
```

### Sample Responses

#### 200 OK (v3)

结构化的 v3 OCR 提取结果，包含标准化值、边界多边形和逐字段置信度。

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "country": "Venezuela",
    "documentCategory": "ID",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "firstNameMatchPercentage": 0,
    "fullNameMatchPercentage": 0,
    "gender": "Male",
    "imageValidated": false,
    "infoValidationSupported": true,
    "inputMethod": "NOT_SET",
    "lastNameMatchPercentage": 0,
    "namesMatch": false,
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "fields": [
          {
            "id": "0",
            "type": "civilStatus",
            "mentionText": "SOLTERO",
            "confidence": 0.999997,
            "textAnchor": {
              "textSegments": [
                {
                  "startIndex": "167",
                  "endIndex": "174"
                }
              ]
            },
            "pageAnchor": {
              "pageRefs": [
                {
                  "boundingPoly": {
                    "normalizedVertices": [
                      {
                        "x": 0.45555556,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.57798165
                      },
                      {
                        "x": 0.54444444,
                        "y": 0.603211
                      },
                      {
                        "x": 0.45555556,
                        "y": 0.603211
                      }
                    ]
                  }
                }
              ]
            }
          },
          {
            "id": "1",
            "type": "dateOfBirth",
            "mentionText": "15/02/1986",
            "confidence": 0.9999982,
            "normalizedValue": {
              "text": "1986-02-15",
              "dateValue": {
                "year": 1986,
                "month": 2,
                "day": 15
              }
            }
          },
          {
            "id": "2",
            "type": "documentNumber",
            "mentionText": "18.016.774",
            "confidence": 0.99998796
          },
          {
            "id": "5",
            "type": "firstName",
            "mentionText": "JOSE DEL CARMEN",
            "confidence": 0.999974
          },
          {
            "id": "8",
            "type": "lastName",
            "mentionText": "TOVAR RATTIA",
            "confidence": 0.99997365
          },
          {
            "id": "9",
            "type": "nationality",
            "mentionText": "VENEZOLANO",
            "confidence": 0.9999981
          }
        ]
      },
      "documentType": "CCVE",
      "civilStatus": "SOLTERO",
      "gender": "Male",
      "dateOfBirth": "15/02/1986",
      "age": 39,
      "documentNumber": "18.016.774",
      "expeditionDate": "22/02/2023",
      "expireDate": "02/2033",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA",
      "issuingOffice": "117",
      "lastName": "TOVAR RATTIA",
      "nationality": "VENEZOLANO",
      "country": "Venezuela",
      "category": "ID"
    },
    "requiresBackSide": false,
    "scoreValidated": false,
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "url": "https://cdn.verifik.co/ocr/68f18d25aafc7dbd2a0bd416/1761260917592-png",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab57f46bb6a2e90510c8b",
    "updatedAt": "2025-10-23T23:08:47.863Z",
    "createdAt": "2025-10-23T23:08:47.863Z",
    "__v": 0
  },
  "signature": {
    "dateTime": "October 23, 2025 11:08 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "GR48F"
}
```

#### 400 Invalid Request

请求载荷格式错误或图像无法读取。

```json
{
  "error": "Invalid request"
}
```

#### 409 Invalid Document Type

documentType 缺失或不在支持的枚举列表中。

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,RUT,PA,ENSAPA,DNI,CCVE,RIFVE,TLCC]"
}
```

> **WARNING: 弃用通知**
**Scan Studio API 第 2 版已弃用，并将于 2026 年 11 月 25 日移除。** 请迁移至新的 v3 接口（`POST https://api.verifik.co/v3/ocr/scan-studio`），以获得持续支持和增强功能。

## v2 与 v3 的主要区别

| 功能 | 版本 2 | 版本 3 |
|---------|-----------|-----------|
| **字段结构** | 字段组织在 `fields` 对象中，包含 `kind`、`value`、`content`、`confidence` | 字段以数组形式组织，包含 `type`、`mentionText`、`confidence`、`textAnchor`、`pageAnchor` |
| **边界区域** | 使用绝对像素值的 `polygon` 坐标 | 使用相对坐标（0–1）的 `normalizedVertices` |
| **置信度分数** | 每个字段一个置信度 | 更精确的增强型置信度评分 |
| **附加字段** | 基本证件字段 | `country`、`documentCategory`、`nationality` 等附加字段 |
| **规范化值** | 仅提取的原始文本 | 包含用于日期和其他结构化数据的 `normalizedValue` |
| **响应结构** | 包含 `age`、`gender` 字段 | 同样包含 `age`、`gender` 字段，另有 `country`、`documentCategory` |
| **字段标识** | 使用字段名作为键 | 使用 `id` 和 `type` 更好地识别字段 |

### 迁移的好处

- **更高准确率**：OCR 准确率提升，置信度评分更优
- **更好的结构**：字段数据组织更清晰，并采用标准化坐标
- **更多数据**：更全面的证件信息提取
- **面向未来**：v3 持续开发并提供支持

### 功能

- **预训练模型**：利用 Verifik 开发的预训练模型，性能卓越
- **高准确率**：数据提取准确率出色，每个字段均附置信度分数
- **结构化数据**：返回组织有序的字段数据，包含边界区域和置信度
- **多种证件类型**：支持各类政府签发的身份证件和文件
- **验证流程**：所有提取的信息均经过严格的验证与核实
- `cropFace` 参数通过聚焦证件内容来帮助提高准确率。

### 身份证件示例

- [哥伦比亚身份证](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690232072151-image.jpeg)
- [墨西哥 INE](https://cdn.verifik.co/ocr/64404b1f9856cc8cebd762e7/1690301869522-image.png)

---

## 版本 2（已弃用）

> **DANGER: 已弃用**
**此版本已弃用，并将于 2026 年 11 月 25 日移除。** 请迁移至 v3 以获得持续支持。

查看旧版版本 2 接口参考（POST /v2/ocr/scan-studio）

**接口：** `POST https://api.verifik.co/v2/ocr/scan-studio`

旧版 v2 接口接受相同的 `image` 和 `documentType`（`CC`、`RUT`、`PA`、`ENSAPA`、`DNI`、`CCVE`、`RIFVE`、`TLCC`）参数，返回以字段名为键的 `OCRExtraction.details.fields`，以及指向 `https://api.verifik.co/v3/ocr/scan-studio` 的 `deprecation` 通知对象。

#### Node.js (v2)

```javascript
const response = await fetch("https://api.verifik.co/v2/ocr/scan-studio", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
  body: JSON.stringify({
    image: "/9j/4AAQSkZJRgABAQEASA....AAD/4gIoS=",
    documentType: "CC",
  }),
});
console.log(await response.json());
```

#### 200 Response (v2)

```json
{
  "data": {
    "age": "39",
    "client": "68f18d25aafc7dbd2a0bd416",
    "documentCategory": "Unknown",
    "documentNumber": "18.016.774",
    "documentType": "CCVE",
    "gender": "Male",
    "nationality": "VENEZOLANO",
    "OCRExtraction": {
      "details": {
        "docType": "VE",
        "confidence": 0.987,
        "fields": {
          "documentNumber": { "kind": "string", "value": "18.016.774", "confidence": 0.941 },
          "lastName": { "kind": "string", "value": "TOVAR RATTIA", "confidence": 0.92 },
          "firstName": { "kind": "string", "value": "JOSE DEL CARMEN", "confidence": 0.915 }
        }
      },
      "documentNumber": "18.016.774",
      "lastName": "TOVAR RATTIA",
      "firstName": "JOSE DEL CARMEN",
      "fullName": "JOSE DEL CARMEN TOVAR RATTIA"
    },
    "status": "ACTIVE_BUT_UNVERIFIED",
    "type": "ocr",
    "validationMethod": "SCAN_STUDIO",
    "_id": "68fab14516e502ba73138dd9"
  },
  "signature": {
    "dateTime": "October 23, 2025 10:50 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "5G4EJ",
  "deprecation": {
    "message": "This endpoint is deprecated. Please use the new endpoint instead.",
    "code": "DEPRECATED",
    "details": {
      "documentation": "https://docs.verifik.co/ocr-engines/scan-studio",
      "endpoint": "https://api.verifik.co/v2/ocr/scan-studio",
      "replacement": "https://api.verifik.co/v3/ocr/scan-studio"
    }
  }
}
```

纯文本 Markdown 参考

### 端点

```
POST https://api.verifik.co/v3/ocr/scan-studio
```

- 标头：`Content-Type: application/json`、`Authorization: Bearer <token>`
- 请求体必填参数：`image`（Base64 字符串或 HTTPS URL）、`documentType`（`CC`、`RUT`、`PA`、`ENSAPA`、`DNI`、`CCVE`、`RIFVE`、`TLCC`）。
