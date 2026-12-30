---
id: vehicle-validation-colombia-runt-vehicle-soat-rtm
title: "Validação de SOAT e RTM no RUNT"
sidebar_label: "RUNT - SOAT e RTM"
description: "Verifique a situação do seguro obrigatório (SOAT) e da inspeção técnica (RTM) de veículos na Colômbia. API em tempo real para conformidade de trânsito."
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

# Validação de SOAT e RTM no RUNT

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/co/runt/vehiculo"
	title="Validação de SOAT e RTM no RUNT"
	summary="Verifique a situação do seguro obrigatório (SOAT) e da inspeção técnica (RTM) de veículos na Colômbia. API em tempo real para conformidade de trânsito."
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
			"description": "Tipo de documento. Valores permitidos: CC, CE, PA, RC, NIT.",
			"example": "CC"
		},
		{
			"name": "documentNumber",
			"type": "string",
			"required": true,
			"description": "Número do documento do proprietário do veículo, sem espaços nem pontos.",
			"example": "123456789"
		},
		{
			"name": "plate",
			"type": "string",
			"required": true,
			"description": "Placa do veículo a consultar.",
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

A API de validação de SOAT e RTM da Verifik oferece acesso em tempo real à situação dos documentos obrigatórios de veículos registrados na Colômbia: o seguro obrigatório de acidentes de trânsito (SOAT) e a revisão técnico-mecânica (RTM).

Este serviço é essencial para garantir que os veículos cumpram as normas de trânsito da Colômbia, ajudando a evitar multas e problemas legais.

## Quais informações a API retorna?

Quando uma consulta é feita com a placa e o documento do proprietário, a API retorna:

-   **Status do SOAT**: validade, número da apólice, seguradora, datas de emissão e vencimento.
-   **Status da RTM**: validade, número do certificado, centro de diagnóstico, datas de emissão e vencimento.
-   **Detalhes do veículo**: marca, linha, modelo, cor e status do registro.
-   **Verificação do proprietário**: confirmação do número do documento associado ao veículo.

## Casos de uso empresariais

A API de consulta de SOAT e RTM no RUNT é amplamente usada para:

-   **Seguradoras**: para verificar a cobertura vigente antes de emitir novas apólices ou processar sinistros.
-   **Gestão de frotas**: para monitorar automaticamente os vencimentos e programar renovações.
-   **Aplicativos de transporte**: para garantir que os veículos dos motoristas estejam legalmente aptos a operar.
-   **Autoridades de trânsito**: para automatizar verificações de conformidade e fiscalização.

## Conformidade e qualidade dos dados

### Conformidade, disponibilidade e precisão

A API se conecta diretamente a fontes oficiais como o RUNT, garantindo:

-   Informações verificadas e atualizadas.
-   Alta disponibilidade e tempos de resposta ideais.
-   Conformidade regulatória com as leis de trânsito.

### Informações técnicas adicionais

-   **Método**: GET
-   **Formato da resposta**: JSON
-   **Frequência de atualização**: tempo real
-   **Fonte oficial**: RUNT Colômbia
-   **Cobertura**: nacional

## Sobre a Verifik

A Verifik é uma plataforma de verificação de identidade e conformidade que conecta empresas a fontes oficiais de dados em toda a América Latina.

<details>
<summary>Referência Markdown em texto simples</summary>

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/vehiculo
```

- Parâmetros de consulta: `documentType`, `documentNumber`, `plate`

</details>
