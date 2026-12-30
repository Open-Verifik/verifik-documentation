---
id: argentina
title: 🇦🇷 Argentina — veículo
sidebar_label: "Visão geral"
description: Consulte informações de veículos na Argentina pela placa.
slug: /vehicle-validation/argentina
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# 🇦🇷 Argentina — veículo

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/ar/vehicle"
	title="🇦🇷 Argentina — veículo"
	summary="Consulte um veículo argentino com plate. Retorna detalhes e registro para verificação de veículos e conformidade."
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
			"description": "Formato Mercosur AA-123-BB (envie AA123BB, sem espaços ou pontos).",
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

O serviço de informações de veículos na Argentina fornece detalhes de veículos registrados pela placa, incluindo marca, modelo, ano, motor e dados de registro.

### Serviços relacionados de veículos na Argentina

- [Argentina Veículo v3](/verifik-pt/vehicle-validation/argentina/vehicle-v3) retorna identificadores do veículo, status da apólice ativa e dados da ficha técnica quando disponíveis.
- [Buenos Aires — Infrações de trânsito](/verifik-pt/vehicle-validation/argentina/buenos-aires-traffic-infractions) consulta registros de infrações de trânsito por placa.
- [Buenos Aires — Inspeção técnica](/verifik-pt/vehicle-validation/argentina/buenos-aires-technical-inspection) consulta o histórico VTV por placa.
- [Argentina RTO](/verifik-pt/vehicle-validation/argentina/rto) consulta registros de inspeção RTO por placa.

## Casos de uso

- **Seguros**: confirmar detalhes do veículo
- **Concessionárias**: validar informações antes da compra
- **Gestão de frota**: gerenciar informações de veículos
- **Conformidade**: confirmar registro e titularidade
- **Due diligence**: verificar informações antes da transação

<details>
<summary>Referência Markdown em texto simples</summary>

### Endpoint

```
GET https://api.verifik.co/v2/ar/vehicle
```

- Parâmetros de consulta: `plate`

</details>
