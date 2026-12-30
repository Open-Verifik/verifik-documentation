# 巴西 — 执业医生（CRM）

> 通过 CRM 注册号和州（UF）或全名验证并查询巴西医疗专业人员，可选择使用 CPF 和出生日期进行交叉验证。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/brazil-medical-professional/

### Endpoint

**GET** `https://api.verifik.co/v2/br/medical-professional`

通过 CRM 注册号和州（UF）或全名验证并查询巴西医疗专业人员，可选择使用 CPF 和出生日期进行交叉验证。也可通过别名 GET /v2/br/health-worker 使用。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 按 CRM 注册号查询时，请设为 CRM。 |
| `documentNumber` | `string` | No | — | 医生的 CRM 注册号（最多 7 位数字）。别名：crm。 Example: `123456`. |
| `uf` | `string` | No | — | 巴西州的 2 位字母代码（AC、AL、AM、AP、BA、CE、DF、ES、GO、MA、MG、MS、MT、PA、PB、PE、PI、PR、RJ、RN、RO、RR、RS、SC、SE、SP、TO）。 |
| `cpf` | `string` | No | — | 11 位巴西 CPF（带或不带格式均可），用于与 dateOfBirth 交叉验证。 Example: `12345678909`. |
| `dateOfBirth` | `string` | No | — | DD/MM/YYYY 格式的出生日期，用于与 cpf 交叉验证。 Example: `15/05/1980`. |
| `fullName` | `string` | No | — | 医生全名（至少 3 个字符）。 Example: `CARLOS EDUARDO SILVA`. |

### Example Query

```json
{
  "documentType": "CRM",
  "documentNumber": "123456",
  "uf": "SP",
  "cpf": "12345678909",
  "dateOfBirth": "15/05/1980",
  "fullName": "CARLOS EDUARDO SILVA"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ambiguous": false,
    "arrayName": [
      "CARLOS",
      "EDUARDO",
      "SILVA"
    ],
    "cpf": null,
    "crm": "123456",
    "dateOfBirth": null,
    "documentNumber": "123456",
    "documentType": "CRM",
    "firstName": "CARLOS",
    "fullName": "CARLOS EDUARDO SILVA",
    "identityValidated": null,
    "isActive": true,
    "isHealthWorker": true,
    "lastName": "EDUARDO SILVA",
    "licenses": [
      {
        "crm": "123456",
        "fullName": "CARLOS EDUARDO SILVA",
        "isActive": true,
        "registrationType": "Principal",
        "registrationTypeCode": "P",
        "specialties": [
          {
            "name": "CARDIOLOGIA",
            "raw": "CARDIOLOGIA - RQE Nº: 45120",
            "rqe": "45120"
          },
          {
            "name": "CLÍNICA MÉDICA",
            "raw": "CLÍNICA MÉDICA - RQE Nº: 32110",
            "rqe": "32110"
          }
        ],
        "status": "Regular",
        "statusCode": "A",
        "statusDescription": "Médico que está regularmente inscrito no Conselho Regional de Medicina e se encontra apto ao exercício da medicina.",
        "uf": "SP",
        "updatedAtDate": "01/11/2026"
      }
    ],
    "matchMethod": "crm_uf",
    "registrationType": "Principal",
    "registrationTypeCode": "P",
    "specialties": [
      {
        "name": "CARDIOLOGIA",
        "raw": "CARDIOLOGIA - RQE Nº: 45120",
        "rqe": "45120"
      },
      {
        "name": "CLÍNICA MÉDICA",
        "raw": "CLÍNICA MÉDICA - RQE Nº: 32110",
        "rqe": "32110"
      }
    ],
    "status": "Regular",
    "statusCode": "A",
    "statusDescription": "Médico que está regularmente inscrito no Conselho Regional de Medicina e se encontra apto ao exercício da medicina.",
    "uf": "SP",
    "updatedAtDate": "01/11/2026"
  },
  "signature": {
    "dateTime": "November 4, 2026 6:30 PM",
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
  "message": "Either (documentNumber/crm and uf) or fullName is required."
}
```

