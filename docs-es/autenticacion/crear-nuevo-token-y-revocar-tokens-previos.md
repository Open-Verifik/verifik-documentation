---
id: crear-nuevo-token-y-revocar-tokens-previos
title: Crear nuevo token y revocar tokens previos
sidebar_label: "Crear nuevo token y revocar tokens previos"
description: Crea un nuevo token y revoca todos los tokens anteriores por seguridad
slug: /autenticacion/crear-nuevo-token-y-revocar-tokens
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Crear nuevo token y revocar tokens previos

<ApiEndpointWorkbench
	method="POST"
	baseUrl="https://api.verifik.co"
	path="/v2/auth/renew-and-revoke"
	title="Crear nuevo token y revocar tokens previos"
	summary="Expira todos los tokens previos y emite un nuevo JWT de Verifik válido por 30 días usando tu token activo actual."
	headers={[
		{
			"name": "Authorization",
			"value": "Bearer <token>",
			"required": true,
			"description": "Token JWT actual que aún siga siendo válido."
		}
	]}
	responses={[
		{
			"status": 200,
			"id": "200-0",
			"label": "200",
			"body": {
				"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
			}
		}
	]}
/>

## Expirar y renovar token (POST)

Este servicio realiza dos acciones cuando se usa:

1. Expira todos los tokens que se generaron previamente con cualquiera de los otros servicios mencionados.
2. Crea un token completamente nuevo. Este token expira en 30 días, como un token normal de Verifik.

Solo necesitas proporcionar un token válido, y el servicio hará el resto. Ten en cuenta que después de usar este servicio, el único token útil será el generado por este servicio.

**Utiliza este servicio si sientes que alguno de los tokens que has creado está siendo usado por alguien más, o si no puedes asegurar que tú y tu equipo son los únicos usando los servicios de Verifik.**

<details>
<summary>Referencia rápida del endpoint</summary>

### Endpoint

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```

</details>
