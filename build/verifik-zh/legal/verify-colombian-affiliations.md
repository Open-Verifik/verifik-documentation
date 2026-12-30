# 哥伦比亚 — 医疗与社会保障参保信息

> 通过 GET /v2/co/afiliaciones 查询哥伦比亚的 EPS、ARL、养老金（AP）、家庭补偿基金和离职金（cesantías）。
> Canonical docs: https://docs.verifik.co/verifik-zh/legal/verify-colombian-affiliations/

### Endpoint

**GET** `https://api.verifik.co/v2/co/afiliaciones`

仅支持带查询参数的 GET；请传入 documentType、documentNumber 和 date（DD/MM/YYYY）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、PA、PE 之一。 |
| `documentNumber` | `string` | Yes | — | 不含空格或标点的证件号码（最小长度由 API 强制要求）。 Example: `123456789`. |
| `date` | `string` | Yes | — | DD/MM/YYYY 格式的证件签发日期。 Example: `05/05/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "05/05/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "informaciónPersonal": {
      "fechaCorte": "2022-08-19",
      "documentoIdentidad": "CC 123456789",
      "primerNombre": "MATEO",
      "segundoNombre": "",
      "primerApellido": "VERIFIK",
      "segundoApellido": "",
      "sexo": "M"
    },
    "eps": {
      "fechaCorte": "2022-08-19",
      "eps": "FAMISANAR E.P.S. LTDA - CAFAM - COLSUBSIDIO -CM",
      "regimen": "Subsidiado",
      "fechaAfiliacion": "01/09/2020",
      "estadoAfiliacion": "Activo",
      "tipoAfiliado": "CABEZA DE FAMILIA",
      "departamentoMunicipio": "BOGOTA D.C."
    },
    "ap": {
      "fechaCorte": "2022-08-19",
      "pensiones": [
        {
          "regimenPensional": "PENSIONES: AHORRO INDIVIDUAL",
          "administradoraPensional": "SOCIEDAD ADMINISTRADORA DE FONDOS DE PENSIONES Y CESANTIAS PORVENIR SA",
          "fechaAfiliacionPensional": "1996-03-01",
          "estadoPensional": "Inactivo"
        }
      ]
    },
    "arl": {
      "fechaCorte": "2022-08-19",
      "riesgos": [
        {
          "administradora": "POSITIVA COMPAÑIA DE SEGUROS",
          "fecha": "2016-09-01",
          "estado": "Activa",
          "actividad": "…",
          "municipioLaboral": "Bogotá, D.C.- BOGOTÁ"
        }
      ]
    },
    "cajaCompensacion": {
      "fechaCorte": "2022-08-19",
      "cajas": []
    },
    "cesantias": {
      "fechaCorte": "2022-08-19",
      "cesantias": []
    }
  },
  "signature": {
    "dateTime": "August 30, 2022 2:49 PM",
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

#### 404 - Incorrect date

```json
{
  "code": "NotFound",
  "message": "The expedition date is incorrect."
}
```

#### 409 - Missing Parameters

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, PA, PE]"
}
```

#### 409 - Connection

```json
{
  "code": "Conflict",
  "message": "Unable to connect to the source. Please try again later."
}
```

Verifik 使用**证件类型**、**证件号码**和**证件签发日期**，从官方**医疗与社会保障**来源（包括 **RUAF / SISPRO** 流程）返回哥伦比亚个人的**参保和个人数据**。典型数据块包括 **EPS**（医疗）、**ARL**（职业风险）、**养老金（AP）**、**caja de compensación** 和 **cesantías**，来源返回时还包括**个人**字段。

此接口**仅支持 GET**（查询参数）。请在允许使用此类数据的情况下，将其用于**雇佣**、**福利**和**合规**核查。

## 此 API 返回的内容

- **个人**摘要（姓名、证件信息、性别、截止日期，如有）
- **EPS**：制度类型、参保日期、状态、市镇等
- **ARL**：风险条目，包含管理机构、活动和市镇
- **养老金（AP）**：养老金制度和管理机构
- **caja de compensación** 和 **cesantías** 数据块（可能为空数组）
- **已签名**的 Verifik 响应

## 功能

- 验证时**支持的证件类型**：**CC**、**CE**、**PA**、**PE**
- **签发日期**必须符合 **`DD/MM/YYYY`** 格式

## 使用场景

- **员工**与**承包商**入职
- **福利**与**薪资**资格核查

### 说明

- **`date`** 是**证件签发日期**，而非出生日期。
- 此路由仅以带**查询参数**的 **GET** 形式提供（当前后端没有 **POST**）。
- **`PE`** 指 **permiso especial de permanencia**（按本集成中的用法），而非表示政治公众人物的“PEP”。
- **404**（未找到记录或签发日期不正确）会计费。连接失败（验证码、超时或上游中断）返回 **409** 以及 `Unable to connect to the source. Please try again later.`，不计费。
- 响应字段可能包含**特殊类别个人数据**；仅在法律和政策允许的情况下使用。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/afiliaciones
```

- 查询参数：`documentType`、`documentNumber`、`date`
