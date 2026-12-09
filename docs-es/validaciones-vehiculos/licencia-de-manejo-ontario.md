---
id: licencia-de-manejo-ontario
title: Licencia de Manejo Ontario
description: Servicio de verificación de licencia de manejo de Ontario
slug: /validaciones-vehiculos/licencia-de-manejo-ontario
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Licencia de Manejo Ontario

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/ca/ontario/driver-license"
	title="Licencia de Manejo Ontario"
	summary="El servicio de Licencia de Manejo de Ontario le permite obtener rápidamente información esencial sobre una licencia de manejo emitida en la provincia de Ontario, Canadá. Al proporcionar el número de documento, puede acceder a detalles como el estado de la licencia y el número de verificación asociado."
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
			"name": "documentNumber",
			"type": "String",
			"required": true,
			"description": "Licencia de manejo a consultar, todos los datos deben ingresarse exactamente como aparecen en este documento.",
			"example": "S123456789123456"
		}
	]}
	sampleQuery={{"documentNumber":"S123456789123456"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"documentNumber": "S123456789123456",
					"licenceStatus": "Valid",
					"verificationNumber": "123V5"
				},
				"signature": {
					"dateTime": "March 12, 2024 3:47 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "8X9FD"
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
				"message": "missing documentNumber\n"
			}
		}
	]}
/>

### Características

-   **Verificación de Estado de Licencia**: Obtener rápidamente información esencial sobre las licencias de manejo de Ontario
-   **Parámetro Simple**: Solo requiere número de documento para verificación
-   **Número de Verificación**: Obtener el número de verificación asociado para validación adicional
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, Swift y PHP
-   **Cumplimiento Regulatorio**: Perfecto para fines de identificación y regulatorios

<details>
<summary>Referencia Markdown en texto plano</summary>

### Endpoint

```
GET https://api.verifik.co/v2/ca/ontario/driver-license
```

- Query params: `documentNumber`

</details>
