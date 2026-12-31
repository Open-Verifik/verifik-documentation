# 哥伦比亚 — PACO 反腐败观察站

> 通过哥伦比亚官方反腐败门户，查询整合后的诚信记录、SIRI 纪律处分、财政责任以及 SECOP 公共合同处罚。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/colombia-paco-anticorruption/

### Endpoint

**GET** `https://api.verifik.co/v2/co/paco`

*别名路由：* GET https://api.verifik.co/v2/co/anticorruption

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 证件号码或税号（NIT 或 CC，不含空格或连字符）。例如 900123456 或 75086330。 |
| `documentType` | `string` | No | — | 证件类型：CC（默认）、CE、NIT、TI、PAS。 |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "900123456"
}
```

### Sample Responses

#### 200 (Sanctions / Penalties Detected)

```json
{
  "data": {
    "documentType": "NIT",
    "documentNumber": "900123456",
    "contractorName": "CONSTRUCTORA NACIONAL S.A.S.",
    "hasSanctions": true,
    "summary": {
      "siriDisciplinaryCount": 0,
      "fiscalLiabilityCount": 1,
      "secopPenaltyCount": 1,
      "totalSanctions": 2
    },
    "contractSummaryByPlatform": {
      "secopI": {
        "count": 4,
        "totalValue": 1250000000
      },
      "secopII": {
        "count": 8,
        "totalValue": 3480000000
      },
      "colombiaCompraEficiente": {
        "count": 1,
        "totalValue": 150000000
      }
    },
    "sanctions": [
      {
        "type": "FISCAL",
        "entity": "CONTRALORÍA GENERAL DE LA REPÚBLICA",
        "sanctionDate": "2024-03-12",
        "description": "Fallo con responsabilidad fiscal por ejecución irregular de obra pública",
        "amount": 185000000,
        "status": "VIGENTE"
      },
      {
        "type": "PENALIDAD_SECOP",
        "entity": "ALCALDÍA MAYOR DE BOGOTÁ",
        "sanctionDate": "2025-01-20",
        "description": "Declaratoria de incumplimiento contractual con cobro de cláusula penal pecuniaria",
        "amount": 75000000,
        "status": "EN_FIRME"
      }
    ],
    "reportPdfUrl": "https://api.verifik.co/storage/reports/paco-900123456-cert.pdf"
  },
  "signature": {
    "dateTime": "2026-10-30 20:20:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Compliance Record)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "contractorName": "MARIA FERNANDA ROJAS",
    "hasSanctions": false,
    "summary": {
      "siriDisciplinaryCount": 0,
      "fiscalLiabilityCount": 0,
      "secopPenaltyCount": 0,
      "totalSanctions": 0
    },
    "contractSummaryByPlatform": {
      "secopI": {
        "count": 0,
        "totalValue": 0
      },
      "secopII": {
        "count": 2,
        "totalValue": 45000000
      },
      "colombiaCompraEficiente": {
        "count": 0,
        "totalValue": 0
      }
    },
    "sanctions": [],
    "reportPdfUrl": null
  },
  "signature": {
    "dateTime": "2026-10-30 20:20:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required"
}
```

**Portal Anticorrupción de Colombia（PACO）**是由 **Secretaría de Transparencia de la Presidencia de la República** 管理的国家透明度观察平台和诚信信息中心。

PACO 整合并交叉比对哥伦比亚主要监督机构的数据：
1. **SIRI（Sistema de Información de Registro de Inhabilidades y Sanciones）**：主管纪律机构登记的资格取消和纪律处分。
2. **Boletín de Responsables Fiscales**：Contraloría General de la República 作出的尚未了结的财政责任裁定。
3. **SECOP I、SECOP II 和 Tienda Virtual**：行政合同违约罚款、合同失效声明以及采购资格取消（*inhabilidades para contratar con el Estado*）。
4. **历史公共合同记录**：在市级、省级和国家级公共实体执行的合同数量和总金额。

---

## API 参考

### 使用场景

- **第三方与供应商尽职调查：** 在签订合同之前，将潜在供应商和承包商与政府范围内的禁止交易名单进行比对。
- **并购与合资：** 对哥伦比亚的目标实体及其高管进行法定合规审计。
- **公共采购合规：** 核实缔约资格（*habilidad contractual*），避免签订依据 Ley 80 de 1993 和 Ley 1474 de 2011（反腐败法）属于无效的公共合同。

---

## 沙盒测试

在沙盒环境中使用以下档案测试结果固定的行为：

| 证件号码 | 类型 | 预期行为 |
| :--- | :--- | :--- |
| `900123456` | `NIT` | 具有 1 项财政责任和 1 条 SECOP 处罚记录的企业承包商档案（`hasSanctions: true`）。 |
| `75086330` | `CC` | 存在有效 SIRI 纪律处分的个人承包商档案。 |
| `12345678` | `CC` | 廉洁记录无异常（`hasSanctions: false`、`totalSanctions: 0`）。 |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/paco
```

- 查询参数：`documentNumber`、`documentType`
