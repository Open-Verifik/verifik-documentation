# Webhook 테스트

> 웹훅 URL로 실시간 테스트 페이로드를 전송(기존 웹훅의 whsec_ 시크릿으로 서명 가능)하고 지연 시간, 상태 코드 및 헤더를 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/test-a-webhook/

### Endpoint

**POST** `https://api.verifik.co/v2/webhooks/test`

웹훅 URL로 동기 테스트 이벤트를 전송하고 HTTP 상태 코드, 지연 시간 및 전달 진단을 반환합니다. webhookId를 전달하면 해당 웹훅의 실제 whsec_ 시크릿으로 서명되므로 HMAC 검증 핸들러를 종단간 테스트할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `url` | `string` | Yes | — | 테스트 POST 요청을 수신할 공개 HTTPS 엔드포인트 URL입니다. Example: `https://your-app.example.com/webhooks/verifik`. |
| `webhookId` | `string` | No | — | 계정이 소유한 기존 Webhook ID(선택). 제공 시 해당 웹훅의 활성 whsec_ 시크릿으로 서명하고 모든 X-Verifik-* 헤더를 포함합니다. Example: `66df272bf82f3bfab17dea9b`. |
| `type` | `string` | No | — | 생성할 샘플 이벤트 유형. 지원 값: health_check(기본값), onboarding_app_registration_completed, onboarding_document_liveness_failed, document_liveness_completed, smart_batch_batch_completed, fleet_alert. |

### Example Request Body

```json
{
  "url": "https://your-app.example.com/webhooks/verifik",
  "webhookId": "66df272bf82f3bfab17dea9b",
  "type": "onboarding_document_liveness_failed"
}
```

### Sample Responses

#### 200 OK

```json
{
  "data": {
    "success": true,
    "statusCode": 200,
    "latencyMs": 142,
    "signed": true,
    "type": "onboarding_document_liveness_failed",
    "headersSent": [
      "Content-Type",
      "User-Agent",
      "X-Verifik-Event",
      "X-Verifik-Event-Id",
      "X-Verifik-Timestamp",
      "X-Verifik-Attempt",
      "X-Verifik-Signature"
    ]
  }
}
```

#### 400 Bad Request

```json
{
  "code": "InvalidParameter",
  "message": "url must be a valid public HTTPS endpoint"
}
```

## 샘플 이벤트 유형

| `type` 값 | 시뮬레이션 내용 |
| --- | --- |
| `health_check` *(기본값)* | 연결성 및 서명 검증을 확인하는 경량 핑 페이로드 |
| `onboarding_app_registration_completed` | `zelfKey` HumanID 메타데이터가 포함된 SmartEnroll 완료 이벤트 |
| `onboarding_document_liveness_failed` | 포렌식 점수 요약이 포함된 SmartEnroll 2단계 문서 라이브니스 실패 (`isLive: false`) |
| `document_liveness_completed` | 단독 / SmartScan 문서 라이브니스 완료 이벤트 |
| `smart_batch_batch_completed` | 완료된 SmartBatch / SmartReports 작업 요약 |
| `fleet_alert` | SmartFleet 모니터링 알림 이벤트 |

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/webhooks/test
```

- 본문 파라미터: `url` (필수), `webhookId` (선택), `type` (선택)
