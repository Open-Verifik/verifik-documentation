# 墨西哥 — 专业执照

> 通过 CURP、执照号码或姓名，在官方专业执照登记册中查询墨西哥专业执照。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/mexico-cedula-profesional/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/cedula-profesional`

匹配时返回 fullName、matchMethod、ambiguous，以及包含 licenseNumber、title、profession、institution 和 registrationYear 的 cedulas[]。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | CURP 或 CEDULA（不区分大小写）。 |
| `documentNumber` | `string` | No | — | 17–18 个字符的 CURP（自动转为大写）或执照号码。 Example: `LOPE900501HDFGRN01`. |
| `firstName` | `string` | No | — | 名。2–80 个字符。 Example: `ANA`. |
| `lastName` | `string` | No | — | 两个姓氏，父姓在前。2–80 个字符。 Example: `LOPEZ RUIZ`. |

### Example Query

```json
{
  "documentType": "CURP",
  "documentNumber": "LOPE900501HDFGRN01",
  "firstName": "ANA",
  "lastName": "LOPEZ RUIZ"
}
```

### Sample Responses

#### 200 (CURP)

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": [
      "ANA",
      "LOPEZ",
      "RUIZ"
    ],
    "cedulas": [
      {
        "curp": "LOPE900501HDFGRN01",
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "10050101",
        "licenseType": "C1",
        "profession": "LICENCIATURA COMO MEDICO CIRUJANO",
        "registrationYear": 2019,
        "title": "LICENCIATURA COMO MEDICO CIRUJANO"
      },
      {
        "curp": "LOPE900501HDFGRN01",
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "20050101",
        "licenseType": "C1",
        "profession": "LICENCIATURA EN DERECHO",
        "registrationYear": 2019,
        "title": "LICENCIATURA EN DERECHO"
      }
    ],
    "curp": "LOPE900501HDFGRN01",
    "documentNumber": "LOPE900501HDFGRN01",
    "documentType": "CURP",
    "firstName": "ANA",
    "fullName": "ANA LOPEZ RUIZ",
    "lastName": "LOPEZ RUIZ",
    "matchMethod": "curp",
    "matchNote": null
  },
  "signature": {
    "dateTime": "October 20, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (name fallback)

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": [
      "ANA",
      "LOPEZ",
      "RUIZ"
    ],
    "cedulas": [
      {
        "curp": null,
        "firstName": "ANA",
        "fullName": "ANA LOPEZ RUIZ",
        "gender": "MUJER",
        "institution": "UNIVERSIDAD NACIONAL AUTONOMA DE MEXICO",
        "lastName": "LOPEZ RUIZ",
        "licenseNumber": "10000031",
        "licenseType": "C1",
        "profession": "LICENCIATURA COMO MEDICO CIRUJANO",
        "registrationYear": 2019,
        "title": "LICENCIATURA COMO MEDICO CIRUJANO"
      }
    ],
    "curp": "LOPE000003MDFRRN03",
    "documentNumber": "LOPE000003MDFRRN03",
    "documentType": "CURP",
    "firstName": "ANA",
    "fullName": "ANA LOPEZ RUIZ",
    "lastName": "LOPEZ RUIZ",
    "matchMethod": "curp_to_name",
    "matchNote": "Matched by name after CURP resolution; the registry had no direct CURP hit."
  },
  "signature": {
    "dateTime": "October 20, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType and documentNumber, or firstName and lastName, are required"
}
```

#### 409 (unavailable)

```json
{
  "code": "Conflict",
  "message": "Endpoint_out_of_service"
}
```

确认某人在官方专业执照登记册中持有专业执照（cédula profesional）。这是资质核验，本身不是身份证明。

发送**证件**或**姓名**之一：

- **CURP**（推荐）。先在登记册中查找与该 CURP 关联的执照。
- **执照号码。** 与 cédula 号码精确匹配。
- **姓名。** 对名加两个姓氏做忽略重音的精确匹配。

一个人可以持有多本执照，因此 `cedulas` 是数组。CURP 持有人的民事记录见 [墨西哥公民（CURP）](/verifik-zh/identity/mexico)。选民凭证见 [INE 验证](/verifik-zh/identity/mexico-ine)。仅需卫生执照时见 [卫生从业人员执照](/verifik-zh/identity/mexico-health-worker)。

## API reference

### How matching works

- **CURP。** 先返回与该 CURP 关联的执照（`matchMethod: "curp"`）。如果没有直接关联，Verifik 会解析 CURP 持有人的官方姓名，再搜索精确的全名匹配。这一步不另收费（`matchMethod: "curp_to_name"`，并带有 `matchNote`）。带有同一 CURP 的行优先。否则返回没有 CURP、但姓名精确匹配的行。
- **`ambiguous: true`** 表示这些行属于多个机构与注册年份分组，因此可能是同名者。请核对各行，或改用执照号码查询。
- **CEDULA。** 执照号码的精确匹配（`matchMethod: "license"`）。
- **姓名。** 忽略重音和大小写的全名精确匹配（`matchMethod: "name"`）。`ambiguous` 使用同一机构/年份规则。优先使用 CURP。

### Notes

- 有效 CURP 的持有人若没有执照，则返回 **404**，沙盒中也是如此。空的 `cedulas` 数组不是成功响应。
- `ambiguous: true` 表示各行跨越多个机构和注册年份。请核对各行，或按执照号码查询。
- 结果最多缓存 7 天，因此重复查询会很快。
- 沙盒人物 `ANA LOPEZ RUIZ`。包括 `LOPE900501HDFGRN01` 在内，除下列触发项以外的任何 CURP 都会返回两本执照的直接匹配。
- 包含 `000003` 的 CURP（例如 `LOPE000003MDFRRN03`）返回 `matchMethod: "curp_to_name"` 且 `cedulas[].curp: null`。这是把 CURP 改走姓名的情形。
- 包含 `000002` 的 CURP（例如 `LOPE000002MDFRRN02`）返回 **404**（有效 CURP，没有执照）。
- CURP `LOPE900404HDFNTF01`、执照 `90040401` 或 `lastName=NOTFOUND` 返回 **404**。
- `documentType=CEDULA` 且 `documentNumber=10000001` 返回一本法学执照。`firstName=ANA` 且 `lastName=AMBIGUA` 返回 `ambiguous: true`。
- 短于 17 或长于 18 个字符的 CURP，或无效的 `documentType`，返回 **409** `MissingParameter`。
- 无法连接登记册时，响应为 **409** `Endpoint_out_of_service`。请稍后重试。
- 相关：[墨西哥公民（CURP）](/verifik-zh/identity/mexico)、[INE 验证](/verifik-zh/identity/mexico-ine)、[卫生从业人员执照](/verifik-zh/identity/mexico-health-worker)、[学历证书（folio）](/verifik-zh/identity/mexico-siged-certificado)。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/mx/cedula-profesional
```

- Query params: `documentType`, `documentNumber`, `firstName`, `lastName`
