# 墨西哥 — ISSSTE 社会保障参保信息

> 通过 CURP 核验墨西哥公共部门社会保障（ISSSTE）参保情况及官方未参保证明，包括劳动状态、官方 folio、证明 UUID 和数字印章。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/mexico-issste/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/issste/affiliation`

通过 CURP 核验墨西哥公共部门社会保障（ISSSTE）参保情况及官方未参保证明，包括劳动状态、官方 folio、证明 UUID 和数字印章。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 墨西哥 CURP（18 个字符），不区分大小写。 Example: `LOPE900501HDFGRN01`. |
| `documentType` | `string` | No | `CURP` | 证件类型。允许值：CURP。 Values: `CURP`. |
| `includePdf` | `boolean` | No | `false` | 是否在 certificate.pdfBase64 中返回以 Base64 编码的官方数字签名 PDF 证明。 Example: `true`. |

### Example Query

```json
{
  "documentNumber": "LOPE900501HDFGRN01",
  "documentType": "CURP",
  "includePdf": true
}
```

### Sample Responses

#### 200 (Inactive / Non-affiliated)

```json
{
  "data": {
    "documentType": "CURP",
    "documentNumber": "LOPE900501HDFGRN01",
    "curp": "LOPE900501HDFGRN01",
    "firstName": "MARIA ELENA",
    "lastName": "LOPEZ GARCIA",
    "fullName": "MARIA ELENA LOPEZ GARCIA",
    "paternalSurname": "LOPEZ",
    "maternalSurname": "GARCIA",
    "dateOfBirth": "1990-05-01",
    "sex": "M",
    "gender": "MUJER",
    "affiliationStatus": "INACTIVO",
    "affiliationStatusDescription": "El ciudadano cuenta con registro previo en el ISSSTE pero se encuentra actualmente inactivo (sin relación laboral vigente en el sector público federal).",
    "certificate": {
      "institution": "Instituto de Seguridad y Servicios Sociales de los Trabajadores del Estado",
      "certificateType": "Constancia de acreditación de no afiliación",
      "folio": "082603377",
      "uuid": "1E031D08-A497-4A4B-B273-C8157CC8100C",
      "issuedAt": "29/10/2026 11:38:02 p. m.",
      "digitalSeal": "RCTlkw4xRsjDNzt0AO+/XXv6rWi2sAuzvNpALi7RCcIZ9qJOPOJRcAORXY/2VNtNcxYiE9IfL8KFHiKTYRQmqfQexN2hmQfUSaZVstY7W/2assOHy5L8DA1sK73Qd+ax51CZMbBnoxd8UGWe0r53koHTS2g0jkzf7yE+BQN58qg="
    }
  },
  "signature": {
    "dateTime": "October 30, 2026 11:30 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Missing / Invalid Parameter)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Verifik 的**墨西哥 ISSSTE 参保 API** 让机构、雇主和合规团队能够直接使用 18 位 **CURP**（*Clave Única de Registro de Población*）核验公民的公共部门社会保障参保状态，并获取官方未参保证明：

- **劳动状态核验**：判断该人在联邦公共部门社会保障登记中当前为在职（*ACTIVO*）、有历史记录但已停用（*INACTIVO*）还是未找到（*NO LOCALIZADO*）。
- **经认证的数字信息**：提取官方证明的元数据，包括条码 folio 编号、唯一标识符（UUID）、签发时间戳和加密数字印章。
- **官方签名 PDF 文件**：根据请求（`includePdf=true`）生成并下载以 Base64 编码的官方数字签名 PDF 证明（*Constancia de Acreditación de No Afiliación*）。
- **联邦人口信息验证**：验证并返回公民的官方法定姓名，拆分为 `firstName`、`paternalSurname`、`maternalSurname`、`dateOfBirth`、`sex` 和 `gender`。

---

## 此 API 验证哪些内容？

- **参保状态（`affiliationStatus`）**：说明该人是否与墨西哥政府存在有效的公共部门劳动关系（`ACTIVO`）、曾在联邦公共部门工作但现已停用（`INACTIVO`），或从未有登记的缴费记录（`NO LOCALIZADO`）。
- **人口信息确认**：核验公民身份并返回标准化的人口属性：`firstName`、`lastName`、`paternalSurname`、`maternalSurname`、`dateOfBirth`（`YYYY-MM-DD`）、`sex` 和 `gender`。
- **数字证明核验（`certificate`）**：返回官方证明的详细信息：
  - `folio`：条码旁印刷的唯一登记 folio（例如 `082611565`）。
  - `uuid`：用于追踪证明记录的官方加密 UUID。
  - `issuedAt`：证明生成的准确日期和时间。
  - `digitalSeal`：以 base64 编码的官方加密哈希，确保防篡改的法律效力。
  - `pdfBase64`：（可选）完整的官方数字签名 PDF 证明。
- **Verifik 加密签名**：每个响应均由 Verifik 签名，以证明来源和时间戳的完整性。

---

## API 参考

### 说明

- 此接口的起始价格为 **`0.50` 额度**。
- 返回 404（未找到记录）或 409（验证错误）的查询不扣除额度。
- 要获取完整的数字签名 PDF 文件，请提供查询参数 `includePdf=true`。

---

## 沙盒与测试

在**沙盒环境**（`mode: sandbox`）中测试时，不扣除额度，并返回固定的模拟数据：

| 测试档案 / 用例 | 证件号码 | 预期结果 | 说明 |
| --- | --- | --- | --- |
| **标准未激活档案** | `LOPE900501HDFGRN01` | `200 OK` | 有效的测试人物 `MARIA ELENA LOPEZ GARCIA`，状态 `INACTIVO`，经认证的 folio `082603377`。 |
| **附带 Base64 PDF 证明** | `LOPE900501HDFGRN01` (`includePdf=true`) | `200 OK` | 在 `certificate.pdfBase64` 中包含官方签名的 PDF 证明。 |
| **测试档案 2** | `PERJ900502HDFRRD02` | `200 OK` | 有效的测试人物 `JOSE ANTONIO PEREZ RODRIGUEZ`。 |
| **测试档案 3** | `MARF900503HDFRNF03` | `200 OK` | 有效的测试人物 `CARLA ISABEL MARTINEZ FERNANDEZ`。 |
| **未找到记录（404）** | `LOPE900404HDFNTF01` | `404 Not Found` | 模拟未找到或不存在的 CURP。 |
| **CURP 格式无效（409）** | `INVALID123` | `409 Conflict` | 返回 `MissingParameter` 或 `InvalidDocumentFormat`。 |

---

## 常见使用场景

- **入职与聘前合规**：核实加入私营企业的候选人没有在任的公共部门职务或利益冲突。
- **学校与大学注册**：自动获取医疗补贴和奖学金所需的官方未参保证明，简化学生和教职员工注册流程。
- **法律与社会保障审计**：为劳动背景调查提供带有数字印章和条码 folio 编号的可验证审计轨迹。

---

## 相关接口

- [🇲🇽 墨西哥 — CURP](/verifik-zh/identity/mexico)：通过 CURP 全面验证人口信息。
- [🇲🇽 墨西哥 — RFC 与税务合规](/verifik-zh/identity/mexico-rfc)：双向 RFC 验证及 SAT 第 69 条 / 第 69-B 条合规验证。
- [🇲🇽 墨西哥 — 专业执照](/verifik-zh/identity/mexico-cedula-profesional)：查询官方大学学位和专业执照。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/mx/issste/affiliation
```

- 查询参数：`documentNumber`、`documentType`、`includePdf`
