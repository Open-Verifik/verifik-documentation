---
id: create-new-token-and-revoke-previous-tokens
sidebar_label: "新しいトークンの作成と以前のトークンの失効"
slug: /authentication/create-new-token-and-revoke-previous-tokens
title: "新しいトークンの作成と以前のトークンの失効"
description: "安全のため、新しいトークンを作成し、以前のトークンをすべて失効させます"
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# 新しいトークンの作成と以前のトークンの失効

<ApiEndpointWorkbench
	method="POST"
	baseUrl="https://api.verifik.co"
	path="/v2/auth/renew-and-revoke"
	title="新しいトークンの作成と以前のトークンの失効"
	summary="現在有効なトークンを使って、以前のトークンをすべて失効させ、30 日間有効な新しい Verifik JWT を発行します。"
	headers={[
		{
			"name": "Authorization",
			"value": "Bearer <token>",
			"required": true,
			"description": "まだ有効な現在の JWT。"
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

## トークンの失効と更新 (POST)

このサービスは 2 つの処理を行います。

1. ほかのサービスで以前に生成されたすべてのトークンを失効させます。
2. まったく新しいトークンを作成します。通常の Verifik トークンと同じく、30 日で期限が切れます。

有効なトークンを渡すだけで、残りはサービスが処理します。このサービスを使った後は、新しく生成されたトークンだけが使えます。

**トークンを他人に使われていると感じる場合や、Verifik のサービスを使っているのが自分とチームだけだと確信できない場合に、このサービスを使ってください。**

<details>
<summary>プレーンテキスト Markdown リファレンス</summary>

### エンドポイント

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```

</details>
