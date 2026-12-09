---
id: licencia-de-manejo-florida
title: Licencia de Manejo Florida
description: Servicio de validación de licencia de manejo de Florida
slug: /validaciones-vehiculos/licencia-de-manejo-florida
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Validación de Licencia de Manejo Florida

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/usa/florida/driver-license"
	title="Licencia de Manejo Florida"
	summary="Este servicio permite a los desarrolladores validar el estado, restricciones, endosos y designaciones de las licencias de manejo de Florida. Al proporcionar un número válido de licencia de manejo de Florida, el servicio responde con el estado de la licencia, fecha de vencimiento, restricciones, endosos y designaciones."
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
			"description": "Número de documento de la persona a consultar.",
			"example": "B123-456-78-910-0"
		}
	]}
	sampleQuery={{"documentNumber":"B123-456-78-910-0"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"designations": "None on Record",
					"documentNumber": "B123-456-78-910-0",
					"endorsements": "None on Record",
					"restrictions": "None on Record",
					"status": "As of February 26, 2024, at 12:11 AM, Florida driver license number B123-456-78-910-0 is Valid. This license is a Class E with an expiration date of 12/28/2026."
				},
				"signature": {
					"dateTime": "March 12, 2024 8:15 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "XUXSL"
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
				"message": "missing documentType\n. missing documentNumber\n"
			}
		},
		{
			"status": 409,
			"id": "409-3",
			"label": "409 (Tipo Inválido)",
			"body": {
				"code": "MissingParameter",
				"message": "documentType must be one of: [DNIAR]"
			}
		}
	]}
/>

### Características

-   **Validación de Estado de Licencia**: Validar el estado actual de las licencias de manejo de Florida
-   **Información Completa**: Obtener restricciones, endosos y designaciones
-   **Fecha de Vencimiento**: Recuperar información de vencimiento de la licencia
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, Swift y PHP
-   **Datos en Tiempo Real**: Acceso a información actual de la licencia desde registros oficiales

<details>
<summary>Referencia Markdown en texto plano</summary>

### Endpoint

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

- Query params: `documentNumber`

</details>
