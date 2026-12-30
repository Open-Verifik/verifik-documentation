# 巴拿马 — 卫生工作者与医疗专业人员核验（MINSA / Consejo Técnico de Salud）

> 通过 Cédula 或全名，在卫生部（MINSA）官方人员及卫生专业人员登记中核验巴拿马的医生、专科医生、牙医、护士、药剂师和医学技师。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/panama-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/health-worker`

通过 Cédula 或全名，在卫生部（MINSA）官方登记中核验巴拿马的医生、专科医生、牙医、护士、药剂师和医学技师。也可通过别名 GET /v2/pa/medical-professional 使用。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | 巴拿马 Cédula（例如 8-224-2444 或 8-0224-02444）。省略 fullName 时必填。 |
| `documentNumber` | `string` | Conditional | — | cedula 的别名。标准证件号码参数。 Example: `8-224-2444`. |
| `documentType` | `string` | No | — | 证件类型：CEDULA（默认）或 CCPA。 |
| `fullName` | `string` | Conditional | — | 卫生专业人员的全名（至少 3 个字符）。省略证件号码时必填。 |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "documentType": "CEDULA"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "cedula": "8-224-2444",
    "cedulaPadded": "8-0224-02444",
    "documentType": "CEDULA",
    "documentNumber": "8-224-2444",
    "fullName": "LOURDES N SUAREZ",
    "position": "MEDICO ESPECIALISTA I",
    "professionCategory": "MÉDICO ESPECIALISTA",
    "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
    "startDate": "14-01-1993",
    "contractStatus": "PERMANENTE",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "cedula": "8-224-2444",
        "cedulaPadded": "8-0224-02444",
        "fullName": "LOURDES N SUAREZ",
        "position": "MEDICO ESPECIALISTA I",
        "professionCategory": "MÉDICO ESPECIALISTA",
        "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
        "employeeNumber": "42080",
        "startDate": "14-01-1993",
        "contractStatus": "PERMANENTE",
        "status": "ACTIVO",
        "source": "Ministerio de Salud de Panamá (MINSA) - Registro Oficial de Personal de Salud"
      }
    ],
    "checkedSources": [
      "MINSA_PANAMA_REGISTRO_PERSONAL_SALUD",
      "CONSEJO_TECNICO_SALUD_PANAMA"
    ],
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Health worker record not found for the provided identifier."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either cedula (documentNumber) or fullName is required."
}
```

验证并获取巴拿马医生、专科医生、牙医、护士、药剂师和医学技师的登记信息。可按 **Cédula（`documentNumber` 或 `cedula`）**或按**全名（`fullName`）**查询。

该核验查询由卫生部（*Ministerio de Salud — MINSA*）和卫生技术委员会（*Consejo Técnico de Salud*）维护的官方登记，返回执业状况、类别、职位、所属机构和起始日期。

- **全国覆盖：** 涵盖巴拿马共和国全境的公共卫生机构、医务人员和持证专业人员。
- **多职业识别：** 识别全科医生、专科医生、牙医、注册护士和药房人员。
- **身份一致性：** 验证巴拿马 Cédula 的官方格式（标准格式 `X-XXX-XXXX` 和补零格式 `X-XXXX-XXXXX`）。

---

## API 参考

### 说明

- 每次查询使用 `cedula` / `documentNumber` 或 `fullName`。
- 巴拿马 cédula 号码接受带连字符（`8-224-2444`）、补零（`8-0224-02444`）或纯数字格式。
- 在沙盒模式（`isSandbox`）下，请使用测试 cédula `8-224-2444`（Médico Especialista）或 `8-222-1461`（Odontólogo）。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/pa/health-worker
```

- 查询参数：`cedula`、`documentNumber`、`documentType`、`fullName`
