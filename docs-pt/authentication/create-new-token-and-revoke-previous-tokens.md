---
id: create-new-token-and-revoke-previous-tokens
sidebar_label: "Criar novo token e revogar os anteriores"
slug: /authentication/create-new-token-and-revoke-previous-tokens
title: "Criar um novo token e revogar os anteriores"
description: "Crie um novo token e revogue todos os tokens anteriores por segurança"
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# Criar um novo token e revogar os anteriores

<ApiEndpointWorkbench
	method="POST"
	baseUrl="https://api.verifik.co"
	path="/v2/auth/renew-and-revoke"
	title="Criar um novo token e revogar os anteriores"
	summary="Expira todos os tokens anteriores e emite um novo JWT da Verifik válido por 30 dias, usando seu token ativo atual."
	headers={[
		{
			"name": "Authorization",
			"value": "Bearer <token>",
			"required": true,
			"description": "Seu JWT atual, que ainda precisa ser válido."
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

## Expirar e renovar o token (POST)

Este serviço executa duas ações:

1. Expira todos os tokens gerados anteriormente com qualquer um dos outros serviços mencionados.
2. Cria um token totalmente novo. Ele expira em 30 dias, como um token normal da Verifik.

Basta fornecer um token válido, e o serviço faz o resto. Depois de usar este serviço, o único token utilizável será o gerado por ele.

**Use este serviço se achar que um dos seus tokens está sendo usado por outra pessoa, ou se não tiver certeza de que você e sua equipe são os únicos usando os serviços da Verifik.**

<details>
<summary>Referência Markdown em texto simples</summary>

### Endpoint

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```

</details>
