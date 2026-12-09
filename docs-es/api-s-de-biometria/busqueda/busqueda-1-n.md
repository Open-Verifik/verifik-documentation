---
id: busqueda-1-n
title: Búsqueda Facial 1:N
description: Buscar una cara en una colección (identificación 1:N)
slug: /api-s-de-biometria/busqueda/busqueda-1-n
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Búsqueda Facial 1:N

<ApiEndpointWorkbench
	method="POST"
	baseUrl="https://api.verifik.co"
	path="/v2/face-recognition/search"
	title="Búsqueda Facial 1:N"
	summary="Busca una o más imágenes contra una colección facial y retorna coincidencias potenciales clasificadas por similitud."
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
	bodyParams={[
		{
			"name": "images",
			"type": "string[]",
			"required": true,
			"description": "Array de imágenes base64 (máximo sugerido: 3) de la misma persona."
		},
		{
			"name": "collectionid",
			"type": "string",
			"required": false,
			"description": "Restringir búsqueda a esta colección."
		},
		{
			"name": "maxresults",
			"type": "number",
			"required": false,
			"description": "Máximo de resultados a retornar."
		},
		{
			"name": "minscore",
			"type": "number",
			"required": true,
			"description": "Umbral de coincidencia (0.2–1.0)."
		},
		{
			"name": "searchmode",
			"type": "string",
			"required": true,
			"description": "Uno de FAST o ACCURATE."
		}
	]}
	sampleBody={{
		"images": [
			"<base64>"
		],
		"collection_id": "<collection_id>",
		"min_score": 0.7,
		"search_mode": "FAST",
		"max_results": 10
	}}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"id": "SRCH1",
				"data": [
					{
						"id": "person_id",
						"name": "John Doe",
						"score": 0.93,
						"thumbnails": [
							{
								"id": "thumb_id",
								"thumbnail": "<base64>"
							}
						]
					}
				],
				"signature": {
					"message": "Certified by Verifik.co",
					"dateTime": "January 16, 2024 3:44 PM"
				}
			}
		}
	]}
/>

### Notas

- Proporciona 1–3 imágenes de la misma persona en `images` para mejor recuperación.
- Usa `ACCURATE` para mayor precisión a costa de latencia; usa `FAST` para velocidad.

<details>
<summary>Referencia Markdown en texto plano</summary>

### Endpoint

```
POST https://api.verifik.co/v2/face-recognition/search
```

- Body params: `images`, `collectionid`, `maxresults`, `minscore`, `searchmode`

</details>
