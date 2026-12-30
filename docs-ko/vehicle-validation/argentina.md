---
id: argentina
title: 🇦🇷 아르헨티나 — 차량 정보
sidebar_label: "개요"
description: 번호판으로 아르헨티나 차량 정보를 조회합니다.
slug: /vehicle-validation/argentina
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# 🇦🇷 아르헨티나 — 차량 정보

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/ar/vehicle"
	title="🇦🇷 아르헨티나 — 차량 정보"
	summary="번호판(plate)으로 아르헨티나 차량을 조회합니다. 차량 상세 및 등록 정보를 반환하여 차량 검증 및 컴플라이언스에 활용할 수 있습니다."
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
			"type": "string",
			"required": true,
			"description": "메르코수르 형식 AA-123-BB (AA123BB로 전송, 공백 또는 마침표 없음).",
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

아르헨티나 차량 정보 서비스는 번호판으로 국내 등록 차량의 상세 정보를 제공합니다. 제조사, 모델, 연식, 엔진 사양, 등록 정보 등 포괄적인 데이터를 반환합니다.

### 관련 아르헨티나 차량 서비스

- [아르헨티나 차량 v3](/verifik-ko/vehicle-validation/argentina/vehicle-v3)는 차량 식별자, 활성 보험 상태 및 기술 시트 데이터(가능한 경우)를 반환합니다.
- [부에노스아이레스 — 교통 위반](/verifik-ko/vehicle-validation/argentina/buenos-aires-traffic-infractions)은 번호판으로 교통 위반 기록을 조회합니다.
- [부에노스아이레스 — 기술 검사](/verifik-ko/vehicle-validation/argentina/buenos-aires-technical-inspection)는 VTV 기술 검사 이력을 조회합니다.
- [아르헨티나 RTO](/verifik-ko/vehicle-validation/argentina/rto)는 RTO 검사 기록을 조회합니다.

## 사용 사례

- **보험**: 차량 상세 확인
- **딜러**: 구매 전 차량 정보 검증
- **플리트 관리**: 회사 차량 정보 관리
- **컴플라이언스**: 등록 및 명의 확인
- **실사**: 거래 전 차량 정보 확인

<details>
<summary>일반 텍스트 Markdown 레퍼런스</summary>

### Endpoint

```
GET https://api.verifik.co/v2/ar/vehicle
```

- Query params: `plate`

</details>
