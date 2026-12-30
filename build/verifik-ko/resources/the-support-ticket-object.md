# 지원 티켓 객체

> 지원 티켓 객체는 고객 지원 티켓과 그 스레드를 나타냅니다

> Canonical docs: https://docs.verifik.co/verifik-ko/resources/the-support-ticket-object/
### 개요

지원 티켓 객체는 고객 지원과 문제 추적을 위한 티켓과 스레드를 나타냅니다. 지원 요청을 관리하고 추적하는 데 필요한 모든 정보를 담고 있습니다.

### 속성

#### `title`

**유형:** String
**필수:** 예

지원 티켓의 제목 또는 주제.

#### `description`

**유형:** String
**필수:** 예

문제 또는 요청에 대한 자세한 설명.

#### `status`

**유형:** String
**필수:** 예

지원 티켓의 현재 상태. 가능한 값:

* `open` - 티켓이 열려 있고 응답 대기 중
* `pending` - 조치 대기 중
* `in_progress` - 처리 중
* `resolved` - 티켓이 해결됨
* `closed` - 종료됨

#### `priority`

**유형:** String
**필수:** 예

티켓 우선순위. 가능한 값:

* `low` - 낮은 우선순위
* `medium` - 중간 우선순위
* `high` - 높은 우선순위
* `urgent` - 긴급 우선순위

#### `category`

**유형:** String
**필수:** 예

지원 티켓 카테고리. 가능한 값:

* `technical` - 기술 문제
* `billing` - 청구 및 결제 문제
* `account` - 계정 관련 문제
* `feature_request` - 기능 요청
* `general` - 일반 문의

#### `client`

**유형:** string (참조 ID)
**필수:** 예

티켓을 생성한 클라이언트에 대한 참조.

#### `assignedTo`

**유형:** string (참조 ID)
**필수:** 아니요

티켓을 담당하는 지원 담당자에 대한 참조.

#### `threads`

**유형:** Array
**필수:** 아니요

티켓의 메시지 스레드 배열:

* `author` - 메시지 작성자
* `message` - 메시지 내용
* `timestamp` - 메시지가 전송된 시각
* `type` - 메시지 유형 (user, agent, system)

#### `attachments`

**유형:** Array
**필수:** 아니요

첨부 파일 배열:

* `filename` - 파일 이름
* `url` - 파일 접근 URL
* `size` - 파일 크기(바이트)
* `type` - 파일 유형/MIME 유형

#### `tags`

**유형:** Array
**필수:** 아니요

티켓 분류 및 필터링용 태그 배열.

#### `resolution`

**유형:** String
**필수:** 아니요

티켓이 해결되었을 때의 해결 상세 정보.

#### `createdAt`

**유형:** Date
**필수:** 예

지원 티켓이 생성된 시각.

#### `updatedAt`

**유형:** Date
**필수:** 예

지원 티켓이 마지막으로 업데이트된 시각.

#### `resolvedAt`

**유형:** Date
**필수:** 아니요

티켓이 해결된 시각.

#### `slaAnchorAt`

**유형:** Date
**필수:** 아니요

서비스 수준 계약(ANS / SLA) 시계가 시작되는 시각. 고객이 개설한 티켓은 기본값이 `createdAt`입니다. 직원이 개설한 티켓(Verifik 또는 Pam AI의 발신 메시지)은 고객이 처음 답변할 때까지 `null`로 유지됩니다.

#### `firstResponseDueAt`

**유형:** Date
**필수:** 아니요

직원의 최초 응답 목표 기한. 티켓 우선순위와 업무 시간(긴급 티켓은 연속 온콜 시계)에 따라 계산됩니다.

#### `resolutionDueAt`

**유형:** Date
**필수:** 아니요

티켓 해결 목표 기한.

#### `firstRespondedAt`

**유형:** Date
**필수:** 아니요

요건을 충족한 직원의 최초 응답이 고객에게 전송된 시각.

#### `slaBreached`

**유형:** Boolean
**필수:** 아니요
**기본값:** `false`

최초 응답 기한 또는 해결 기한을 넘겼는지 나타냅니다.

#### `slaContinuous`

**유형:** Boolean
**필수:** 아니요
**기본값:** `false`

SLA 시계가 업무 시간 외에 멈추지 않고 24/7 연속으로 작동하는지 나타냅니다(예: 긴급 우선순위 또는 Enterprise Premium Support 계약).

### 객체 예시

```json
{
  "_id": "671e549f2b84260012e84c91",
  "number": 1678,
  "title": "API Integration Issue",
  "subject": "401 Unauthorized on Biometrics",
  "status": "pending",
  "priority": "high",
  "category": "technical",
  "client": "62e92c64b1f63b9e8fc92c64",
  "assignee": "6abf38677f9941c247005c81",
  "source": "client",
  "threads": [
    {
      "client": "62e92c64b1f63b9e8fc92c64",
      "message": "We are getting 401 errors when calling the biometric validation endpoint.",
      "createdAt": "2026-10-27T14:30:00.000Z",
      "updatedAt": "2026-10-27T14:30:00.000Z"
    }
  ],
  "slaAnchorAt": "2026-10-27T14:30:00.000Z",
  "firstResponseDueAt": "2026-10-27T18:30:00.000Z",
  "resolutionDueAt": "2026-10-29T17:00:00.000Z",
  "firstRespondedAt": null,
  "slaBreached": false,
  "slaContinuous": false,
  "createdAt": "2026-10-27T14:30:00.000Z",
  "updatedAt": "2026-10-27T14:30:00.000Z",
  "resolvedAt": null
}
```
