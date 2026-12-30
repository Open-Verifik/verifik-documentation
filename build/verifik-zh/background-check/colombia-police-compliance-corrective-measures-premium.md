# 警察 RNMC 高级版

> 仅支持 CC 的 Policía RNMC 查询。发送证件号码后，Verifik 会自动获取签发日期。费用为 1.20 额度。
> Canonical docs: https://docs.verifik.co/verifik-zh/background-check/colombia-police-compliance-corrective-measures-premium/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc/premium`

仅支持 CC 的 Policía RNMC 查询。发送证件号码后，Verifik 会自动获取签发日期。费用为 1.20 额度。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 必须为 CC。 |
| `documentNumber` | `string` | Yes | — | 公民身份证号码，不含空格或点。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

返回与[警察 RNMC](/verifik-zh/background-check/colombia-police-compliance-corrective-measures) 相同的纠正措施结果。您只需发送哥伦比亚公民身份证号码，Verifik 会自动获取签发日期，无需发送 `date`。

## 该使用哪种查询

| | RNMC 标准版 | RNMC 高级版 |
| --- | --- | --- |
| 端点 | `GET /v2/co/policia/rnmc` | `GET /v2/co/policia/rnmc/premium` |
| 额度 | **0.30** | **1.20** |
| 证件类型 | `CC`, `CE`, `PPT`, `PA` | 仅限 `CC` |
| 签发日期 | 您传入 `date`（`DD/MM/YYYY`） | 无需输入，由 Verifik 自动获取 |
| 结果 | 待执行的纠正措施 | 相同的字段 |

如果您已有签发日期，或证件类型为 `CE`、`PPT` 或 `PA`，请使用标准查询。如果您只有 `CC` 号码，并希望由 Verifik 获取签发日期，请使用高级查询。高级查询包含这一额外步骤，因此费用更高。

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/co/policia/rnmc/premium
```

- 查询参数：`documentType`、`documentNumber`
