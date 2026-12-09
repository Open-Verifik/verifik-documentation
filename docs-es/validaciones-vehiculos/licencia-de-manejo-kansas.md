---
id: licencia-de-manejo-kansas
title: Licencia de Manejo Kansas
description: Servicio de verificación de licencia de manejo de Kansas
slug: /validaciones-vehiculos/licencia-de-manejo-kansas
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Verificación de Licencia de Manejo Kansas

<ApiEndpointWorkbench
	method="GET"
	baseUrl="https://api.verifik.co"
	path="/v2/usa/kansas/driver-license"
	title="Licencia de Manejo Kansas"
	summary="El Servicio de Validación de Licencia de Manejo de Kansas permite a los desarrolladores validar programáticamente el estado, restricciones, endosos y designaciones de las licencias de manejo de Kansas. Al proporcionar un número válido de licencia de manejo de Kansas, los usuarios pueden obtener una respuesta que incluye detalles como e…"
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
			"example": "K12345678"
		},
		{
			"name": "dateOfBirth",
			"type": "String",
			"required": true,
			"description": "La fecha de nacimiento del titular de la licencia (formato: DD/MM/YYYY).",
			"example": "29/1/1974"
		},
		{
			"name": "firstName",
			"type": "String",
			"required": true,
			"description": "Nombre del titular de la licencia.",
			"example": "MATEO"
		},
		{
			"name": "lastName",
			"type": "String",
			"required": true,
			"description": "Apellido del titular de la licencia.",
			"example": "VERIFIK"
		}
	]}
	sampleQuery={{"documentNumber":"K12345678","dateOfBirth":"29/01/1974","firstName":"MATEO","lastName":"VERIFIK"}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"data": {
					"cdlStatus": "",
					"currentCredentialInformation": [
						{
							"credentialType": "Driver's License",
							"issueDate": "03/04/2020",
							"expirationDate": "01/29/2026"
						}
					],
					"dateOfBirth": "29/1/1974",
					"dlNumber": "K02884565",
					"dlStatus": "Valid",
					"documentNumber": "K12345678",
					"firstName": "MATEO",
					"lastName": "VERIFIK",
					"systemGeneratedDl": "N"
				},
				"signature": {
					"dateTime": "January 19, 2024 4:36 PM",
					"message": "Certified by Verifik.co"
				},
				"id": "1Q8UH"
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
				"message": "missing documentNumber\n. missing dateOfBirth\n. missing firstName\n. missing lastName\n"
			}
		},
		{
			"status": 409,
			"id": "409-3",
			"label": "409 (Error de Formato)",
			"body": {
				"code": "MissingParameter",
				"message": "dateOfBirth format required: DD/MM/YYYY\n"
			}
		}
	]}
/>

### Características

-   **Validación Completa de Licencia**: Validar estado, restricciones, endosos y designaciones
-   **Múltiples Parámetros Requeridos**: Número de documento, fecha de nacimiento, nombre y apellido
-   **Información Detallada de Licencia**: Obtener fecha de emisión, fecha de vencimiento y tipo de credencial
-   **Múltiples Lenguajes de Programación**: Soporte para JavaScript, Python, Swift y PHP
-   **Cumplimiento Estatal**: Esencial para verificar credenciales de manejo y asegurar el cumplimiento

<details>
<summary>Referencia Markdown en texto plano</summary>

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Query params: `documentNumber`, `dateOfBirth`, `firstName`, `lastName`

</details>
