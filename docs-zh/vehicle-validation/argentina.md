---
id: argentina
title: 🇦🇷 阿根廷 — 车辆信息
sidebar_label: "概览"
description: 通过车牌查询阿根廷车辆信息。
slug: /vehicle-validation/argentina
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# 🇦🇷 阿根廷 — 车辆信息

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/ar/vehicle"
	title="🇦🇷 阿根廷 — 车辆信息"
	summary="通过车牌（plate）查询阿根廷车辆，返回车辆详情与登记信息，用于 车辆核验 与 合规。"
	headers={[
		{
			"name": "Content-Type",
			"value": "application/json",
			"required": true,
			"description": ""
		},
		{
			"name": "Authorization",
			"value": "Bearer <token>",
			"required": true,
			"description": ""
		}
	]}
	queryParams={[
		{
			"name": "plate",
			"type": "String",
			"required": true,
			"description": "Mercosur 格式 AA-123-BB（以 AA123BB 发送，不含空格或句点）。",
			"example": "AA123BB"
		}
	]}
	sampleQuery={{"plate":"AA123BB"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"brand": "HERMANN",
					"codeRegistrySectional": "2097",
					"isPlateMercosur": "true",
					"model": "FURGON",
					"plate": "AA123BB",
					"recordAddress": "AV. CORRIENTES 2063  PISO: 1 DPTO: 35",
					"registrationDenomination": "CAPITAL FEDERAL N° 097",
					"registrationLocality": "CABA",
					"registrationProvince": "",
					"type": "MOTOVEHICULO",
					"version": "S.FP.3E.98 2+1",
					"year": "2021"
				},
				"signature": {
					"dateTime": "October 10, 2025 6:21 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "2SJOD"
			}
		},
		{
			"status": 404,
			"id": "404-1",
			"label": "404",
			"body": {
				"code": "NotFound",
				"message": "Record not found."
			}
		},
		{
			"status": 409,
			"id": "409-2",
			"label": "409",
			"body": {
				"code": "MissingParameter",
				"message": "missing plate\n"
			}
		},
		{
			"status": 500,
			"id": "500-3",
			"label": "500",
			"body": {
				"code": "InternalServerError",
				"message": "Server error."
			}
		}
	]}
/>

阿根廷车辆信息服务可通过车牌获取国内登记车辆的详细信息，返回包括品牌、车型、年份、发动机规格及登记信息在内的全面数据。

### 相关阿根廷车辆服务

- [阿根廷 车辆 v3](/verifik-zh/vehicle-validation/argentina/vehicle-v3) 返回车辆标识符、有效保单状态及技术参数表数据（如有）。
- [布宜诺斯艾利斯 — 交通违章](/verifik-zh/vehicle-validation/argentina/buenos-aires-traffic-infractions) 按车牌查询交通违章记录。
- [布宜诺斯艾利斯 — 技术检验](/verifik-zh/vehicle-validation/argentina/buenos-aires-technical-inspection) 查询 VTV 技术检验历史。
- [阿根廷 RTO](/verifik-zh/vehicle-validation/argentina/rto) 查询 RTO 检验记录。

## 用例

- **保险**：用于确认车辆详情
- **经销商**：购车前验证车辆信息
- **车队管理**：管理公司车辆信息
- **合规**：确认登记与名义
- **尽职调查**：交易前确认车辆信息

<details>
<summary>纯文本 Markdown 参考</summary>

### Endpoint

```
GET https://api.verifik.co/v2/ar/vehicle
```

- Query params: `plate`

</details>
