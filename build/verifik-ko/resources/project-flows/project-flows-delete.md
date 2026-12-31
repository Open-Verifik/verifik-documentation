# 프로젝트 플로우 삭제

> 프로젝트 플로우와 관련 설정을 제거합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/project-flows/project-flows-delete/

### Endpoint

**DELETE** `https://api.verifik.co/v3/project-flows/{id}`

프로젝트 플로우와 관련된 모든 설정을 영구 삭제합니다. 이 작업은 되돌릴 수 없습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | 삭제할 프로젝트 플로우의 고유 식별자 |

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
    "_id": "64a1b2c3d4e5f6789012346",
    "type": "onboarding",
    "target": "personal",
    "status": "deleted"
  }
}
```

#### 400

```json
{
  "message": "Invalid project flow ID format",
  "code": "BadRequest"
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "Project flow not found",
  "code": "NotFound"
}
```

#### 409

```json
{
  "message": "Cannot delete project flow with active users",
  "code": "Conflict"
}
```

### 참고

- **되돌릴 수 없는 작업**: 프로젝트 플로우 삭제는 영구적이며 취소할 수 없습니다. 관련된 모든 설정 데이터가 시스템에서 영구 제거됩니다.
- **소프트 삭제 동작**: 개발 환경에서는 프로젝트 플로우가 소프트 삭제됩니다(삭제됨으로 표시되지만 데이터베이스에 남음). 프로덕션에서는 영구 제거됩니다.
- **연쇄 삭제**: 프로젝트 플로우를 삭제하면 설정 데이터, 웹훅 참조, 연동 설정, 문서 템플릿 등 관련 리소스도 함께 제거됩니다.
- **상위 프로젝트에 미치는 영향**: 프로젝트 플로우를 삭제하면 상위 프로젝트의 `projectFlows` 배열에서 제거되며, 프로젝트의 전체 설정 상태에 영향을 줄 수 있습니다.
- **삭제 전 확인 사항**: 삭제하기 전에 현재 검증 절차를 진행 중인 사용자가 없는지, 상위 프로젝트가 이 플로우에 의존하는지, 외부 시스템이 이 플로우에 의존하지 않는지 확인하고 필요한 설정 데이터를 내보내세요.
- **안전한 삭제**: 삭제를 준비하는 동안 새 사용자가 절차를 시작하지 못하도록 먼저 프로젝트 플로우 상태를 "paused"로 설정하는 것이 좋습니다.
- **데이터 보관**: 이 작업은 플로우별 설정을 모두 영구 제거하므로, 삭제하기 전에 필요한 설정 데이터를 내보냈는지 확인하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
DELETE https://api.verifik.co/v3/project-flows/{id}
```

- 경로 매개변수: `id`
