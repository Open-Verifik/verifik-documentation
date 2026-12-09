# 哥伦比亚 — 婚姻民事登记（SCCRC）

> 通过 GET /v2/co/registraduria/matrimonio（Registraduría SCCRC），按证件、姓名或序列号搜索哥伦比亚婚姻民事登记记录。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-registraduria-matrimonio/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/matrimonio`

用于 婚姻登记 查询。同一集成也支持带 JSON 正文的 POST。GET 使用如下所示的查询参数。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NUIP/CC；需要 sexo Example: `10000001`. |
| `sexo` | `string` | Conditional | — | 证件或姓名搜索时必填（MASCULINO / FEMENINO） |
| `serial` | `string` | Conditional | — | 婚姻登记序列号 Example: `0042012345`. |
| `primerNombre` | `string` | Conditional | — | 第一名（姓名模式） Example: `JUAN`. |
| `primerApellido` | `string` | Conditional | — | 第一姓（姓名模式） Example: `PEREZ`. |
| `fecha` | `string` | Conditional | — | 结婚日期 DD/MM/YYYY（姓名模式） Example: `20/06/2015`. |
| `segundoNombre` | `string` | No | — | 第二名 Example: `CARLOS`. |
| `segundoApellido` | `string` | No | — | 第二姓 Example: `GOMEZ`. |

### Example Query

```json
{
  "documentNumber": "10000001",
  "sexo": "MASCULINO",
  "serial": "0042012345",
  "primerNombre": "JUAN",
  "primerApellido": "PEREZ",
  "fecha": "20/06/2015",
  "segundoNombre": "CARLOS",
  "segundoApellido": "GOMEZ"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "10000001",
    "firstName": "JUAN CARLOS",
    "lastName": "PEREZ GOMEZ",
    "fullName": "JUAN CARLOS PEREZ GOMEZ",
    "arrayName": [
      "JUAN",
      "CARLOS",
      "PEREZ",
      "GOMEZ"
    ],
    "sexo": "MASCULINO",
    "serial": "0042012345",
    "oficina": "NOTARIA UNICA - BOGOTA D.C.",
    "fecha": "20/06/2015",
    "recordType": "REGISTRO CIVIL DE MATRIMONIO"
  },
  "signature": {
    "dateTime": "July 20, 2026 12:00 PM",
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
  "message": "Provide serial, or documentNumber+sexo, or name fields with sexo and fecha"
}
```

查询 **Registraduría Nacional del Estado Civil**（**SCCRC**）的 **婚姻民事登记簿**（*registro civil de matrimonio*）。

请提供 **一种** 搜索模式：

1. **`documentNumber` + `sexo`** — 证件搜索（单条记录）
2. **`primerNombre` + `primerApellido` + `sexo` + `fecha`** — 姓名搜索（可能返回 **`matches`**）
3. **`serial`** — 序列号搜索（单条记录）

## 此 API 返回的内容

- 单条记录 **或** **`matches`** 数组（姓名模式）
- **`documentNumber`**、**`documentType`**、姓名、**`sexo`**、**`serial`**
- 可用时的 **`oficina`** / **`expeditionPlace`**、**`fecha`**
- **`recordType`** — `REGISTRO CIVIL DE MATRIMONIO`
- **已签名**的 Verifik 响应包装

## 功能

- 三种搜索模式：**证件**、**姓名** 或 **序列号**
- 姓名模式可能返回 **`matches`**；证件/序列号返回单个对象
- **GET** 与 **POST** 共用同一处理程序

## 使用场景

- 为 KYC / 合规确认 **婚姻登记** 命中
- 解析与已知证件关联的婚姻序列号
- 仅有传记数据时的姓名筛查

### 说明（Notes）

- 请**恰好提供一种**搜索模式（不要将序列号与证件/姓名字段混用）。
- **沙箱：** 证件号 **`10000001`–`10000010`**；姓名模式遵循与[按姓名查询](/verifik-zh/identity-validation/colombia/colombian-citizen-by-name)相同的沙箱档案。
- 来源暂时不可用时可能表现为 **409**（`Endpoint_out_of_service`）。
- 相关：[按证件查询公民](/verifik-zh/identity-validation/colombia/colombian-citizen)、[按姓名查询公民](/verifik-zh/identity-validation/colombia/colombian-citizen-by-name)、[按序列号查询民事登记](/verifik-zh/identity/colombia-registraduria-serial)、[Registraduría 证明](/verifik-zh/identity/colombia-registraduria-certificate)。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/matrimonio
```

- Query params: `documentNumber`, `sexo`, `serial`, `primerNombre`, `primerApellido`, `fecha`, `segundoNombre`, `segundoApellido`
