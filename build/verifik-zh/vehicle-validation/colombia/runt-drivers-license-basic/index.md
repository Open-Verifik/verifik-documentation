# RUNT — 驾驶证 (Basic)

> 通过 /v3/co/runt/conductor 查询 RUNT 驾驶证。必须提供 primerApellido。Basic 价格。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/runt-drivers-license-basic/

### Endpoint

**GET** `https://api.verifik.co/v3/co/runt/conductor`

与 Premium v2（GET /v2/co/runt/conductor）相同的查询，按 Basic 驾驶员价格计费。包括 TI 在内的每种证件都必须提供 primerApellido（至少 2 个字符）。缺少时返回 409 MissingParameter。此端点不查找姓氏，也不加 RUI 价格。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、TI、CE、PA、PPT。TI 是 tarjeta de identidad。 |
| `documentNumber` | `string` | Yes | — | 不含空格的号码。 |
| `primerApellido` | `string` | Yes | — | 第一个姓氏（至少 2 个字符）。包括 TI 在内的每种证件都必填。 |

### curl (TI)

```bash
curl -G "https://api.verifik.co/v3/co/runt/conductor" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer $VERIFIK_TOKEN" \
  --data-urlencode "documentType=TI" \
  --data-urlencode "documentNumber=1002003001" \
  --data-urlencode "primerApellido=EJEMPLO"
```

数值是虚构的。`primerApellido` 必填。按 Basic 计费，没有 RUI 价格。

### 响应（虚构数据）

```json
{
	"data": {
		"documentType": "TI",
		"documentNumber": "1002003001",
		"fullName": "ANA MARIA EJEMPLO FICTICIO",
		"driverStatus": "ACTIVO",
		"citizenStatus": "ACTIVA",
		"licenses": [
			{
				"category": "A2",
				"status": "ACTIVA",
				"dueDate": "01/06/2034",
				"expeditionDate": "01/06/2024"
			}
		]
	},
	"signature": {
		"dateTime": "January 15, 2026 12:00 PM",
		"message": "Certified by Verifik.co"
	}
}
```

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v3/co/runt/conductor
```

- Query params: `documentType`, `documentNumber`, `primerApellido`
