---
id: create-new-token-and-revoke-previous-tokens
sidebar_label: "创建新令牌并吊销旧令牌"
slug: /authentication/create-new-token-and-revoke-previous-tokens
title: "创建新令牌并撤销之前的令牌"
description: "出于安全考虑，创建新令牌并撤销之前的所有令牌"
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# 创建新令牌并撤销之前的令牌

<ApiEndpointWorkbench
	method="POST"
	baseUrl="https://api.verifik.co"
	path="/v2/auth/renew-and-revoke"
	title="创建新令牌并撤销之前的令牌"
	summary="使用您当前的有效令牌，使之前的所有令牌失效，并签发一个有效期为 30 天的新 Verifik JWT。"
	headers={[
		{
			"name": "Authorization",
			"value": "Bearer <token>",
			"required": true,
			"description": "您当前的 JWT，必须仍在有效期内。"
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

## 使令牌失效并续期（POST）

此服务执行两项操作：

1. 使之前通过上述其他服务生成的所有令牌失效。
2. 创建一个全新的令牌。与普通 Verifik 令牌一样，该令牌在 30 天后过期。

您只需提供一个有效令牌，其余由服务完成。使用此服务后，唯一可用的令牌就是它生成的新令牌。

**如果您认为某个令牌正被他人使用，或者无法确定只有您和您的团队在使用 Verifik 服务，请使用此服务。**

<details>
<summary>纯文本 Markdown 参考</summary>

### 端点

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```

</details>