验证并获取巴西全部 27 个州级辖区（*Unidades Federativas* — `UF`）注册医生的登记信息。您可以按 **CRM 号码和州（`uf`）**或按**全名（`fullName`）**查询。

按 CRM 号码和 `uf` 查询时，您还可以选择提供医生的 11 位 `cpf` 和 `dateOfBirth`（`DD/MM/YYYY`），以交叉验证这些身份信息是否与注册医生匹配（`identityValidated: true | false`）。

## API 参考

### 注册状态代码（`statusCode` / `status`）

| Code | 状态标签 | `isActive` | 说明 |
| :---: | :--- | :---: | :--- |
| `A` | `Regular` | `true` | 医生已正常注册并获准行医。 |
| `B` | `Suspensão parcial permanente` | `false` | 因致残状况而永久性部分停业。 |
| `C` | `Cassado` | `false` | 经最终职业道德裁决后，行医执照被吊销。 |
| `E` | `Inoperante` | `false` | 超过五年未执业或下落不明。 |
| `F` | `Falecido` | `false` | 已故。 |
| `G` | `Sem o exercício da profissão na UF` | `false` | 未在所查询的州（`UF`）执业。 |
| `I` | `Interdição cautelar - total` | `false` | 预防性全面禁止行医。 |
| `J` | `Suspenso por ordem judicial - parcial` | `false` | 依法院命令部分停业。 |
| `L` | `Cancelado` | `false` | 应持有人请求或因行政期限届满而注销注册。 |
| `M` | `Suspensão total temporária` | `false` | 因致残状况而临时全面停业。 |
| `N` | `Interdição cautelar - parcial` | `false` | 预防性部分执业禁止。 |
| `O` | `Suspenso por ordem judicial - total` | `false` | 依法院命令全面停业。 |
| `P` | `Aposentado` | `false` | 因退休而注销注册。 |
| `R` | `Suspensão temporária` | `false` | 因纪律处分程序而临时停业（最长 30 天）。 |
| `S` | `Suspenso - total` | `false` | 因致残状况而全面停业。 |
| `T` | `Transferido` | `false` | 注册已转至其他州（`UF`）。 |
| `X` | `Suspenso - parcial` | `false` | 因致残状况而部分停业。 |

### 注册类型（`registrationTypeCode` / `registrationType`）

| Code | 注册类型 |
| :---: | :--- |
| `P` | `Principal` |
| `S` | `Secundária` |
| `V` | `Provisória` |
| `T` | `Temporária` |
| `E` | `Estudante Médico Estrangeiro` |

### 沙盒测试数据

在沙盒环境中使用以下结果固定的测试标识：

| `documentNumber` (`crm`) | `uf` | `fullName` | 场景 |
| :--- | :---: | :--- | :--- |
| `123456` | `SP` | `CARLOS EDUARDO SILVA` | 在册执业医生（`statusCode: "A"`、`status: "Regular"`、`isActive: true`，专科为心脏病学和内科）。传入 `cpf=12345678909` 和 `dateOfBirth=15/05/1980` 可得到 `identityValidated: true`。 |
| `654321` | `RJ` | `MARIANA COSTA OLIVEIRA` | 暂时停业（`statusCode: "R"`、`status: "Suspensão temporária"`、`isActive: false`）。 |
| `777777` | `MG` | `ROBERTO ALMEIDA SANTOS` | 已退休（`statusCode: "P"`、`status: "Aposentado"`、`isActive: false`）。 |
| `999999` or `90040401` | `SP` | — | 返回 `404 NotFound` 模拟结果。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/br/medical-professional
```

- 查询参数：`documentType`、`documentNumber`、`uf`、`cpf`、`dateOfBirth`、`fullName`
