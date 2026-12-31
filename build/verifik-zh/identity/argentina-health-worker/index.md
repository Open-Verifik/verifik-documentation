# 阿根廷 — 卫生工作者与医疗专业人员核验（SISA / REFEPS）

> 通过联邦卫生专业人员登记系统（REFEPS / SISA / Ministerio de Salud），验证阿根廷国家和省级辖区内的医生、牙医、心理学家、护士及其他医疗专业人员。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/argentina-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/health-worker`

通过联邦卫生专业人员登记系统（REFEPS / SISA），验证阿根廷国家和省级辖区内的医生、牙医、心理学家、护士及其他医疗专业人员。也可通过别名 GET /v2/ar/cedula/medico-profesional 使用。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 阿根廷 DNI（例如 20123456 或 28456789）。省略 fullName 时必填。 |
| `documentType` | `string` | No | — | 证件类型：DNI（默认）。 |
| `fullName` | `string` | Conditional | — | 医疗专业人员的全名。省略 DNI 时必填。 |
| `matricula` | `string` | No | — | 省级或国家级专业执照号码（可选筛选条件）。 |

### Example Query

```json
{
  "documentNumber": "20123456",
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "20123456",
    "fullName": "ANDREA GOMEZ",
    "profession": "MÉDICO",
    "specialty": "CARDIOLOGÍA",
    "jurisdiction": "BUENOS AIRES",
    "licenseNumber": "142857",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "documentNumber": "20123456",
        "fullName": "ANDREA GOMEZ",
        "profession": "MÉDICO",
        "specialty": "CARDIOLOGÍA",
        "licenseNumber": "142857",
        "licenseType": "PROVINCIAL",
        "jurisdiction": "BUENOS AIRES",
        "status": "HABILITADO",
        "source": "SISA - Registro Federal de Profesionales de la Salud (REFEPS)"
      }
    ],
    "checkedSources": [
      "SISA_REFEPS_ARGENTINA",
      "MINISTERIO_SALUD_ARGENTINA"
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
  "message": "Either documentNumber (DNI) or fullName is required."
}
```

通过 **DNI（`documentNumber`）**或**全名（`fullName`）**验证和核实阿根廷共和国全境的医疗专业人员和医护从业者，并可选填专业执照号码（**`matricula`**）。

该服务查询 **Ministerio de Salud de la Nación (MSAL)** 旗下 **Sistema de Información Sanitaria Argentino (SISA)** 中集成的官方 **Registro Federal de Profesionales de la Salud (REFEPS)**，确认专业执照号码、学位、专科、省级卫生主管部门和执业授权状态。

- **覆盖国家和省级：** 整合 23 个省和布宜诺斯艾利斯自治市（CABA）的记录。
- **全面的卫生专业领域：** 验证医生（*médicos*）、牙医（*odontólogos*）、心理学家、护士、药剂师和生物化学师。
- **认证专科：** 确认在省级专业协会和国家卫生部登记的医学及临床专科。

---

## API 参考

### 说明

- 使用 `documentNumber`（DNI）或 `fullName`。
- 可将 `matricula` 与 `documentNumber` 或 `fullName` 一起提供，以缩小省级登记的范围。
- 在沙盒模式下，测试 DNI 包括 `20123456`（Médico - Cardiología）和 `28456789`（Médico - Pediatría）。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/ar/health-worker
```

- 查询参数：`documentNumber`、`documentType`、`fullName`、`matricula`
