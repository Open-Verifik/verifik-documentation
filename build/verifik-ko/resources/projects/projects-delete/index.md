# 프로젝트 삭제

> 프로젝트와 관련 프로젝트 플로우를 제거합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/projects/projects-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/projects/{id}`

프로젝트와 관련된 모든 프로젝트 플로우를 영구 삭제합니다. 이 작업은 되돌릴 수 없습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 삭제할 프로젝트의 고유 식별자 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "64a1b2c3d4e5f6789012345",
    "name": "Deleted Project",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project ID format",
  "code": "BadRequest",
  "status": 400,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden",
  "status": 401,
  "timestamp": "2023-07-01T10:00:00.000Z"
}
```

#### 401/403 (2)

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project not found",
  "code": "NotFound"
}
```

### 참고

- **되돌릴 수 없는 작업**: 프로젝트 삭제는 영구적이며 취소할 수 없습니다. 관련된 모든 데이터가 시스템에서 영구 제거됩니다.
- **연쇄 삭제**: 프로젝트를 삭제하면 프로젝트 플로우, 웹훅, 프로젝트 구성원, 설정 데이터 등 관련 리소스도 함께 제거됩니다.
- **삭제 전 확인 사항**: 삭제하기 전에 현재 KYC 절차를 진행 중인 사용자가 없는지 확인하고, 필요한 데이터를 내보내고, 외부 시스템의 의존성을 점검하고, 삭제가 데이터 보관 요건을 준수하는지 확인하세요.
- **프로젝트 상태**: `draft` 또는 `paused` 상태의 프로젝트만 삭제할 수 있습니다. 활성 프로젝트는 먼저 일시 중지해야 합니다.
- **안전한 삭제**: 삭제를 준비하는 동안 새 사용자가 절차를 시작하지 못하도록 먼저 프로젝트 상태를 "paused"로 설정하는 것이 좋습니다.
- **데이터 보관**: 이 작업은 모든 프로젝트 데이터를 영구 제거하므로, 삭제하기 전에 필요한 데이터를 내보냈는지 확인하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v3/projects/{id}
```

- 경로 매개변수: `id`
