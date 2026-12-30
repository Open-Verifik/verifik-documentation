---
id: vehicle-validation-colombia-runt-vehicle-soat-rtm
title: "RUNT SOAT 및 RTM 검증"
sidebar_label: "RUNT - SOAT 및 RTM"
description: "콜롬비아 차량의 의무보험(SOAT)과 기술 검사(RTM) 상태를 확인하세요. 교통 규정 준수를 위한 실시간 API입니다."
hide_table_of_contents: true
keywords:
  - v2/co/runt/vehiculo
  - /v2/co/runt/vehiculo
  - v2 co runt vehiculo
  - api/co/runt/vehiculo
  - /api/co/runt/vehiculo
  - api co runt vehiculo
  - api.verifik.co/v2/co/runt/vehiculo
  - 'https://api.verifik.co/v2/co/runt/vehiculo'
  - GET v2/co/runt/vehiculo
  - GET /v2/co/runt/vehiculo
  - co/runt/vehiculo
  - /co/runt/vehiculo
  - runt/vehiculo
  - /runt/vehiculo
slug: /vehicle-validation/colombia/runt-vehicle-soat-rtm
---

import Head from '@docusaurus/Head';
import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

export const structuredData = {
"@context": "https://schema.org",
"@type": "TechArticle",
"headline": "SOAT and RTM Validation in RUNT | Verifik API Colombia",
"description": "Verify the status of mandatory insurance (SOAT) and technical review (RTM) for vehicles in Colombia. Real-time API for traffic compliance.",
"articleSection": "API Documentation",
"keywords": "SOAT Colombia, RTM Colombia, RUNT API, vehicle validation, mandatory insurance"
};

<Head>
	<script type="application/ld+json">{JSON.stringify(structuredData)}</script>
</Head>

# RUNT SOAT 및 RTM 검증

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/co/runt/vehiculo"
	title="RUNT SOAT 및 RTM 검증"
	summary="콜롬비아 차량의 의무보험(SOAT)과 기술 검사(RTM) 상태를 확인하세요. 교통 규정 준수를 위한 실시간 API입니다."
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
			"name": "documentType",
			"type": "string",
			"required": true,
			"description": "문서 유형. 허용되는 값: CC, CE, PA, RC, NIT.",
			"example": "CC"
		},
		{
			"name": "documentNumber",
			"type": "string",
			"required": true,
			"description": "공백이나 마침표 없이 입력한 차량 소유자의 문서 번호.",
			"example": "123456789"
		},
		{
			"name": "plate",
			"type": "string",
			"required": true,
			"description": "조회할 차량 번호판.",
			"example": "ABC123"
		}
	]}
	sampleQuery={{"documentType":"CC","documentNumber":"123456789","plate":"ABC123"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"documentType": "CC",
					"documentNumber": "123456789",
					"plate": "XXXXX",
					"vehicleInformation": {
						"color": "PLATEADO",
						"brand": "CHERY",
						"line": "QQ3 SQR7080 S116",
						"status": "ACTIVO",
						"enrollmentDate": "07/10/2010",
						"plate": "XXXXX"
					},
					"soat": {
						"valid": true,
						"expeditionDate": "10/09/2021",
						"dueDate": "11/09/2022",
						"coverageStartDate": "12/09/2021",
						"soatNumber": "XXXXXX"
					},
					"techReview": {
						"valid": true,
						"reviewNumber": "XXXXX",
						"expeditionDate": "12/09/2021",
						"dueDate": "12/09/2022",
						"requireTechReview": true
					},
					"consultationDateTime": "2022-03-03T17:10:00.568Z"
				},
				"signature": {
					"dateTime": "March 3, 2022 12:10 PM",
					"message": "Certified by Verifik.co"
				}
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
				"message": "missing documentType\n. missing documentNumber\n. missing plate\n"
			}
		},
		{
			"status": 409,
			"id": "409-3",
			"label": "409 - Invalid Document Type",
			"body": {
				"code": "MissingParameter",
				"message": "documentType must be one of: [CC]"
			}
		}
	]}
/>

Verifik의 SOAT 및 RTM 검증 API는 콜롬비아에 등록된 차량의 필수 문서인 교통사고 의무보험(SOAT)과 기술·기계 검사(RTM) 상태를 실시간으로 제공합니다.

이 서비스는 차량이 콜롬비아 교통 규정을 준수하는지 확인하는 데 매우 중요하며 과태료와 법적 문제를 예방하는 데 도움이 됩니다.

## API는 어떤 정보를 반환하나요?

번호판과 소유자 문서로 조회하면 API가 다음을 반환합니다:

-   **SOAT 상태**: 유효 여부, 증권 번호, 보험사, 발급일 및 만료일.
-   **RTM 상태**: 유효 여부, 인증서 번호, 진단 센터, 발급일 및 만료일.
-   **차량 정보**: 제조사, 라인, 모델, 색상, 등록 상태.
-   **소유자 확인**: 차량과 연결된 문서 번호 확인.

## 비즈니스 사용 사례

RUNT SOAT 및 RTM 조회 API는 다음과 같은 용도로 널리 사용됩니다:

-   **보험사**: 신규 증권 발급이나 보험금 청구 처리 전에 현재 보장 내용을 확인합니다.
-   **차량 관리**: 만료일을 자동으로 모니터링하고 갱신 일정을 잡습니다.
-   **차량 호출 앱**: 운전자의 차량이 법적으로 운행 요건을 갖췄는지 확인합니다.
-   **교통 당국**: 규정 준수 확인과 단속을 자동화합니다.

## 규정 준수 및 데이터 품질

### 규정 준수, 가용성 및 정확성

API는 RUNT 같은 공식 출처에 직접 연결하여 다음을 보장합니다:

-   검증된 최신 정보.
-   높은 가용성과 최적의 응답 시간.
-   교통 법규 준수.

### 추가 기술 정보

-   **메서드**: GET
-   **응답 형식**: JSON
-   **업데이트 주기**: 실시간
-   **공식 출처**: 콜롬비아 RUNT
-   **범위**: 전국

## Verifik 소개

Verifik은 라틴아메리카 전역의 공식 데이터 출처와 기업을 연결하는 신원 확인 및 규정 준수 플랫폼입니다.

<details>
<summary>일반 텍스트 Markdown 레퍼런스</summary>

### 엔드포인트

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- 쿼리 매개변수: `documentType`, `documentNumber`, `plate`

</details>
