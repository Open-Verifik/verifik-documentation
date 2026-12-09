# 哥伦比亚 — 按序列号查询民事登记（SCCRC）

> 通过 GET /v2/co/registraduria/serial（Registraduría SCCRC），使用序列号定位哥伦比亚出生民事登记记录。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/colombia-registraduria-serial/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/serial`

当您拥有 民事登记序列号 并需要关联身份字段时使用此端点。同一集成也支持带 JSON 正文的 POST。GET 使用如下所示的查询参数。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `serial` | `string` | Yes | — | 民事登记序列号（最多 10 位数字；允许前导零） Example: `0031058170`. |

### Example Query

```json
{
  "serial": "0031058170"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "10000001",
    "firstName": "ALIXON DAYANA",
    "lastName": "TORRES MORA",
    "fullName": "ALIXON DAYANA TORRES MORA",
    "arrayName": [
      "ALIXON",
      "DAYANA",
      "TORRES",
      "MORA"
    ],
    "sexo": "FEMENINO",
    "serial": "0031058170",
    "oficina": "NOTARIA UNICA - BOGOTA D.C.",
    "expeditionPlace": "NOTARIA UNICA - BOGOTA D.C.",
    "fecha": "15/03/1990",
    "dateOfBirth": "15/03/1990",
    "recordType": "REGISTRO CIVIL DE NACIMIENTO"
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
  "message": "missing serial"
}
```

使用登记文件上印制的 **序列号**，从 **Registraduría Nacional del Estado Civil**（**SCCRC**）定位 **出生民事登记** 记录（*registro civil de nacimiento*）。

在已掌握民事登记序列号时，可补充[按证件查询公民](/verifik-zh/identity-validation/colombia/colombian-citizen)与[按姓名查询](/verifik-zh/identity-validation/colombia/colombian-citizen-by-name)。

## 此 API 返回的内容

- **`documentNumber`**、**`documentType`** — 存在时的 NUIP/CC
- **`firstName`**、**`lastName`**、**`fullName`**、**`arrayName`**
- **`sexo`**、**`serial`**
- 可用时的 **`oficina`** / **`expeditionPlace`**、**`fecha`** / **`dateOfBirth`**
- **`recordType`** — `REGISTRO CIVIL DE NACIMIENTO`
- **已签名**的 Verifik 响应包装

## 功能

- 按 *registro civil de nacimiento* 上印制的 **序列号** 查询
- 单条记录响应（非 `matches` 数组）
- **GET** 与 **POST** 共用同一处理程序

## 使用场景

- 数字化或核验实体 **registro civil** 上的数据
- 根据已知民事登记序列号解析 NUIP/CC
- 审计轨迹存储序列号而非证件号

### 说明（Notes）

- **`serial`** 仅为数字（接受前导零填充）。
- **沙箱示例序列号：** `0031058170`（映射到沙箱证件号 **`10000001`–`10000010`** 范围）。
- 来源暂时不可用时可能表现为 **409**（`Endpoint_out_of_service`）。
- 相关：[Registraduría 证明](/verifik-zh/identity/colombia-registraduria-certificate)、[按姓名查询公民](/verifik-zh/identity-validation/colombia/colombian-citizen-by-name)、[婚姻登记](/verifik-zh/identity/colombia-registraduria-matrimonio)。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/serial
```

- Query params: `serial`
