# Webhook 시크릿 순환

> 무중단 키 교체를 위해 24시간 이중 서명 유예 기간을 두고 웹훅의 HMAC-SHA256 서명 시크릿을 순환합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/rotate-webhook-secret/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/{id}/rotate-secret`

웹훅의 새 whsec_ HMAC-SHA256 서명 시크릿을 생성하고 이전 시크릿을 24시간 유예 기간으로 전환합니다. 유예 기간 동안 X-Verifik-Signature에 두 개의 v1 서명이 함께 전송되어 무중단으로 새 시크릿을 배포할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 시크릿을 순환할 웹훅의 고유 식별자(_id)입니다. Example: `66df272bf82f3bfab17dea9b`. |

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "_id": "66df272bf82f3bfab17dea9b",
    "signingSecret": "whsec_9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f",
    "signingSecretPreview": "whsec_••••7e6f",
    "previousSigningSecretExpiresAt": "2026-10-31T22:25:00.000Z"
  }
}
```

#### 404 Not Found

```json
{
  "code": "NotFound",
  "message": "webhook_not_found"
}
```

## 무중단 이중 서명 순환 절차

1. `POST /v2/webhooks/:id/rotate-secret`을 호출하고 한 번만 반환되는 `signingSecret`(`whsec_...`)을 안전하게 저장하세요. 이 응답 이후에는 다시 조회할 수 없습니다.
2. 이후 **24시간** 동안(`previousSigningSecretExpiresAt`까지) 모든 요청의 `X-Verifik-Signature` 헤더에 신·구 서명이 모두 포함됩니다:
   ```text
   X-Verifik-Signature: t=1761863100,v1=<new_secret_hmac>,v1=<previous_secret_hmac>
   ```
3. 웹훅 수신 서버에 새 시크릿을 배포하세요. 표준 검증기는 헤더의 **모든** `v1=` 항목을 확인하므로 배포 전후로 트래픽 검증이 중단 없이 유지됩니다.
4. HMAC 서명 도입 이전에 생성된 미서명 레거시 웹훅도 이 엔드포인트를 호출해 즉시 서명 전송으로 전환할 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/{id}/rotate-secret
```

- 경로 파라미터: `id` (필수)
