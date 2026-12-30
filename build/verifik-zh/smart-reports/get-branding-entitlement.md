# 获取品牌定制权限

> 检查已认证的账户是否包含 SmartReport 白标品牌，或是否需要支付每份报告的附加费用
> Canonical docs: https://docs.verifik.co/verifik-zh/smart-reports/get-branding-entitlement/

### Endpoint

**GET** `https://api.verifik.co/v2/smart-report-templates/branding-entitlement`

免费的只读检查，告诉您在 Verifik Default（system_dossier）报告中隐藏 Verifik 品牌是包含在套餐中，还是按每份正式报告收费。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer ` | Yes |

### Sample Responses

#### 200

```json
{
  "data": {
    "included": false,
    "addonUsd": 1,
    "baseAddonUsd": 1,
    "isSandbox": false
  }
}
```

#### 401

```json
{
  "message": "Unauthorized"
}
```

## 响应字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `data.included` | `boolean` | 当前套餐包含白标品牌时为 `true`（`$0.00 / report`）。 |
| `data.addonUsd` | `number` | 当 `systemBranding.hideVerifikBranding` 为 `true` 时，每份正式报告实际收取的附加费用（USD）；已包含或在沙盒中时为 `0`。 |
| `data.baseAddonUsd` | `number` | PAYG / Starter 白标附加功能的标准价格（每份报告 `1.00` USD）。 |
| `data.isSandbox` | `boolean` | 在沙盒模式下调用时为 `true`（白标预览和示例 PDF 始终为 `$0.00`）。 |

## 计费规则

- **免费且只读：** 调用此端点不会扣除额度。
- **包含的套餐：** 拥有有效 `whiteLabel` 附加功能的账户（`smartBasic`、`smartPlus`、`smartBusiness`、`smartEnterprise` 及其年付套餐）可以以 **`$0.00 / report`** 设置 `hideVerifikBranding: true`。
- **Starter / PAYG 账户：** 保留 Verifik 品牌免费（`$0.00`）。启用 `systemBranding.hideVerifikBranding: true` 后，在首次正式生成 PDF、下载、邮件发送或创建签名链接时**仅收取一次 `+$1.00 USD / report`**（`whiteLabelChargedAt`）。之后再次下载或发送同一份报告不会重复收费。
- **预览与沙盒：** 即使 `hideVerifikBranding: true`，也始终为 **`$0.00`**。
