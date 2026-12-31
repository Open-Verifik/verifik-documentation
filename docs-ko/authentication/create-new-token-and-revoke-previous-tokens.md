---
id: create-new-token-and-revoke-previous-tokens
sidebar_label: "새 토큰 생성 및 이전 토큰 폐기"
slug: /authentication/create-new-token-and-revoke-previous-tokens
title: "새 토큰 생성 및 이전 토큰 폐기"
description: "보안을 위해 새 토큰을 만들고 이전 토큰을 모두 폐기합니다"
hide_table_of_contents: true
---

import ApiEndpointWorkbench from '@site/src/components/ApiEndpointWorkbench';

# 새 토큰 생성 및 이전 토큰 폐기

<ApiEndpointWorkbench
	method="POST"
	baseUrl="https://api.verifik.co"
	path="/v2/auth/renew-and-revoke"
	title="새 토큰 생성 및 이전 토큰 폐기"
	summary="현재 활성 토큰으로 이전 토큰을 모두 만료시키고 30일 동안 유효한 새 Verifik JWT를 발급합니다."
	headers={[
		{
			"name": "Authorization",
			"value": "Bearer <token>",
			"required": true,
			"description": "아직 유효한 현재 JWT."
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

## 토큰 만료 및 갱신 (POST)

이 서비스는 두 가지 작업을 수행합니다:

1. 앞서 언급한 다른 서비스로 생성된 모든 토큰을 만료시킵니다.
2. 완전히 새로운 토큰을 만듭니다. 이 토큰은 일반 Verifik 토큰과 같이 30일 후에 만료됩니다.

유효한 토큰만 제공하면 나머지는 서비스가 처리합니다. 이 서비스를 사용한 후에는 새로 생성된 토큰만 사용할 수 있습니다.

**토큰을 다른 사람이 사용하고 있다고 생각되거나, 본인과 팀만 Verifik 서비스를 사용한다고 확신할 수 없다면 이 서비스를 사용하세요.**

<details>
<summary>일반 텍스트 Markdown 레퍼런스</summary>

### 엔드포인트

```
POST https://api.verifik.co/v2/auth/renew-and-revoke
```

</details>
