# 智利 — 卫生工作者与医疗专业人员核验（SIS / RNPI）

> 通过 RUT 或全名，在官方国家个人医疗服务提供者登记系统（RNPI / Superintendencia de Salud）中核验智利的医生、外科医生、牙医、护士、助产士、医学技师和专科医生。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/chile-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/health-worker`

通过 RUT 或全名，在官方国家个人医疗服务提供者登记系统（RNPI）中核验智利的医生、外科医生、牙医、护士、助产士、医学技师和专科医生。也可通过别名 GET /v2/cl/medical-professional 使用。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | 智利 RUT 号码（例如 4738039-1 或 12443604-4）。省略 fullName 时必填。 |
| `documentNumber` | `string` | Conditional | — | rut 的别名。 Example: `4738039-1`. |
| `documentType` | `string` | No | — | 证件类型：RUT（默认）。 |
| `fullName` | `string` | Conditional | — | 医疗专业人员的全名（至少 3 个字符）。省略 RUT 时必填。 |

### Example Query

```json
{
  "documentNumber": "4738039-1",
  "documentType": "RUT"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "rut": "4738039-1",
    "documentType": "RUT",
    "documentNumber": "4738039-1",
    "fullName": "HERNANDEZ PARRA HECTOR",
    "profession": "MÉDICO CIRUJANO",
    "specialty": "CIRUGÍA GENERAL",
    "region": "BIOBÍO",
    "city": "CHILLÁN",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "rut": "4738039-1",
        "fullName": "HERNANDEZ PARRA HECTOR",
        "profession": "MÉDICO CIRUJANO",
        "specialty": "CIRUGÍA GENERAL",
        "category": "CONVENIO MÉDICOS",
        "entity": "RED NACIONAL DE PRESTADORES DE SALUD",
        "region": "BIOBÍO",
        "city": "CHILLÁN",
        "address": "CONSTITUCIÓN 664 OF. 214",
        "phone": "42-221469",
        "status": "ACTIVO",
        "source": "Datos.gob.cl / Registro Nacional de Prestadores de Salud"
      }
    ],
    "checkedSources": [
      "DATOS_GOB_CL_PRESTADORES_SALUD",
      "SUPERSALUD_RNPI_CHILE",
      "SERVICIOS_DE_SALUD_CHILE"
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
  "message": "Either rut (documentNumber) or fullName is required."
}
```

通过 **RUT（`documentNumber` 或 `rut`）**或**全名（`fullName`）**验证和核实智利共和国的医疗专业人员和个人医疗服务提供者。

该服务查询由 **Superintendencia de Salud (SIS)** 维护的官方 **Registro Nacional de Prestadores Individuales de Salud (RNPI)**，对医学学位、认可专科、颁发机构和专业注册状态提供经认证的确认。

- **认证卫生职业：** 验证医生、外科医生（*médico cirujano*）、牙医（*cirujano dentista*）、护士、助产士、医学技师和物理治疗师。
- **认证医学专科：** 确认由 CONACEM 或认可大学认证的医学专科及亚专科。
- **官方合规：** 对于诊所、远程医疗平台、健康保险机构（FONASA / ISAPRE）和药房核验服务提供者资质必不可少。

---

## API 参考

### 说明

- 使用 `rut` / `documentNumber` 或 `fullName`。
- RUT 号码可带或不带点号和连字符（例如 `4.738.039-1` 或 `4738039-1`）。
- 在沙盒模式下，测试 RUT 包括 `4738039-1`（Médico Cirujano - Cirugía General）和 `12443604-4`（Médico Cirujano - Traumatología）。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/cl/health-worker
```

- 查询参数：`rut`、`documentNumber`、`documentType`、`fullName`
